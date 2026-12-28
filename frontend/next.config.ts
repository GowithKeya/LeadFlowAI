import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // Public portfolio demos must never proxy API calls to any backend.
    if (process.env.NEXT_PUBLIC_LEADFLOW_DEMO === "1") return [];
    // Preserve the local Flask development workflow. Hosted deployments opt in to an explicit backend.
    const backend = process.env.LEADFLOW_BACKEND_URL || (process.env.VERCEL ? "" : "http://127.0.0.1:5000");
    if (!backend) return [];
    const url = new URL(backend);
    if (url.username || url.password || !["http:", "https:"].includes(url.protocol)) {
      throw new Error("LEADFLOW_BACKEND_URL must be an HTTP(S) URL without credentials.");
    }
    if (process.env.VERCEL && url.protocol !== "https:") {
      throw new Error("Hosted LeadFlow backends must use HTTPS.");
    }
    return [{ source: "/api/:path*", destination: `${backend.replace(/\/+$/, "")}/api/:path*` }];
  },
};

export default nextConfig;