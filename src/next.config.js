/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['cdn.magicpatterns.com', 'github.com']
  },
  // Enable App Router
  experimental: {
    appDir: true
  }
};
module.exports = nextConfig;
