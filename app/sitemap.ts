import type { MetadataRoute } from "next"
import { AREAS_COM_CURSOS } from "@/lib/areas"
import { urlDoCurso } from "@/lib/course-links"
import { courses } from "@/lib/courses-data"
import { SITE_URL } from "@/lib/site"

/** Lista de páginas para o Google. Curso novo em courses-data.ts entra sozinho. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/cursos",
    ...AREAS_COM_CURSOS.map((a) => `/categoria/${a.slug}`),
    ...courses.map(urlDoCurso),
    "/cursos-presenciais",
    "/cursos-mensais",
    "/ebooks",
    "/lives",
    "/quem-somos",
    "/nossa-equipe",
    "/contato",
    "/politica-privacidade",
    "/termos-uso",
  ].map((caminho) => ({ url: `${SITE_URL}${caminho}` }))
}
