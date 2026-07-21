import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow images from common external sources when you swap in real assets
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "**.googleapis.com",
      },
    ],
  },

  // Vercel zero-config: no output setting needed — defaults to "server" which
  // Vercel handles automatically. Set to "standalone" only if self-hosting.

  // Strict headers for security (Vercel respects these)
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
