/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    //domains: ['lh3.googleusercontent.com'],
    remotePatterns: [
    {
      protocol: 'https',
      hostname: 'lh3.googleusercontent.com'
    }
  ]
  },
  async rewrites() {
    return [
      // {
      //   source: '/api/auth/:path*',
      //   destination: 'https://backend-nine-phi-12.vercel.app/api/auth/:path*',
      // },
      {
        source: '/api/jobs/:path*',
        destination: 'https://backend-nine-phi-12.vercel.app/api/jobs/:path*',
      },
    ]
  },
}

module.exports = nextConfig

