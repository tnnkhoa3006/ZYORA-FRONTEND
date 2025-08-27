import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Warning during builds, error during development
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
};

export default nextConfig;
