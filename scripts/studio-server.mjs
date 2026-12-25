import http from "node:http";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROJECTS_JSON = path.join(ROOT, "src", "data", "projects.json");
const ENV_LOCAL = path.join(ROOT, ".env.local");
const ENV_DEFAULT = path.join(ROOT, ".env");

export const STUDIO_PORT = Number(process.env.STUDIO_PORT || 3099);

function setCors(req, res) {
  const origin = req.headers.origin || "";
  if (
    origin.startsWith("http://localhost:") ||
    origin.startsWith("http://127.0.0.1:")
  ) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  } else {
    res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function readJsonBody(req, maxBytes = 25 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function sanitizeSlug(str) {
  return (
    String(str || "project")
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "project"
  );
}

function parseEnvContent(text) {
  const map = {};
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    map[key] = val;
  }
  return map;
}

async function loadCloudinaryConfig() {
  let envMap = { ...process.env };
  for (const file of [ENV_DEFAULT, ENV_LOCAL]) {
    try {
      const content = await fs.readFile(file, "utf8");
      envMap = { ...envMap, ...parseEnvContent(content) };
    } catch {
      // ignore missing env file
    }
  }

  let cloudName =
    envMap.CLOUDINARY_CLOUD_NAME ||
    envMap.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
    "";
  let apiKey = envMap.CLOUDINARY_API_KEY || "";
  let apiSecret = envMap.CLOUDINARY_API_SECRET || "";
  let uploadPreset =
    envMap.CLOUDINARY_UPLOAD_PRESET ||
    envMap.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ||
    "";
  const folder = envMap.CLOUDINARY_FOLDER || "shah-software-agency";

  // Also support CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
  if (envMap.CLOUDINARY_URL && envMap.CLOUDINARY_URL.startsWith("cloudinary://")) {
    try {
      const u = new URL(envMap.CLOUDINARY_URL);
      cloudName = cloudName || u.hostname;
      apiKey = apiKey || decodeURIComponent(u.username);
      apiSecret = apiSecret || decodeURIComponent(u.password);
    } catch {
      // ignore malformed URL
    }
  }

  const mode =
    cloudName && apiKey && apiSecret
      ? "signed"
      : cloudName && uploadPreset
      ? "unsigned"
      : "none";

  return {
    configured: mode !== "none",
    mode,
    cloudName,
    apiKey,
    apiSecret,
    uploadPreset,
    folder,
  };
}

async function saveCloudinaryEnv({
  cloudinaryUrl,
  cloudName,
  apiKey,
  apiSecret,
  uploadPreset,
}) {
  let existing = "";
  try {
    existing = await fs.readFile(ENV_LOCAL, "utf8");
  } catch {
    existing = "";
  }

  const keysToReplace = new Set([
    "CLOUDINARY_URL",
    "CLOUDINARY_CLOUD_NAME",
    "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
    "CLOUDINARY_UPLOAD_PRESET",
    "NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET",
  ]);

  const keptLines = existing
    .split(/\r?\n/)
    .filter((line) => {
      const trimmed = line.trim();
      if (!trimmed) return false;
      const eq = trimmed.indexOf("=");
      if (eq <= 0) return true;
      const k = trimmed.slice(0, eq).trim();
      return !keysToReplace.has(k);
    });

  if (cloudinaryUrl && cloudinaryUrl.trim()) {
    keptLines.push(`CLOUDINARY_URL=${cloudinaryUrl.trim()}`);
  }
  if (cloudName && cloudName.trim()) {
    keptLines.push(`CLOUDINARY_CLOUD_NAME=${cloudName.trim()}`);
    keptLines.push(`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=${cloudName.trim()}`);
  }
  if (apiKey && apiKey.trim()) {
    keptLines.push(`CLOUDINARY_API_KEY=${apiKey.trim()}`);
  }
  if (apiSecret && apiSecret.trim()) {
    keptLines.push(`CLOUDINARY_API_SECRET=${apiSecret.trim()}`);
  }
  if (uploadPreset && uploadPreset.trim()) {
    keptLines.push(`CLOUDINARY_UPLOAD_PRESET=${uploadPreset.trim()}`);
    keptLines.push(`NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=${uploadPreset.trim()}`);
  }

  await fs.writeFile(ENV_LOCAL, keptLines.join("\n") + "\n", "utf8");
}

function buildCloudinaryResponsiveImg(secureUrl, w, h) {
  if (secureUrl.includes("/image/upload/")) {
    return {
      src: secureUrl.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_1400/"),
      sm: secureUrl.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_640/"),
      w: Number(w) || 1280,
      h: Number(h) || 720,
    };
  }
  return {
    src: secureUrl,
    sm: secureUrl,
    w: Number(w) || 1280,
    h: Number(h) || 720,
  };
}

async function uploadToCloudinary(cfg, dataUrl, slug, fallbackW, fallbackH) {
  const timestamp = Math.floor(Date.now() / 1000);
  const publicId = `${slug}-${Date.now().toString(36)}`;
  const endpoint = `https://api.cloudinary.com/v1_1/${cfg.cloudName}/image/upload`;

  const form = new FormData();
  form.append("file", dataUrl);

  if (cfg.mode === "signed") {
    const paramsToSign = `folder=${cfg.folder}&public_id=${publicId}&timestamp=${timestamp}`;
    const signature = crypto
      .createHash("sha1")
      .update(paramsToSign + cfg.apiSecret)
      .digest("hex");

    form.append("folder", cfg.folder);
    form.append("public_id", publicId);
    form.append("timestamp", String(timestamp));
    form.append("api_key", cfg.apiKey);
    form.append("signature", signature);
  } else if (cfg.mode === "unsigned") {
    form.append("upload_preset", cfg.uploadPreset);
    form.append("folder", cfg.folder);
  } else {
    throw new Error(
      "Cloudinary abhi attach nahi hai. Modal me 'Connect Cloudinary' ya .env.local me credentials add karein."
    );
  }

  const resp = await fetch(endpoint, { method: "POST", body: form });
  const json = await resp.json();
  if (!resp.ok || !json.secure_url) {
    throw new Error(
      json?.error?.message || "Cloudinary upload failed — check credentials"
    );
  }

  return buildCloudinaryResponsiveImg(
    json.secure_url,
    json.width || fallbackW,
    json.height || fallbackH
  );
}

async function readProjects() {
  const raw = await fs.readFile(PROJECTS_JSON, "utf8");
  return JSON.parse(raw);
}

async function writeProjects(list) {
  await fs.mkdir(path.dirname(PROJECTS_JSON), { recursive: true });
  await fs.writeFile(PROJECTS_JSON, JSON.stringify(list, null, 2) + "\n", "utf8");
}

export function startStudioServer() {
  const server = http.createServer(async (req, res) => {
    setCors(req, res);
    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }

    const url = new URL(req.url || "/", `http://127.0.0.1:${STUDIO_PORT}`);

    try {
      if (req.method === "GET" && url.pathname === "/health") {
        const cld = await loadCloudinaryConfig();
        sendJson(res, 200, {
          ok: true,
          mode: "local-studio",
          cloudinary: {
            configured: cld.configured,
            mode: cld.mode,
            cloudName: cld.cloudName,
          },
        });
        return;
      }

      if (req.method === "GET" && url.pathname === "/api/cloudinary-status") {
        const cld = await loadCloudinaryConfig();
        sendJson(res, 200, {
          ok: true,
          configured: cld.configured,
          mode: cld.mode,
          cloudName: cld.cloudName,
          uploadPreset: cld.uploadPreset,
          hasApiKey: Boolean(cld.apiKey && cld.apiSecret),
        });
        return;
      }

      if (req.method === "POST" && url.pathname === "/api/cloudinary-config") {
        const body = await readJsonBody(req);
        await saveCloudinaryEnv(body);
        const cld = await loadCloudinaryConfig();
        if (!cld.configured) {
          sendJson(res, 400, {
            ok: false,
            error:
              "Provide either CLOUDINARY_URL, OR Cloud Name + API Key + API Secret, OR Cloud Name + Unsigned Upload Preset.",
          });
          return;
        }
        sendJson(res, 200, {
          ok: true,
          configured: cld.configured,
          mode: cld.mode,
          cloudName: cld.cloudName,
        });
        return;
      }

      if (req.method === "GET" && url.pathname === "/api/projects") {
        const projects = await readProjects();
        sendJson(res, 200, { ok: true, projects });
        return;
      }

      // Upload image directly to Cloudinary (no local image bloat!)
      if (req.method === "POST" && url.pathname === "/api/upload") {
        const body = await readJsonBody(req);
        const slug = sanitizeSlug(body.slug);
        const cld = await loadCloudinaryConfig();
        const img = await uploadToCloudinary(
          cld,
          body.dataUrl,
          slug,
          body.w,
          body.h
        );
        sendJson(res, 200, { ok: true, img });
        return;
      }

      // Upsert project in src/data/projects.json
      if (req.method === "POST" && url.pathname === "/api/projects") {
        const body = await readJsonBody(req);
        const incoming = body.project;
        if (!incoming || !incoming.title) {
          sendJson(res, 400, { ok: false, error: "Project title is required" });
          return;
        }

        const projects = await readProjects();
        const slug = sanitizeSlug(incoming.slug || incoming.title);
        const normalized = {
          ...incoming,
          slug,
          link: incoming.link ? String(incoming.link).trim() : "",
          linkLabel: incoming.linkLabel ? String(incoming.linkLabel).trim() : "",
          figmaUrl: incoming.figmaUrl ? String(incoming.figmaUrl).trim() : "",
          cover:
            incoming.cover ||
            (incoming.gallery && incoming.gallery[0]) ||
            null,
          gallery: Array.isArray(incoming.gallery)
            ? incoming.gallery
            : incoming.cover
            ? [incoming.cover]
            : [],
        };

        const idx = projects.findIndex(
          (p) => p.slug === (body.originalSlug || slug)
        );
        if (idx >= 0) {
          projects[idx] = normalized;
        } else {
          projects.unshift(normalized);
        }

        await writeProjects(projects);
        sendJson(res, 200, { ok: true, project: normalized, projects });
        return;
      }

      if (req.method === "DELETE" && url.pathname === "/api/projects") {
        const slug = url.searchParams.get("slug");
        if (!slug) {
          sendJson(res, 400, { ok: false, error: "Missing slug" });
          return;
        }
        const projects = await readProjects();
        const filtered = projects.filter((p) => p.slug !== slug);
        await writeProjects(filtered);
        sendJson(res, 200, { ok: true, projects: filtered });
        return;
      }

      sendJson(res, 404, { ok: false, error: "Not found" });
    } catch (err) {
      console.error("[Studio Server Error]", err);
      sendJson(res, 500, {
        ok: false,
        error: err instanceof Error ? err.message : "Server error",
      });
    }
  });

  server.on("error", (err) => {
    if (err && err.code === "EADDRINUSE") {
      console.log(
        `[Studio] Port ${STUDIO_PORT} already active, reusing existing local Studio server.`
      );
    } else {
      console.error("[Studio] Failed to start:", err);
    }
  });

  server.listen(STUDIO_PORT, "127.0.0.1", () => {
    console.log(
      `✓ Shah Agency Local Studio (Cloudinary Ready) on http://127.0.0.1:${STUDIO_PORT}`
    );
  });

  return server;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  startStudioServer();
}
