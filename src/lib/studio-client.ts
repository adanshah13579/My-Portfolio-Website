import type { Img, Project } from "./types";

// Hidden so visitors/clients only see the clean agency site.
// Flip to `process.env.NODE_ENV === "development"` whenever you want to upload images locally.
export const IS_DEV = false;
export const STUDIO_API = "http://127.0.0.1:3099";

export type CloudinaryStatus = {
  configured: boolean;
  mode: "signed" | "unsigned" | "none";
  cloudName: string;
};

export function inferLinkLabel(url?: string, customLabel?: string): string {
  if (customLabel && customLabel.trim()) return customLabel.trim();
  if (!url) return "";
  try {
    const u = new URL(url);
    if (u.hostname.includes("play.google.com")) return "Google Play";
    if (u.hostname.includes("apps.apple.com")) return "App Store";
    if (u.hostname.includes("github.com")) return "GitHub";
    return u.hostname.replace(/^www\./, "");
  } catch {
    return "Live Link";
  }
}

export function buildImgFromUrl(rawUrl: string): Img {
  const url = rawUrl.trim();
  if (url.includes("res.cloudinary.com") && url.includes("/image/upload/")) {
    // Strip existing transform if simple, or inject f_auto,q_auto
    const clean = url.replace(/\/image\/upload\/(f_auto,q_auto,w_\d+\/)?/, "/image/upload/");
    return {
      src: clean.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_1400/"),
      sm: clean.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_640/"),
      w: 1280,
      h: 760,
    };
  }
  return { src: url, sm: url, w: 1280, h: 760 };
}

function renderScaledWebp(
  imgEl: HTMLImageElement,
  maxDim: number,
  quality: number
): { dataUrl: string; w: number; h: number } {
  const ratio = Math.min(1, maxDim / Math.max(imgEl.naturalWidth, imgEl.naturalHeight));
  const w = Math.max(1, Math.round(imgEl.naturalWidth * ratio));
  const h = Math.max(1, Math.round(imgEl.naturalHeight * ratio));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.drawImage(imgEl, 0, 0, w, h);
  let dataUrl = canvas.toDataURL("image/webp", quality);
  if (!dataUrl.startsWith("data:image/webp")) {
    dataUrl = canvas.toDataURL("image/jpeg", quality);
  }
  return { dataUrl, w, h };
}

export async function getCloudinaryStatus(): Promise<CloudinaryStatus> {
  const res = await fetch(`${STUDIO_API}/api/cloudinary-status`);
  const data = await res.json();
  if (!res.ok || !data.ok) {
    return { configured: false, mode: "none", cloudName: "" };
  }
  return {
    configured: Boolean(data.configured),
    mode: data.mode || "none",
    cloudName: data.cloudName || "",
  };
}

export async function saveCloudinaryConfig(payload: {
  cloudinaryUrl?: string;
  cloudName?: string;
  apiKey?: string;
  apiSecret?: string;
  uploadPreset?: string;
}): Promise<CloudinaryStatus> {
  const res = await fetch(`${STUDIO_API}/api/cloudinary-config`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Could not save Cloudinary config");
  }
  return {
    configured: Boolean(data.configured),
    mode: data.mode || "none",
    cloudName: data.cloudName || "",
  };
}

export async function compressAndUploadImage(file: File, slug: string): Promise<Img> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const imgEl = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not read selected image"));
      el.src = objectUrl;
    });

    const full = renderScaledWebp(imgEl, 1400, 0.84);

    const res = await fetch(`${STUDIO_API}/api/upload`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        dataUrl: full.dataUrl,
        w: full.w,
        h: full.h,
      }),
    });

    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || "Cloudinary upload failed");
    }
    return data.img as Img;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function saveProjectToStudio(
  project: Project,
  originalSlug?: string
): Promise<{ project: Project; projects: Project[] }> {
  const res = await fetch(`${STUDIO_API}/api/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ project, originalSlug }),
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Could not save project");
  }
  return { project: data.project, projects: data.projects };
}

export async function deleteProjectFromStudio(slug: string): Promise<Project[]> {
  const res = await fetch(`${STUDIO_API}/api/projects?slug=${encodeURIComponent(slug)}`, {
    method: "DELETE",
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Could not delete project");
  }
  return data.projects;
}
