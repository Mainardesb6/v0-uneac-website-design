import type { Metadata } from "next"
import { Header } from "@/components/header"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { Button } from "@/components/ui/button"
import { WhatsAppIcon } from "@/components/marca/whatsapp-icon"
import Link from "next/link"
import { CONTATO, linkWhatsApp } from "@/lib/site"
import { metadados } from "@/lib/seo"

export const metadata: Metadata = metadados({
  titulo: "Quem somos",
  descricao:
    "A UNEAC nasceu em 2015 em Jacarezinho, no Paraná, e já atendeu mais de 10 mil alunos com cursos de extensão presenciais e online.",
  caminho: "/quem-somos",
})

export default function QuemSomosPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHeader titulo="Quem somos">
          <p>Desde 2015 formando professores e profissionais da saúde, de Jacarezinho para todo o Brasil.</p>
        </PageHeader>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
              <div className="max-w-[68ch] space-y-4 text-[1.0625rem]">
                <h2 className="text-2xl font-extrabold">Nossa história</h2>
                <p className="leading-relaxed">
                  A União Educacional e Administrativa de Cursos (UNEAC) iniciou suas atividades em 2015, na cidade de
                  Jacarezinho, Paraná, com a oferta de cursos presenciais de pós-graduação e extensão. Devido à
                  crescente demanda, a empresa expandiu rapidamente sua atuação para outras cidades da região norte do
                  estado, como Cornélio Procópio, Carlópolis, Congonhinhas e Ibaiti, mantendo sua sede administrativa em
                  Jacarezinho.
                </p>
                <p className="leading-relaxed">
                  A partir de 2022, diante das transformações impostas pela pandemia, a UNEAC passou por um processo de
                  reestruturação e inovação, incorporando a modalidade de ensino online. Nesse contexto, passou a
                  ofertar cursos ao vivo e gravados, ampliando significativamente seu alcance. Essa mudança consolidou a
                  proposta de uma educação transformadora e acessível, permitindo que a instituição alcançasse
                  estudantes de diferentes regiões do Brasil, totalizando, ao longo dos anos, mais de dez mil alunos
                  atendidos.
                </p>

                <h2 className="pt-8 text-2xl font-extrabold">Missão, visão e valores</h2>
                <p className="leading-relaxed">
                  A UNEAC tem como missão promover educação continuada de excelência, pautada na qualidade pedagógica,
                  no compromisso social e na valorização do desenvolvimento humano. Sua visão consiste em consolidar-se
                  como referência no cenário educacional brasileiro, por meio da inovação e da democratização do acesso
                  ao conhecimento. Entre seus valores destacam-se a ética, a responsabilidade social, a valorização da
                  diversidade, a acessibilidade e a busca pela constante atualização científica e tecnológica.
                </p>

                <h2 className="pt-8 text-2xl font-extrabold">Quem ensina</h2>
                <p className="leading-relaxed">
                  A empresa possui um corpo docente altamente qualificado, formado por mestres, doutores e profissionais
                  reconhecidos em suas áreas de atuação, assegurando aos alunos uma formação de elevado padrão acadêmico
                  e alinhada às demandas do mercado. Além disso, a UNEAC não se restringe apenas a cursos pagos, mas
                  também promove iniciativas sociais por meio da oferta de cursos gratuitos, reafirmando seu compromisso
                  com a democratização do saber.
                </p>

                <h2 className="pt-8 text-2xl font-extrabold">Inovação e tecnologia</h2>
                <p className="leading-relaxed">
                  No campo da inovação tecnológica, a instituição destaca-se pela utilização de recursos digitais
                  interativos e metodologias diferenciadas de ensino, que aproximam a experiência do aluno à prática
                  profissional. Sua atuação nas plataformas digitais, como Instagram e grupos de WhatsApp, fortaleceu a
                  divulgação e comercialização dos cursos. A empresa investe continuamente em novas estratégias de
                  divulgação, com destaque para o fortalecimento de seu site institucional, que se consolidou como
                  ferramenta estável e eficaz para promoção de cursos e interação com os estudantes.
                </p>

                <h2 className="pt-8 text-2xl font-extrabold">Nossa relevância</h2>
                <p className="leading-relaxed">
                  A relevância da UNEAC é, portanto, resultado de sua trajetória de crescimento contínuo, da qualidade
                  de seu corpo docente, do compromisso com a transformação social e do investimento constante em
                  inovação. Dessa forma, a instituição consolidou-se como um agente educacional de destaque, impactando
                  positivamente a vida de milhares de alunos em todo o território nacional.
                </p>
              </div>

              <aside className="h-fit rounded-xl bg-nevoa p-7 lg:sticky lg:top-28">
                <h2 className="text-xl font-extrabold">Venha nos conhecer</h2>
                <address className="mt-4 space-y-3 not-italic leading-relaxed">
                  <p>
                    {CONTATO.rua}
                    <br />
                    {CONTATO.bairro}, {CONTATO.cidade}, {CONTATO.uf}
                  </p>
                  <p>WhatsApp {CONTATO.whatsapp}</p>
                </address>
                <Button asChild size="lg" className="mt-6 w-full bg-whatsapp text-white hover:bg-[#075e35]">
                  <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon />
                    Falar no WhatsApp
                  </a>
                </Button>
                <Link
                  href="/nossa-equipe"
                  className="mt-5 inline-block font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Conheça a nossa equipe
                </Link>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
