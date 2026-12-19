/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets a production build run beside `next dev` without sharing the .next folder.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    qualities: [75, 85, 90, 95],
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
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
