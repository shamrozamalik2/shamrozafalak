import type { NextConfig } from "next";

// Fully static export: the site has no server code, so it deploys as plain files
// (Render static site, Vercel, Netlify, any CDN). trailingSlash keeps /work/probusinesscloud/ working.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // No floating Next.js badge in the corner during development.
  devIndicators: false,
};

export default nextConfig;
