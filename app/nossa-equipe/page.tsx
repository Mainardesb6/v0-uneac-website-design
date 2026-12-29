import type { Metadata } from "next"
import { Header } from "@/components/header"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import Image from "next/image"
import Link from "next/link"
import { nomeCurto, urlDoCurso } from "@/lib/course-links"
import { courses, type Course } from "@/lib/courses-data"
import { metadados } from "@/lib/seo"

export const metadata: Metadata = metadados({
  titulo: "Nossa equipe",
  descricao:
    "Conheça Maria Rita Martins, diretora da UNEAC, e os mestres, doutores e especialistas que dão os cursos.",
  caminho: "/nossa-equipe",
})

/** "Profa. Me. Fulana - Especialista em X" => "Fulana", para reconhecer a mesma pessoa em cursos diferentes. */
const semTitulo = (nome: string) =>
  nome
    .split(/ - |, /)[0]
    .replace(/^(?:(?:professora?|prof[ªº°a]*|dr[ªa]?|me|esp|dda|ddo)[.:°]*\s+)+/i, "")
    .trim()

/** Docentes tirados do próprio catálogo, com os cursos de cada um. */
const DOCENTES = (() => {
  const mapa = new Map<string, { nome: string; cursos: Course[] }>()
  for (const curso of courses) {
    for (const pessoa of (curso.instructor ?? "").split(/ e (?=Prof)/)) {
      const nome = semTitulo(pessoa)
      if (!nome) continue
      const docente = mapa.get(nome) ?? { nome, cursos: [] }
      docente.cursos.push(curso)
      mapa.set(nome, docente)
    }
  }
  return [...mapa.values()].sort((a, b) => b.cursos.length - a.cursos.length || a.nome.localeCompare(b.nome, "pt-BR"))
})()

export default function NossaEquipePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHeader titulo="Nossa equipe">
          <p>Mestres, doutores e especialistas que estão em sala de aula e em atendimento.</p>
        </PageHeader>

        <section className="container mx-auto grid gap-10 px-4 py-16 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-16">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
              <Image
                src="/images/maria-rita-martins.png"
                alt="Maria Rita Martins, diretora da UNEAC, de jaleco"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 384px"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold">Maria Rita Martins</h2>
            <p className="mt-1 text-lg text-primary">Diretora, fisioterapeuta e pedagoga</p>
            <div className="mt-6 max-w-[68ch] space-y-4 text-[1.0625rem] leading-relaxed">
                <p>Sou fisioterapeuta e pedagoga, especialista em Docência do Ensino Superior, com mais de seis anos de experiência como professora universitária. Nesse mesmo período, atuo também como diretora da UNEAC Cursos, onde coordeno e organizo cursos de capacitação voltados para profissionais e estudantes da saúde e da educação.</p>
                <p>Minha trajetória combina a prática clínica com a paixão pelo ensino, o que me levou a aprofundar conhecimentos em diferentes áreas da fisioterapia — e também em projetos de caráter educacional e psicopedagógico, abrangendo temas como TDAH, ABA, DUA na educação infantil e avaliação psicoeducacional.</p>
                <p>Acredito na educação como ferramenta de transformação e busco unir ciência, prática e didática para formar alunos e colegas de profissão preparados para os desafios do mercado e comprometidos com a construção de uma sociedade mais justa e humana. Tenho orgulho de atuar de maneira interdisciplinar, transitando entre saúde e educação, e de investir constantemente em inovação, qualidade e impacto social nos projetos que desenvolvo.</p>
                <p>E acima de tudo, sou mãe da Malu em tempo integral, aprendendo diariamente com a maternidade sobre resiliência, empatia e amor incondicional — valores que também levo para minha vida profissional e acadêmica.</p>
                <p>Quem sou eu? Uma mulher que acredita no poder do conhecimento, na força da dedicação e na importância de cuidar das pessoas em todas as dimensões: corpo, mente e coração.</p>
            </div>
          </div>
        </section>

        <section className="bg-nevoa py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-extrabold">Quem dá os cursos</h2>
            <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
              {DOCENTES.map(({ nome, cursos }) => (
                <li key={nome} className="border-b border-noite/15 py-5">
                  <h3 className="text-lg font-bold">{nome}</h3>
                  <ul className="mt-1.5 space-y-1">
                    {cursos.map((c) => (
                      <li key={c.id}>
                        <Link href={urlDoCurso(c)} className="text-primary underline-offset-4 hover:underline">
                          {nomeCurto(c)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
