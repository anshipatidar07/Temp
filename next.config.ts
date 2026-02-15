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
      },
      {
        protocol: 'https',
        hostname: 'wedworks.s3.amazonaws.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'wedworks.s3.us-east-1.amazonaws.com',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;