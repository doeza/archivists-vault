import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Intentionally permissive — this is a CTF target
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
};

export default nextConfig;
