/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  // Three.js / R3F need transpilation in some setups
  transpilePackages: ['three'],
};

module.exports = nextConfig;
