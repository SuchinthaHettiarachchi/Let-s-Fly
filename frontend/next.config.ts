import type { NextConfig } from "next";
import { oldLinks } from "./src/data/old-links";

const nextConfig: NextConfig = {
  redirects: async () => oldLinks,
  // Keeps test addresses (vercel.app, karalliyaddaone.tech) and the CMS out of Google.
  headers: async () => [
    {
      source: "/:path*",
      missing: [{ type: "host", value: "(www\\.)?letsfly\\.lk" }],
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    },
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.r2.dev",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**.r2.cloudflarestorage.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
