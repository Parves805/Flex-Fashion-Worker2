/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true, // ✅ image optimization বন্ধ করে দেবে (CPanel-এ দরকার)
  },
};

export default nextConfig;
