import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { AnalyticsConsentida } from "@/components/analytics-consentida"
import { Suspense } from "react"
import { CartProvider } from "@/lib/cart-context"
import { AuthProvider } from "@/lib/auth-context"
import { OrdersProvider } from "@/lib/orders-context"
import { Toaster } from "@/components/toaster"
import { CookieBanner } from "@/components/cookie-banner"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

const SITE_URL = "https://www.cursosuneac.com.br"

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
  // Evita que www e não-www sejam tratados como conteúdo duplicado.
  alternates: {
    canonical: "/",
  },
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
      <body className={`font-sans ${inter.variable} ${jetbrainsMono.variable}`}>
        <AuthProvider>
          <OrdersProvider>
            <CartProvider>
              <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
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
