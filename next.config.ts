import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // reactStrictMode: false,
  allowedDevOrigins: ["192.168.1.128", "10.26.189.136"],
  async redirects() {
    return [
      {
        source: "/services",
        destination: "/collaboration",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
