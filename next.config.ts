import type { NextConfig } from "next";

// Static export: builds plain HTML/CSS/JS into /out for shared hosting (MilesWeb / Hostinger / cPanel).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // /about/ -> about/index.html, which Apache/LiteSpeed serve with no rewrite rules
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
