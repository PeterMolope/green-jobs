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
    const backendUrl = process.env.BACKEND_URL
    return [
      {
        source: '/api/auth/:path*',
        destination: `${backendUrl}/api/auth/:path*`,
      },
      {
        source: '/api/jobs/:path*',
        destination: `${backendUrl}/api/jobs/:path*`,
      },
    ]
  },
}

module.exports = nextConfig

