/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // `unoptimized: true` desligava o otimizador do Next: as imagens eram
    // servidas no tamanho original (1024x1024, ~340 KB cada) mesmo quando
    // exibidas em 393x221. Na Vercel a otimização é nativa — com ela ligada,
    // o Next redimensiona, converte para AVIF/WebP e faz cache na borda.
    formats: ["image/avif", "image/webp"],
    // Larguras efetivamente usadas pelos cards e pelo hero do curso.
    imageSizes: [96, 128, 256, 384],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            // Defesa em profundidade contra XSS. 'unsafe-inline' e
            // 'unsafe-eval' em script-src sao exigidos pelo runtime do Next
            // sem nonce; mesmo assim a CSP ja barra script de origem externa
            // nao listada, que e o vetor mais comum.
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.instagram.com https://*.instagram.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: blob: https:",
              "frame-src https://www.youtube-nocookie.com https://www.instagram.com https://*.instagram.com https://accounts.google.com",
              "connect-src 'self' https://vhxaoltfqetnfahqqmdl.supabase.co https://*.supabase.co",
              "form-action 'self'",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "object-src 'none'",
            ].join('; '),
          },
        ],
      },
    ]
  },
}

export default nextConfig
