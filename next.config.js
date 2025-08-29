/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable Turbopack for development (simplified)
  experimental: {
    // Optimized for production deployment
    optimizePackageImports: ['lucide-react', '@radix-ui/react-slot'],
    serverComponentsExternalPackages: []
  },

  // TypeScript configuration
  typescript: {
    // Dangerously allow production builds to successfully complete even if your project has TypeScript errors
    ignoreBuildErrors: false,
  },

  // ESLint configuration
  eslint: {
    // Warning: This allows production builds to successfully complete even if your project has ESLint errors
    ignoreDuringBuilds: false,
  },

  // Image optimization
  images: {
    domains: [
      'images.unsplash.com',
      'cdn.monad.xyz',
      'harmony-assets.s3.amazonaws.com'
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Webpack configuration - only when not using Turbopack
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Skip webpack config when using turbopack
    if (process.env.TURBOPACK) {
      return config;
    }

    // Optimized for performance - removed Three.js webpack config

    return config;
  },

  // Headers for better performance and security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          }
        ]
      },
      // Cache static assets
      {
        source: '/assets/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      }
    ];
  },

  // Redirects and rewrites
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true
      }
    ];
  },

  // Compression
  compress: true,

  // Power-related optimizations
  poweredByHeader: false,
  reactStrictMode: true,
  swcMinify: true,

  // Output configuration (removed standalone for development)
  // output: 'standalone',

  // Environment variables (public)
  env: {
    NEXT_PUBLIC_APP_NAME: 'Monad Harmony',
    NEXT_PUBLIC_APP_VERSION: '1.0.0',
    NEXT_PUBLIC_MONAD_NETWORK_URL: 'https://monad.xyz',
  }
};

module.exports = nextConfig;