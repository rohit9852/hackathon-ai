/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    allowedDevOrigins: [
      "https://3000-firebase-hackthon-marketing-1757142787091.cluster-a6zx3cwnb5hnuwbgyxmofxpkfe.cloudworkstations.dev",
      "http://3000-firebase-hackthon-marketing-1757142787091.cluster-a6zx3cwnb5hnuwbgyxmofxpkfe.cloudworkstations.dev",
    ],
  },
  webpack: (config, { isServer }) => {
    // Handle pdf-parse library issues
    if (isServer) {
      config.externals = [...(config.externals || []), "pdf-parse"];
    }

    // Add fallback for Node.js modules
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      crypto: false,
    };

    return config;
  },
};

export default nextConfig;
