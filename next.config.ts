import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All hero/gallery assets are served locally from /public/img.
    // Remote patterns kept only in case a future variant pulls a CDN asset directly.
    remotePatterns: [
      { protocol: "https", hostname: "images.squarespace-cdn.com" },
      { protocol: "https", hostname: "dreamsplasticsurgery.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
