import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
      { source: "/opensource", destination: "/work", permanent: true },
      { source: "/films", destination: "/studio", permanent: true },
      { source: "/experience", destination: "/about", permanent: true },
      { source: "/certifications", destination: "/about", permanent: true },
      { source: "/resume", destination: "/about", permanent: true },
      { source: "/contact", destination: "/connect", permanent: true },
      { source: "/work/the-reef", destination: "/studio", permanent: true },
      { source: "/work/mj-ord", destination: "/work/mjord", permanent: true },
      {
        source: "/work/the-museum-of-ordinary-objects",
        destination: "/work/museum-of-ordinary-objects",
        permanent: true,
      },
      { source: "/work/moviola", destination: "/work", permanent: true },
    ];
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
