import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export to `out/` for Cloudflare Pages (no server).
  output: "export",
  images: {
    // The default image optimizer needs a server; serve images as-is.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "covers.openlibrary.org" },
    ],
  },
};

export default nextConfig;
