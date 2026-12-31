/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Enlaces antiguos que se compartieron y daban error 404
  async redirects() {
    return [
      { source: "/halloween", destination: "/", permanent: false },
      { source: "/arriendo", destination: "/eventos", permanent: false },
    ];
  },
  images: {
    // Agrega aquí los dominios remotos si las fotos se sirven desde un CMS o CDN externo
    remotePatterns: [],
  },
};

module.exports = nextConfig;
