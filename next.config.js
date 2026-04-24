/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['lh3.googleusercontent.com'],
  },
  async rewrites() {
    return [
      {
        source: '/api/auth/:path*',
        destination: 'http://localhost:3000/api/auth/:path*',
      },
      {
        source: '/api/jobs/:path*',
        destination: 'http://localhost:3000/api/jobs/:path*',
      },
    ]
  },
}

module.exports = nextConfig
