/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'vibecaas.com',
      },
      {
        protocol: 'https',
        hostname: 'www.neuralquantum.ai',
      },
    ],
  },
};

export default nextConfig;
