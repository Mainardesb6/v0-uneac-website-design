import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { PageHeader } from "@/components/page-header"
import { MonthlyCourses } from "@/components/monthly-courses"
import { metadados } from "@/lib/seo"

export const metadata: Metadata = metadados({
  titulo: "Turmas do mês: cursos ao vivo com certificado",
  descricao:
    "Cursos da UNEAC com data marcada e certificado emitido pela Faculdade Dom Bosco de Cornélio Procópio. Veja a programação e garanta sua vaga pelo WhatsApp.",
  caminho: "/cursos-mensais",
})

export default function CursosMensaisPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHeader titulo="Turmas do mês">
          <p>Cursos com data marcada e certificado. As inscrições são feitas pelo WhatsApp.</p>
        </PageHeader>
        <MonthlyCourses />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
