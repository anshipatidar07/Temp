// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'http',
//         hostname: 'localhost',
//         port: '5000',
//         pathname: '/uploads/**', // Be specific about the path if you can
//       },
//     ],
//   },
// };

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    optimizeCss: false,   // disable lightningcss
  },
  // ...any other config you have...
  images: {
    remotePatterns: [
      // This is the one you added for your backend
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
        pathname: '/uploads/**',
      },
      // --- ADD THIS NEW ONE ---
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**', // Allows any path on picsum.photos
      },
      {
        protocol: 'https',
        hostname: 'api.dicebear.com',
        pathname: '/7.x/initials/svg/**',
      },
    ],
  },
};

module.exports = nextConfig;
