import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/projects/adops-signal",
        destination: "/projects/signalops-ai",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
