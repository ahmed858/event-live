/** @type {import('next').NextConfig} */

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Enable static export for hosting on static file servers
  output: 'export',
  // Disable server-side features
  trailingSlash: true,
  // Configure for static hosting
  basePath: '',
  // Ensure all images are optimized for static export
  experimental: {
    // Remove any experimental server features
  }
}

export default nextConfig;
