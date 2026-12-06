import type { NextConfig } from 'next';
const nextConfig: NextConfig = { cacheComponents: false, partialPrefetching: false, experimental: { serverActions: { bodySizeLimit: '3mb' } } };
export default nextConfig;
