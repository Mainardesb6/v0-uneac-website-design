import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { CourseCatalog } from "@/components/course-catalog"
import { courses } from "@/lib/courses-data"

export const metadata: Metadata = {
  title: `${courses.length} Cursos de Extensão Online | Educação, Saúde e Letras`,
  description:
    `Catálogo com ${courses.length} cursos de extensão online de 40 a 100 horas. ` +
    "Busque por tema ou filtre por área. Certificado emitido por instituição credenciada pelo MEC.",
  alternates: { canonical: "/cursos" },
}

export default function CursosPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-4">Todos os Cursos</h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              {courses.length} cursos de extensão para você escolher. Busque por tema ou filtre pela sua área.
            </p>
          </div>
        </div>
        <CourseCatalog />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
