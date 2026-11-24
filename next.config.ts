import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  output: 'export',
  images: { loader: 'custom', loaderFile: './src/lib/image-loader.ts' },
  poweredByHeader: false,
  reactStrictMode: true,
};
export default nextConfig;
