import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve the spelling bee game (public/spelling-bee.html) at the home page.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/spelling-bee.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
