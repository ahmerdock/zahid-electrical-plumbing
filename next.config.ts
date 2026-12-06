import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // The saved dev cache kept serving stale CSS after stylesheet edits.
    turbopackFileSystemCacheForDev: false,
  },
  cacheComponents: true,
  images: {
    // AVIF is about a third smaller than WebP for photos; browsers without it get WebP.
    formats: ["image/avif", "image/webp"],
  },
  partialPrefetching: true,
  reactCompiler: true,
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
