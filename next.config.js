/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    turbo: {
      root: __dirname,
    },
  },
  // Optimize for production
  swcMinify: true,
  compress: true,
  poweredByHeader: false,
}

module.exports = nextConfig
