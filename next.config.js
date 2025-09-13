/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['hireautomationexperts.com'],
  },
  // Enable compression and optimization
  compress: true,
  poweredByHeader: false,
  // SEO and performance optimizations
  swcMinify: true,
  // Configure for production build
  output: 'standalone',
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig