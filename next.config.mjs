/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export -> produces a standalone `out/` folder
  output: "export",
  // Image Optimization server is unavailable in a static export
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
