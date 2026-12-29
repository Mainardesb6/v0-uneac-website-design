import type React from "react"
import type { Metadata } from "next"
import { Libre_Franklin } from "next/font/google"
import { AnalyticsConsentida } from "@/components/analytics-consentida"
import { CartProvider } from "@/lib/cart-context"
import { AuthProvider } from "@/lib/auth-context"
import { OrdersProvider } from "@/lib/orders-context"
import { Toaster } from "@/components/toaster"
import { CookieBanner } from "@/components/cookie-banner"
import { JsonLd } from "@/components/json-ld"
import { ldOrganizacao } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"
import "./globals.css"

// Da mesma família de letra do logo da UNEAC.
const franklin = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-franklin",
  display: "swap",
})

const TITULO_PADRAO = "Cursos de Extensão Online com Certificado | UNEAC"
const DESCRICAO_PADRAO =
  "Cursos de extensão online de 40 a 100 horas para professores e profissionais da saúde. " +
  "Certificado emitido por instituição de ensino superior credenciada pelo MEC. A partir de R$ 95."

export const metadata: Metadata = {
  // Base obrigatória para o Next montar URLs absolutas nas tags Open Graph.
  // Sem ela, as imagens saem com caminho relativo e o WhatsApp não carrega.
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITULO_PADRAO,
    // Páginas que definirem seu próprio título entram aqui: "Fulano | UNEAC".
    template: "%s | UNEAC",
  },
  description: DESCRICAO_PADRAO,
  applicationName: "UNEAC",
  // O canonical fica em cada página (ver lib/seo.ts). Aqui, todas herdariam
  // o da home e o Google as trataria como cópias dela.
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "UNEAC",
    title: TITULO_PADRAO,
    description: DESCRICAO_PADRAO,
    images: [
      {
        url: "/og-uneac.jpg",
        width: 1200,
        height: 630,
        alt: "UNEAC — cursos de extensão online com certificado",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO_PADRAO,
    description: DESCRICAO_PADRAO,
    images: ["/og-uneac.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${franklin.variable}`}>
        <JsonLd dados={ldOrganizacao} />
        <AuthProvider>
          <OrdersProvider>
            <CartProvider>
              {/* Sem <Suspense> aqui: com ele o Next envia a página como 200 antes de
                  saber se é redirecionamento, e o Google não vê o 308. */}
              {children}
              <Toaster />
              <CookieBanner />
            </CartProvider>
          </OrdersProvider>
        </AuthProvider>
        <AnalyticsConsentida />
      </body>
    </html>
  )
}
