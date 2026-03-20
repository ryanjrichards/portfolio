import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["logo.clearbit.com"],
  },
  serverExternalPackages: ["better-sqlite3", "geoip-lite"],
};

export default nextConfig;
