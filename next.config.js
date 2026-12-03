/** @type {import('next').NextConfig} */
const nextConfig = {
  // /kgmartin is a self-contained static section in public/kgmartin/ (own
  // styles, no Flooho layout or analytics). Next serves public/ files only at
  // their exact path, so map the section's folder URLs to their index.html.
  // Next's default trailing-slash handling redirects /kgmartin/ to /kgmartin
  // first, so both forms land here. Paths containing a dot (assets) are left
  // alone and served from public/ directly.
  async rewrites() {
    return [
      { source: "/kgmartin", destination: "/kgmartin/index.html" },
      {
        source: "/kgmartin/:path((?!.*\\.).+)",
        destination: "/kgmartin/:path/index.html",
      },
    ];
  },
};

module.exports = nextConfig;
