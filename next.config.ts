import type { NextConfig } from "next";
const nextConfig = {
  optimizeFonts: false,
  reactStrictMode: false,
  images: {
    domains: ["145.223.20.213", "cms.mentors.com.bd", "192.168.10.90", "192.168.10.32"],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '**',
      },
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    unoptimized: false,
  },
  async headers() {
    return [
      {
        source: '/_next/image',
        headers: [
          {
            key: 'Content-Disposition',
            value: 'inline',
          },
        ],
      },
    ];
  },
};
module.exports = nextConfig;

// const nextConfig: NextConfig = {
//   output: "export", // Enables static exports
//   reactStrictMode: true, // Enforces React's strict mode for better development practices
//   trailingSlash: true, // Ensures trailing slashes for all routes
//   images: {
//     unoptimized: true, // Disables Next.js image optimization (needed for static export)
//   },
// };

// export default nextConfig;
