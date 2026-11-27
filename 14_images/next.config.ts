import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
domains:['tse1.mm.bing.net']
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
