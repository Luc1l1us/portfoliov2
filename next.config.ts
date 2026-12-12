import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV == 'production'

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    alwaysCheck15m: {
      stale: 60,
      revalidate: 900,
      expire: 86400,
    }
  },
  allowedDevOrigins: ["192.168.68.113"],
/*   basePath: isProd ? '/portfoliov2' : '',
  output: 'export', */
  images: {
    unoptimized: true,
  }
};

export default nextConfig;
