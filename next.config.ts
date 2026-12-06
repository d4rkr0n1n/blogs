import type { NextConfig } from "next";

// Project site lives at https://d4rkr0n1n.github.io/blogs/.
const basePath = process.env.NODE_ENV === "production" ? "/blogs" : "";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files only: `next build` writes the site to out/.
  output: "export",
  basePath,
  // next/link adds basePath itself; plain <a> links to files in public/ need it from here.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  // cacheComponents / partialPrefetching are unsupported with static export.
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
