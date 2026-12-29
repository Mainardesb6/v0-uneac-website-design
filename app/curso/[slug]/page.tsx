import type { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"
import { CourseDetail } from "@/components/course-detail"
import { CourseGrid } from "@/components/course-grid"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { JsonLd } from "@/components/json-ld"
import { areaDoCurso } from "@/lib/areas"
import { cursoPorSlug, cursosRelacionados, nomeCurto, slugDoCurso, urlDoCurso } from "@/lib/course-links"
import { courses, getCourseById } from "@/lib/courses-data"
import { descricaoDoCurso, ldCurso, ldTrilha, metadados } from "@/lib/seo"

// Fora desta lista a resposta é 404 de verdade, e não uma página 200 vazia.
export const dynamicParams = false

/**
 * Os endereços antigos (/curso/64) continuam valendo: já foram compartilhados
 * e estão no Google. Eles redirecionam para o novo.
 */
export function generateStaticParams() {
  return courses.flatMap((c) => [{ slug: slugDoCurso(c) }, { slug: String(c.id) }])
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const course = cursoPorSlug(params.slug)
  if (!course) return {}
  return metadados({
    titulo: `${nomeCurto(course)}: curso online com certificado`,
    descricao: descricaoDoCurso(course),
    caminho: urlDoCurso(course),
    imagem: `${urlDoCurso(course)}/capa`,
  })
}

export default function CursoPage({ params }: { params: { slug: string } }) {
  if (/^\d+$/.test(params.slug)) {
    const antigo = getCourseById(Number(params.slug))
    if (antigo) permanentRedirect(urlDoCurso(antigo))
  }

  const course = cursoPorSlug(params.slug)
  if (!course) notFound()

  const area = areaDoCurso(course)

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd dados={ldCurso(course)} />
      <JsonLd
        dados={ldTrilha([
          { nome: "Cursos", caminho: "/cursos" },
          { nome: course.category, caminho: `/categoria/${area.slug}` },
          { nome: nomeCurto(course), caminho: urlDoCurso(course) },
        ])}
      />
      <Header />
      <main className="flex-1">
        <CourseDetail course={course} />
        <section className="bg-nevoa py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 text-3xl font-extrabold">Você também pode gostar</h2>
            <CourseGrid cursos={cursosRelacionados(course)} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
