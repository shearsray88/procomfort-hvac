/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    return [
      { source: '/app', destination: '/app/index.html' },
      { source: '/app/pro', destination: '/app/pro/index.html' },
    ];
  },
};

export default nextConfig;
