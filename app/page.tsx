import type { Metadata } from "next"
import { CertificadoModelo } from "@/components/certificado-modelo"
import { CourseCategories } from "@/components/course-categories"
import { Duvidas } from "@/components/duvidas"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { LocationVideo } from "@/components/location-video"
import { Newsletter } from "@/components/newsletter"
import { Testimonials } from "@/components/testimonials"
import { Vitrine, type Prateleira } from "@/components/vitrine"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { courses } from "@/lib/courses-data"
import { FACULDADE } from "@/lib/site"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const porIds = (...ids: number[]) => ids.flatMap((id) => courses.filter((c) => c.id === id))

// Troque os números para mudar os cursos em destaque na home.
const PRATELEIRAS: Prateleira[] = [
  { nome: "Educação Especial", href: "/categoria/educacao-especial", cursos: porIds(62, 56, 74, 64) },
  { nome: "Alfabetização", href: "/cursos?q=alfabetiza%C3%A7%C3%A3o", cursos: porIds(92, 86, 71, 89) },
  { nome: "Neurociência", href: "/cursos?q=neuroci%C3%AAncia", cursos: porIds(90, 76, 26, 57) },
  { nome: "Gestão escolar", href: "/cursos?q=gest%C3%A3o", cursos: porIds(72, 87, 61, 59) },
  { nome: "Saúde", href: "/categoria/saude", cursos: porIds(20, 19, 60, 15) },
]

const PASSOS = [
  { titulo: "Escolha o curso e as horas", texto: "40, 80 ou 100 horas, conforme o que a sua instituição pede." },
  {
    titulo: "Fale com a gente no WhatsApp",
    texto: "A conversa já abre com o curso escolhido. Você combina o pagamento e recebe o conteúdo.",
  },
  { titulo: "Estude e receba o certificado", texto: `Digital, emitido pela ${FACULDADE}.` },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection totalCursos={courses.length} />
        <CourseCategories />

        <section className="pb-16 md:pb-20">
          <div className="container mx-auto px-4">
            <h2 className="mb-5 text-3xl font-extrabold md:text-4xl">Cursos para começar</h2>
            <Vitrine prateleiras={PRATELEIRAS} />
          </div>
        </section>

        <section className="bg-nevoa py-16 md:py-24">
          <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-3xl font-extrabold md:text-4xl">Da matrícula ao certificado</h2>
              <ol className="mt-8 space-y-7">
                {PASSOS.map((passo, i) => (
                  <li key={passo.titulo} className="flex gap-5">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-marca text-xl font-extrabold text-noite">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold">{passo.titulo}</h3>
                      <p className="mt-1 max-w-md leading-relaxed text-muted-foreground">{passo.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <CertificadoModelo curso="Planejamento Educacional Individualizado (PEI)" horas={100} />
          </div>
        </section>

        <Testimonials />

        <section className="pb-16 md:pb-24">
          <div className="container mx-auto grid gap-x-16 gap-y-8 px-4 lg:grid-cols-[1fr_2fr]">
            <h2 className="text-3xl font-extrabold md:text-4xl">Dúvidas frequentes</h2>
            <Duvidas />
          </div>
        </section>

        <section className="border-b border-white/15 bg-noite text-white">
          <div className="container mx-auto grid gap-14 px-4 py-16 md:grid-cols-2 lg:gap-24">
            <LocationVideo />
            <Newsletter />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
