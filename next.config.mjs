/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // three.js + drei ship modern ESM; transpiling keeps the build predictable.
  transpilePackages: ["three"],
};

export default nextConfig;
