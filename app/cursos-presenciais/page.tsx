"use client"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { WhatsAppIcon } from "@/components/marca/whatsapp-icon"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { InstagramVideoPlayer } from "@/components/instagram-video-player"
import { CalendarDays, CheckCircle2 } from "lucide-react"

const cursosPresenciais = [
  {
    id: 1,
    title: "Ventosaterapia",
    subtitle: "O poder da Ventosaterapia ao seu alcance!",
    description:
      "Aprenda na prática a técnica que reduz dores, melhora a circulação, alivia tensões e promove bem-estar — agora pode ser a sua nova habilidade profissional.",
    fullDescription:
      "A UNEAC oferece um curso completo de Ventosaterapia, com prática guiada, certificação reconhecida e metodologia pensada para quem quer atuar com segurança e resultados reais.",
    benefits: ["Aulas presenciais", "Certificação reconhecida", "Pagamento facilitado", "Conteúdo prático e acessível"],
    cta: "Inscreva-se agora e comece hoje mesmo sua jornada no universo das terapias integrativas!",
    videos: ["https://www.instagram.com/reel/DOPEkprDsxH/", "https://www.instagram.com/reel/DRPIRQLjkIN/"],
    image: "/images/courses/ventosaterapia.jpg",
    category: "Terapias Integrativas",
  
    
  },
  {
    id: 2,
    title: "Massagem Relaxante",
    subtitle: "Comece 2026 com uma nova habilidade nas mãos!",
    description:
      "Se você quer iniciar o ano abrindo portas, conquistando novas oportunidades e aprendendo algo que realmente transforma vidas, o curso de Massagem Relaxante da UNEAC é o primeiro passo.",
    fullDescription:
      "Janeiro é o momento perfeito para investir em você e começar o ano fazendo aquilo que traz bem-estar — para você e para quem você atender.",
    benefits: ["Aulas presenciais", "Certificação reconhecida", "Pagamento facilitado", "Conteúdo prático e acessível"],
    cta: "Garanta sua vaga agora e comece 2026 com propósito, aprendizado e novas chances profissionais!",
    videos: ["https://www.instagram.com/reel/DRvDyWzDqCd/"],
    image: "/images/courses/massagem-relaxante-profissional.jpg",
    category: "Terapias Integrativas",
  
  },
]

export default function CursosPresenciaisPage() {
  const whatsappNumber = "5543996430458"

  const handleInscricao = (courseName: string) => {
    const message = encodeURIComponent(
      `Olá! Vim do site da UNEAC e gostaria de fazer minha inscrição no curso de ${courseName}. Podem me ajudar?`,
    )
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank")
  }

  const handleConsultarData = (courseName: string) => {
    const message = encodeURIComponent(
      `Olá! Tenho interesse no curso de ${courseName}. Quais são as datas disponíveis para as próximas turmas?`,
    )
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHeader titulo="Cursos presenciais">
          <p>Ventosaterapia e Massagem Relaxante, com prática guiada e certificado. Consulte as próximas turmas.</p>
        </PageHeader>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="space-y-12">
              {cursosPresenciais.map((curso, index) => (
                <div
                  key={curso.id}
                  className="overflow-hidden rounded-xl border bg-card"
                >
                  

                  <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
                    {/* Video Section */}
                    <div
                      className={`bg-nevoa p-6 md:p-8 ${index % 2 === 1 ? "lg:col-start-2" : ""}`}
                    >
                      <div className="space-y-6">
                        {curso.videos.map((videoUrl, idx) => (
                          <div key={idx} className="max-w-lg mx-auto">
                            <InstagramVideoPlayer videoUrl={videoUrl} />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6 md:p-10">
                      <h2 className="mb-2 text-3xl font-extrabold">{curso.title}</h2>
                      <p className="text-primary font-semibold text-lg mb-4">{curso.subtitle}</p>

                      <p className="text-muted-foreground mb-4 leading-relaxed">{curso.description}</p>

                      <p className="text-foreground/80 mb-6 leading-relaxed">{curso.fullDescription}</p>

                      {/* Benefícios */}
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        {curso.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                            <span className="text-sm text-foreground/80">{benefit}</span>
                          </div>
                        ))}
                      </div>


                      <div className="flex flex-col sm:flex-row gap-3">
                        <Button
                          onClick={() => handleInscricao(curso.title)}
                          className="flex-1 bg-whatsapp hover:bg-[#075e35] text-white font-semibold py-6 text-base"
                        >
                          <WhatsAppIcon className="w-5 h-5 mr-2" />
                          Fazer Inscrição
                        </Button>
                        <Button
                          onClick={() => handleConsultarData(curso.title)}
                          variant="outline"
                          className="flex-1 border-primary text-primary font-semibold py-6 text-base"
                        >
                          <CalendarDays className="w-5 h-5 mr-2" />
                          Consultar Datas
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
