"use client";

import { useEffect, useRef, useState } from "react";
import {
  buildImgFromUrl,
  type CloudinaryStatus,
  compressAndUploadImage,
  deleteProjectFromStudio,
  getCloudinaryStatus,
  inferLinkLabel,
  saveCloudinaryConfig,
  saveProjectToStudio,
} from "@/lib/studio-client";
import type { Category, Img, Project } from "@/lib/types";
import { Close, Figma, LinkIcon, Trash, Upload } from "./Icons";

type Props = {
  project: Project | null;
  onClose: () => void;
  onSaved: (saved: Project, allProjects: Project[]) => void;
  onDeleted?: (allProjects: Project[]) => void;
};

const EMPTY_PROJECT: Project = {
  slug: "",
  title: "",
  subtitle: "",
  category: "web",
  kind: "Client Delivery",
  status: "Live Production",
  stack: ["Next.js", "TypeScript", "Node.js"],
  summary: "",
  features: [],
  overview: [],
  cover: null,
  gallery: [],
  link: "",
  linkLabel: "",
  figmaUrl: "",
};

export default function ProjectEditorModal({
  project,
  onClose,
  onSaved,
  onDeleted,
}: Props) {
  const isNew = !project;
  const base = project ?? EMPTY_PROJECT;

  const [title, setTitle] = useState(base.title);
  const [subtitle, setSubtitle] = useState(base.subtitle);
  const [category, setCategory] = useState<Category>(base.category);
  const [status, setStatus] = useState(base.status);
  const [link, setLink] = useState(base.link ?? "");
  const [linkLabel, setLinkLabel] = useState(base.linkLabel ?? "");
  const [figmaUrl, setFigmaUrl] = useState(base.figmaUrl ?? "");
  const [summary, setSummary] = useState(base.summary);
  const [stackInput, setStackInput] = useState(base.stack.join(", "));
  const [featuresInput, setFeaturesInput] = useState(base.features.join("\n"));
  const [cover, setCover] = useState<Img | null>(base.cover ?? null);
  const [gallery, setGallery] = useState<Img[]>(base.gallery ?? []);
  const [directImgUrl, setDirectImgUrl] = useState("");
  const [showMoreDetails, setShowMoreDetails] = useState(isNew);

  // Cloudinary connection state
  const [cld, setCld] = useState<CloudinaryStatus>({
    configured: false,
    mode: "none",
    cloudName: "",
  });
  const [showCldSetup, setShowCldSetup] = useState(false);
  const [cldUrl, setCldUrl] = useState("");
  const [cldName, setCldName] = useState("dn1x8zwti");
  const [cldApiKey, setCldApiKey] = useState("");
  const [cldApiSecret, setCldApiSecret] = useState("");
  const [cldPreset, setCldPreset] = useState("");
  const [savingCld, setSavingCld] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    getCloudinaryStatus()
      .then((s) => {
        setCld(s);
        if (s.cloudName) setCldName(s.cloudName);
        if (!s.configured) setShowCldSetup(true);
      })
      .catch(() => {});

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  async function handleConnectCloudinary() {
    setError(null);
    setSavingCld(true);
    try {
      const nextStatus = await saveCloudinaryConfig({
        cloudinaryUrl: cldUrl,
        cloudName: cldName,
        apiKey: cldApiKey,
        apiSecret: cldApiSecret,
        uploadPreset: cldPreset,
      });
      setCld(nextStatus);
      setShowCldSetup(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not connect Cloudinary"
      );
    } finally {
      setSavingCld(false);
    }
  }

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    if (!cld.configured) {
      setShowCldSetup(true);
      setError("Pehle neeche Cloudinary connect karein (ya direct image URL paste karein).");
      return;
    }
    setError(null);
    setUploading(true);
    try {
      const slugSeed =
        project?.slug ||
        title
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, "-")
          .replace(/^-+|-+$/g, "") ||
        "project";

      const uploaded: Img[] = [];
      const selected = Array.from(files).slice(0, 3);
      for (const f of selected) {
        const img = await compressAndUploadImage(f, slugSeed);
        uploaded.push(img);
      }

      setGallery((prev) => [...prev, ...uploaded]);
      setCover((prev) => prev ?? uploaded[0] ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Cloudinary upload failed");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function handleAddDirectUrl() {
    if (!directImgUrl.trim()) return;
    const img = buildImgFromUrl(directImgUrl);
    setGallery((prev) => [...prev, img]);
    setCover((prev) => prev ?? img);
    setDirectImgUrl("");
  }

  function removeImage(src: string) {
    const nextGallery = gallery.filter((g) => g.src !== src);
    setGallery(nextGallery);
    if (cover?.src === src) {
      setCover(nextGallery[0] ?? null);
    }
  }

  function makeCover(img: Img) {
    setCover(img);
    if (!gallery.some((g) => g.src === img.src)) {
      setGallery([img, ...gallery]);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Project title zaroori hai");
      setShowMoreDetails(true);
      return;
    }
    setError(null);
    setSaving(true);
    try {
      const trimmedLink = link.trim();
      const normalizedLink =
        trimmedLink && !/^https?:\/\//i.test(trimmedLink)
          ? `https://${trimmedLink}`
          : trimmedLink;

      const trimmedFigma = figmaUrl.trim();
      const normalizedFigma =
        trimmedFigma && !/^https?:\/\//i.test(trimmedFigma)
          ? `https://${trimmedFigma}`
          : trimmedFigma;

      const parsedStack = stackInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const parsedFeatures = featuresInput
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const allImages =
        gallery.length > 0 ? gallery : cover ? [cover] : [];
      const activeCover = cover ?? allImages[0] ?? null;

      const payload: Project = {
        ...base,
        slug:
          project?.slug ||
          title
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, "-")
            .replace(/^-+|-+$/g, ""),
        title: title.trim(),
        subtitle: subtitle.trim() || "Software Product",
        category,
        kind: base.kind || "Client Delivery",
        status:
          status.trim() ||
          (normalizedLink ? "Live Production" : "Production Build"),
        link: normalizedLink,
        linkLabel: normalizedLink
          ? inferLinkLabel(normalizedLink, linkLabel)
          : "",
        figmaUrl: normalizedFigma,
        summary:
          summary.trim() ||
          `${title.trim()} engineered and delivered by Shah Software Agency.`,
        stack: parsedStack.length > 0 ? parsedStack : ["React", "Node.js"],
        features:
          parsedFeatures.length > 0
            ? parsedFeatures
            : base.features.length > 0
            ? base.features
            : ["End-to-end architecture, UI engineering and deployment"],
        overview:
          base.overview && base.overview.length > 0
            ? base.overview
            : [
                summary.trim() ||
                  `${title.trim()} built by Shah Software Agency for production scale and fast performance.`,
              ],
        cover: activeCover,
        gallery: allImages,
      };

      const res = await saveProjectToStudio(payload, project?.slug);
      onSaved(res.project, res.projects);
    } catch (err) {
      setError(
        err instanceof Error
          ? `${err.message} (make sure 'npm run dev' is running)`
          : "Save failed"
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!project) return;
    if (!window.confirm(`Delete "${project.title}" from projects?`)) return;
    setSaving(true);
    setError(null);
    try {
      const remaining = await deleteProjectFromStudio(project.slug);
      onDeleted?.(remaining);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setSaving(false);
    }
  }

  const previewImages: Img[] = [];
  if (cover) previewImages.push(cover);
  for (const g of gallery) {
    if (!previewImages.some((x) => x.src === g.src)) {
      previewImages.push(g);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isNew ? "Add new project" : `Edit ${project.title}`}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        onSubmit={handleSave}
        onClick={(e) => e.stopPropagation()}
        className="card relative max-h-[90vh] w-full max-w-xl overflow-y-auto border-line-strong bg-surface p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="label text-accent">
              {isNew ? "Shah Agency Studio · New Project" : "Cloudinary Image & Link"}
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              {isNew ? "Add New Project" : project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line hover:border-line-strong"
          >
            <Close />
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="mt-6 space-y-6">
          {/* 1. OPTIONAL LIVE LINK */}
          <div>
            <label htmlFor="proj-link" className="flex items-center gap-2 text-sm font-medium">
              <LinkIcon width={15} height={15} className="text-accent" />
              Live Link <span className="text-xs font-normal text-muted">(optional — agar live URL / Play / App Store link ho)</span>
            </label>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-[1fr_140px]">
              <input
                id="proj-link"
                type="text"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://... (leave empty if NDA / no link)"
                className="w-full rounded-xl border border-line-strong bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
              <input
                type="text"
                value={linkLabel}
                onChange={(e) => setLinkLabel(e.target.value)}
                placeholder="Label (auto)"
                aria-label="Optional link button label"
                className="w-full rounded-xl border border-line bg-bg px-3 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          {/* 1B. OPTIONAL FIGMA DESIGN LINK */}
          <div>
            <label htmlFor="proj-figma" className="flex items-center gap-2 text-sm font-medium">
              <Figma width={15} height={15} className="text-accent" />
              Figma Design Link <span className="text-xs font-normal text-muted">(optional — Figma file URL)</span>
            </label>
            <input
              id="proj-figma"
              type="text"
              value={figmaUrl}
              onChange={(e) => setFigmaUrl(e.target.value)}
              placeholder="https://www.figma.com/file/..."
              className="mt-2 w-full rounded-xl border border-line-strong bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
            />
          </div>

          {/* 2. CLOUDINARY UPLOAD + DIRECT URL */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm font-medium">
                <Upload width={15} height={15} className="text-accent" />
                Project Image via Cloudinary ({previewImages.length})
              </span>
              <button
                type="button"
                onClick={() => setShowCldSetup((v) => !v)}
                className="cursor-pointer rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem] text-muted hover:border-accent hover:text-accent"
              >
                {cld.configured
                  ? `✓ Cloudinary (${cld.cloudName})`
                  : "⚙ Attach Cloudinary"}
              </button>
            </div>

            {/* Inline 1-time Cloudinary setup saved straight into .env.local */}
            {showCldSetup && (
              <div className="mt-3 space-y-3 rounded-2xl border border-accent/35 bg-bg/80 p-4">
                <p className="text-xs text-muted">
                  Attach Cloudinary once (saved locally to gitignored <code className="text-accent">.env.local</code>). Paste <strong className="text-ink">CLOUDINARY_URL</strong> <em>or</em> Cloud Name + API Key/Secret (or Unsigned Preset):
                </p>
                <input
                  type="password"
                  value={cldUrl}
                  onChange={(e) => setCldUrl(e.target.value)}
                  placeholder="Optional: cloudinary://API_KEY:API_SECRET@CLOUD_NAME"
                  className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-xs focus:border-accent focus:outline-none"
                />
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={cldName}
                    onChange={(e) => setCldName(e.target.value)}
                    placeholder="Cloud Name (e.g. dn1x8zwti)"
                    className="rounded-xl border border-line bg-surface px-3 py-2 text-xs focus:border-accent focus:outline-none"
                  />
                  <input
                    type="text"
                    value={cldPreset}
                    onChange={(e) => setCldPreset(e.target.value)}
                    placeholder="Unsigned Preset (optional)"
                    className="rounded-xl border border-line bg-surface px-3 py-2 text-xs focus:border-accent focus:outline-none"
                  />
                  <input
                    type="text"
                    value={cldApiKey}
                    onChange={(e) => setCldApiKey(e.target.value)}
                    placeholder="API Key (for signed upload)"
                    className="rounded-xl border border-line bg-surface px-3 py-2 text-xs focus:border-accent focus:outline-none"
                  />
                  <input
                    type="password"
                    value={cldApiSecret}
                    onChange={(e) => setCldApiSecret(e.target.value)}
                    placeholder="API Secret (for signed upload)"
                    className="rounded-xl border border-line bg-surface px-3 py-2 text-xs focus:border-accent focus:outline-none"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={savingCld}
                    onClick={handleConnectCloudinary}
                    className="btn btn-accent min-h-9 px-4 text-xs"
                  >
                    {savingCld ? "Connecting..." : "Save Cloudinary to .env.local"}
                  </button>
                </div>
              </div>
            )}

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
            />

            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="mt-3 flex w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-line-strong bg-bg/60 px-4 py-5 text-sm transition-colors hover:border-accent hover:bg-bg"
            >
              <Upload width={20} height={20} className="text-accent" />
              <span className="font-medium">
                {uploading
                  ? "Uploading to Cloudinary CDN..."
                  : "Upload image directly to Cloudinary"}
              </span>
              <span className="text-xs text-muted">
                Zero files stored in repo · served fast via Cloudinary f_auto,q_auto
              </span>
            </button>

            {/* Paste existing Cloudinary image URL */}
            <div className="mt-2.5 flex gap-2">
              <input
                type="text"
                value={directImgUrl}
                onChange={(e) => setDirectImgUrl(e.target.value)}
                placeholder="Or paste Cloudinary image URL (https://res.cloudinary.com/...)"
                className="flex-1 rounded-xl border border-line bg-bg px-3 py-2 text-xs text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddDirectUrl}
                className="rounded-xl border border-line-strong px-3.5 py-2 text-xs font-medium hover:border-accent hover:text-accent"
              >
                Add URL
              </button>
            </div>

            {previewImages.length > 0 && (
              <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {previewImages.map((img) => {
                  const isCover = cover?.src === img.src;
                  return (
                    <li
                      key={img.src}
                      className={`group relative overflow-hidden rounded-xl border bg-bg ${
                        isCover ? "border-accent" : "border-line"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.sm || img.src}
                        alt="Uploaded preview"
                        className="aspect-[16/10] w-full object-cover object-top"
                      />
                      <div className="flex items-center justify-between gap-1 bg-surface/95 px-2 py-1.5 text-[0.7rem]">
                        {isCover ? (
                          <span className="font-mono font-semibold text-accent">
                            ★ Cover
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => makeCover(img)}
                            className="cursor-pointer text-muted hover:text-ink"
                          >
                            Set cover
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeImage(img.src)}
                          aria-label="Remove image"
                          className="cursor-pointer rounded px-1.5 py-0.5 text-red-400 hover:bg-red-500/15"
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* 3. PROJECT TEXT DETAILS */}
          <div className="border-t border-line pt-4">
            {!isNew && (
              <button
                type="button"
                onClick={() => setShowMoreDetails((v) => !v)}
                className="cursor-pointer text-xs font-medium text-muted hover:text-ink"
              >
                {showMoreDetails
                  ? "▾ Hide project text details"
                  : "▸ Edit title, category, summary or tech stack (already filled)"}
              </button>
            )}

            {showMoreDetails && (
              <div className="mt-4 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-muted">Project Title *</label>
                    <input
                      type="text"
                      required={isNew}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. FinFlow ERP"
                      className="mt-1 w-full rounded-xl border border-line bg-bg px-3.5 py-2 text-sm focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-muted">Short Subtitle</label>
                    <input
                      type="text"
                      value={subtitle}
                      onChange={(e) => setSubtitle(e.target.value)}
                      placeholder="e.g. B2B invoicing SaaS"
                      className="mt-1 w-full rounded-xl border border-line bg-bg px-3.5 py-2 text-sm focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-muted">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as Category)}
                      className="mt-1 w-full rounded-xl border border-line bg-bg px-3.5 py-2 text-sm focus:border-accent focus:outline-none"
                    >
                      <option value="web">Web & SaaS</option>
                      <option value="marketplace">Marketplace</option>
                      <option value="mobile">Mobile App</option>
                      <option value="admin">ERP & Admin</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-muted">Status Badge</label>
                    <input
                      type="text"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      placeholder="Live Website / Google Play / NDA"
                      className="mt-1 w-full rounded-xl border border-line bg-bg px-3.5 py-2 text-sm focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-muted">Short Summary</label>
                  <textarea
                    rows={2}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="1–2 lines explaining what this product does..."
                    className="mt-1 w-full rounded-xl border border-line bg-bg px-3.5 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-muted">
                    Tech Stack (comma separated)
                  </label>
                  <input
                    type="text"
                    value={stackInput}
                    onChange={(e) => setStackInput(e.target.value)}
                    placeholder="Next.js, React Native, PostgreSQL, Stripe"
                    className="mt-1 w-full rounded-xl border border-line bg-bg px-3.5 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-muted">
                    Key Features (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={featuresInput}
                    onChange={(e) => setFeaturesInput(e.target.value)}
                    placeholder={
                      "Live WebSocket notifications\nRole-based admin dashboard"
                    }
                    className="mt-1 w-full rounded-xl border border-line bg-bg px-3.5 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          {!isNew && onDeleted ? (
            <button
              type="button"
              onClick={handleDelete}
              disabled={saving}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs text-red-400 hover:bg-red-500/10"
            >
              <Trash width={14} height={14} /> Delete project
            </button>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-ghost min-h-11 px-5 text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="btn btn-accent min-h-11 px-6 text-sm disabled:opacity-50"
            >
              {saving ? "Saving..." : isNew ? "Create Project" : "Save Changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
