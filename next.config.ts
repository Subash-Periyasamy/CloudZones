import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export", // `npm run build` writes a plain static site to ./out
  trailingSlash: true,
  devIndicators: false,
  images: { unoptimized: true },
};

export default config;
