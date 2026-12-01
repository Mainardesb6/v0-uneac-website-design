import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { CourseDetail } from "@/components/course-detail"
import { getCourseById } from "@/lib/courses-data"

/**
 * Cada curso ganha título, descrição e imagem próprios no compartilhamento.
 * É o que faz o link colado no WhatsApp mostrar o curso certo, e não o
 * cartão genérico do site inteiro.
 */
export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const course = getCourseById(Number.parseInt(params.id))

  if (!course) {
    return { title: "Curso não encontrado" }
  }

  // Primeiro parágrafo da descrição, cortado no limite que o Google exibe.
  const resumo = course.description.split("\n")[0].trim()
  const descricao = resumo.length > 155 ? `${resumo.slice(0, 152).trimEnd()}...` : resumo

  const titulo = `${course.title} — Curso de Extensão ${course.duration}`
  const url = `/curso/${course.id}`

  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url,
      siteName: "UNEAC",
      title: titulo,
      description: descricao,
      images: [{ url: course.image, alt: course.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descricao,
      images: [course.image],
    },
  }
}

export default function CursoPage({ params }: { params: { id: string } }) {
  const course = getCourseById(Number.parseInt(params.id))

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Curso não encontrado</h1>
            <p className="text-muted-foreground">O curso que você está procurando não existe.</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CourseDetail course={course} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
