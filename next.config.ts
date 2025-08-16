import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Warning during builds, error during development
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
