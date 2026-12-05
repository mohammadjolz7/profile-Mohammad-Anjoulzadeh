/** @type {import('next').NextConfig} */
const nextConfig = {
  // The Dockerfile sets STANDALONE=1; plain `npm start` works without it.
  output: process.env.STANDALONE === "1" ? "standalone" : undefined,
  poweredByHeader: false,
  reactStrictMode: true,
};
export default nextConfig;
