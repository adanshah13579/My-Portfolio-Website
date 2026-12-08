# Shah Software Agency

Official website for **Shah Software Agency** — custom web platforms, iOS & Android mobile apps, multi-vendor marketplaces, and enterprise ERP systems.

- **Contact / WhatsApp:** `0315 8260527` (`+92 315 8260527`)
- **Stack:** Next.js 16 (Static Export), React 19, TypeScript, Tailwind CSS v4, Cloudinary CDN

## Local Development & Studio Mode

```bash
npm install
npm run dev
```

Running `npm run dev` launches both Next.js and the Local Studio API (`http://127.0.0.1:3099`), allowing you to:
- Attach **Cloudinary** once (saved locally to gitignored `.env.local`) and upload project screenshots directly to Cloudinary CDN (`f_auto,q_auto`) without storing heavy images in the repo.
- Add or update live project links and create new projects directly in `src/data/projects.json`.

## Production Static Build

```bash
npm run build
```

Generates a fast static website in `out/` ready for Netlify or any static host (with all Local Studio edit controls automatically stripped for public visitors).
