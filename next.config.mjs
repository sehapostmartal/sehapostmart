/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'xtqfzfsczggoecjsjggz.supabase.co',
      },
    ],
  },
};

export default nextConfig;
