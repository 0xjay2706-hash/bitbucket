/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Enable standalone output for Docker deployment
  output: 'standalone',
  // Experimental features
  experimental: {
    // Server Actions are stable in Next.js 14+
  },
}

export default nextConfig
