import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    // Decision D12, anti-crawling layer 3 of 3:
    // X-Robots-Tag on EVERY response (pages, per-item routes, OG images, API).
    // Layers 1–2 live in app/layout.tsx (robots meta) and app/robots.ts (robots.txt).
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
    ];
  },
};

export default nextConfig;
