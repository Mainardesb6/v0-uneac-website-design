import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

/**
 * Login, cadastro e checkout não são bloqueados aqui de propósito: eles usam
 * noindex, e o Google só enxerga o noindex se puder abrir a página.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin/", "/auth/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
