import type { NextConfig } from "next";
const nextConfig = {
  optimizeFonts: false,
  reactStrictMode: false,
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
