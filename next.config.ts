import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Small stylesheets: send them with the HTML so they do not block first paint.
    inlineCss: true,
  },
};

export default nextConfig;
