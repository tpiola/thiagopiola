import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["lucide-react"],
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 768, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Rotas da versão anterior do site (v4) apontam para a home atual, sem 404.
  redirects: async () => [
    {
      source: "/:path*",
      has: [{ type: "host", value: "www.thiagopiola.com.br" }],
      destination: "https://thiagopiola.com.br/:path*",
      permanent: true,
    },
    { source: "/politica-de-privacidade", destination: "/privacidade", permanent: true },
    { source: "/termos-de-uso", destination: "/privacidade", permanent: true },
    { source: "/obrigado", destination: "/", permanent: true },
    { source: "/sobre", destination: "/trajetoria", permanent: true },
    { source: "/empresas/:path*", destination: "/atuacao", permanent: true },
    { source: "/saude/:path*", destination: "/", permanent: true },
    { source: "/newsletter/:path*", destination: "/", permanent: true },
    { source: "/blog", destination: "/", permanent: true },
    { source: "/blog/:slug*", destination: "/", permanent: true },
    { source: "/oferta", destination: "https://reidasvendas.com.br", permanent: false },
    { source: "/diagnostico", destination: "https://reidasvendas.com.br", permanent: false },
    { source: "/industria", destination: "/atuacao", permanent: true },
  ],
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    },
    {
      source: "/images/(.*)",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ],
    },
    {
      // Assets estáticos na raiz de /public (logo, favicon, manifest, ícones PWA)
      // — antes servidos com max-age=0 e revalidados a cada visita.
      source: "/(logo.png|favicon.svg|manifest.json|apple-touch-icon.png|icon-192.png|icon-512.png|icon-192-maskable.png|icon-512-maskable.png)",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ],
    },
    {
      source: "/fonts/(.*)",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ],
    },
    {
      source: "/_next/static/(.*)",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ],
    },
  ],
};

export default nextConfig;
