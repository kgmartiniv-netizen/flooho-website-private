// /kgmartin/* is served by a separate Next.js app (repo kgmartin-website, its
// own Vercel project) using Next multi-zones. That app sets basePath
// "/kgmartin", so its pages and its /_next assets all live under /kgmartin and
// these two rewrites forward everything there. Set KGMARTIN_ORIGIN to point
// at another deployment (e.g. http://localhost:3200 in local dev).
// Links from Flooho pages to /kgmartin must be plain <a>, not next/link.
const KGMARTIN_ORIGIN =
  process.env.KGMARTIN_ORIGIN || "https://kgmartin-website.vercel.app";

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: "/kgmartin", destination: `${KGMARTIN_ORIGIN}/kgmartin` },
      { source: "/kgmartin/:path+", destination: `${KGMARTIN_ORIGIN}/kgmartin/:path+` },
    ];
  },
};

module.exports = nextConfig;
