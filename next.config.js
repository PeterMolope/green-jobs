/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  // Fix Turbopack configuration
  turbopack: {},

  // Move serverExternalPackages from experimental to top level
  serverExternalPackages: ["@prisma/client"],
};

module.exports = nextConfig;
