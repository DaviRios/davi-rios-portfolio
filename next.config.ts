import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Português é o idioma padrão e mora na raiz; /en e /es são as outras versões.
  async redirects() {
    return [{ source: "/pt", destination: "/", permanent: true }];
  },
  async rewrites() {
    return [{ source: "/", destination: "/pt" }];
  },
};

export default nextConfig;
