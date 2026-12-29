import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CourseGrid } from "@/components/course-grid"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { JsonLd } from "@/components/json-ld"
import { PageHeader } from "@/components/page-header"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { AREAS_COM_CURSOS, areaPorSlug } from "@/lib/areas"
import { getCoursesByCategory } from "@/lib/courses-data"
import { ldLista, ldTrilha, metadados } from "@/lib/seo"

// Áreas sem curso e endereços inventados respondem 404.
export const dynamicParams = false

export function generateStaticParams() {
  return AREAS_COM_CURSOS.map((a) => ({ slug: a.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const area = areaPorSlug(params.slug)
  if (!area) return {}
  return metadados({
    titulo: `Cursos de ${area.nome} online com certificado`,
    descricao: area.descricao,
    caminho: `/categoria/${area.slug}`,
  })
}

export default function CategoriaPage({ params }: { params: { slug: string } }) {
  const area = areaPorSlug(params.slug)
  if (!area) notFound()

  const cursos = getCoursesByCategory(area.nome)
  const passos = [
    { nome: "Cursos", caminho: "/cursos" },
    { nome: area.nome, caminho: `/categoria/${area.slug}` },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd dados={ldTrilha(passos)} />
      <JsonLd dados={ldLista(cursos)} />
      <Header />
      <main className="flex-1">
        <PageHeader titulo={`Cursos de ${area.nome}`} passos={passos} cor={area.cor} texto={area.texto}>
          <p>{area.resumo}</p>
        </PageHeader>
        <div className="container mx-auto px-4 py-12">
          <CourseGrid cursos={cursos} />
          <h2 className="mt-16 text-2xl font-extrabold">Outras áreas</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {AREAS_COM_CURSOS.filter((a) => a.slug !== area.slug).map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/categoria/${a.slug}`}
                  className="flex items-center gap-2.5 rounded-lg border px-4 py-2.5 font-semibold transition-colors hover:border-marca"
                >
                  <span className="size-3 rounded-full" style={{ backgroundColor: a.cor }} aria-hidden="true" />
                  {a.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
