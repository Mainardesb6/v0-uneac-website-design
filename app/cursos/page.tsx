import type { Metadata } from "next"
import { CourseCatalog } from "@/components/course-catalog"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { JsonLd } from "@/components/json-ld"
import { PageHeader } from "@/components/page-header"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { courses } from "@/lib/courses-data"
import { ldLista, metadados } from "@/lib/seo"

export const metadata: Metadata = metadados({
  titulo: `${courses.length} cursos online com certificado para professores`,
  descricao: `Veja os ${courses.length} cursos de extensão online da UNEAC em Educação, Educação Especial, Saúde, Letras e mais. Certificado de 40 a 100 horas, a partir de R$ 95.`,
  caminho: "/cursos",
})

export default function CursosPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd dados={ldLista(courses)} />
      <Header />
      <main className="flex-1">
        <PageHeader titulo="Cursos online com certificado">
          <p>{courses.length} cursos de extensão para fazer no seu ritmo. Busque por tema ou filtre pela sua área.</p>
        </PageHeader>
        <CourseCatalog />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
