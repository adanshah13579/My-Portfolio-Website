import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export → `npm run build` writes a plain website to /out
  // (drag that folder onto Netlify Drop, or host it anywhere).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
