import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/projects/adops-signal",
        destination: "/projects/signalops-ai",
        permanent: true,
      },
      {
        source: "/projects/agentops-control-tower",
        destination: "/projects/qcells-hems-vpp-smgw",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
