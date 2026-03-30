import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cargoarchitecture.ca" },
    ],
    unoptimized: true,
  },
};

export default nextConfig;
