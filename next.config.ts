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
      },
    ],
  },
};

export default nextConfig;

