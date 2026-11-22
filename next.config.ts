import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: lets the password gate work through the remote preview proxy.
  experimental: {
    serverActions: {
      allowedOrigins: ["localhost:4280", "*.localhost:7878", "localhost:7878"],
    },
  },
  allowedDevOrigins: ["*.localhost", "p4280.localhost"],
};

export default nextConfig;
