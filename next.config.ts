<<<<<<< HEAD
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",   // keep if still using picsum
      },
      {
        protocol: "https",
        hostname: "api.dicebear.com", // add dicebear
=======
/** @type {import('next').NextConfig} */
const nextConfig = {
  // 1. MOVE IT HERE (Root level) and RENAME IT:
  serverExternalPackages: ['puppeteer-core', '@sparticuz/chromium'],

  eslint: {
    ignoreDuringBuilds: true,
  },

  experimental: {
    optimizeCss: false,
    // 2. REMOVE IT FROM HERE
  },

  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'api.dicebear.com',
        pathname: '/7.x/initials/svg/**',
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
      },
    ],
  },
};

<<<<<<< HEAD
export default nextConfig;

=======
module.exports = nextConfig;
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
