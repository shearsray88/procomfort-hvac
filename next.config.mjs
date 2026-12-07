/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    return [{ source: '/app', destination: '/app/index.html' }];
  },
};

export default nextConfig;
