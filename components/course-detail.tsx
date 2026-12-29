"use client"

import { useState } from "react"
import { Award, Check, Clock, GraduationCap, Monitor, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CertificadoModelo } from "@/components/certificado-modelo"
import { CourseImage } from "@/components/course-image"
import { Duvidas } from "@/components/duvidas"
import { WhatsAppIcon } from "@/components/marca/whatsapp-icon"
import { Trilha } from "@/components/page-header"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { areaDoCurso } from "@/lib/areas"
import { cargasHorarias, nomeCurto, urlDoCurso } from "@/lib/course-links"
import type { Course } from "@/lib/courses-data"
import { formatBRL } from "@/lib/format"
import { FACULDADE, linkWhatsApp } from "@/lib/site"

type OpcaoHoras = NonNullable<Course["hourOptions"]>[number]

const OPCOES_PADRAO: OpcaoHoras[] = [
  { hours: 40, price: 95 },
  { hours: 80, price: 155 },
  { hours: 100, price: 185 },
]

const SECOES = [
  { id: "sobre", nome: "Sobre o curso" },
  { id: "conteudo", nome: "O que você vai estudar" },
  { id: "certificado", nome: "Certificado" },
  { id: "duvidas", nome: "Dúvidas" },
]

const USOS_DO_CERTIFICADO = [
  "Progressão de carreira",
  "Horas complementares",
  "Adicional de qualificação",
  "Licença capacitação",
  "Valorização do currículo",
]

export function CourseDetail({ course }: { course: Course }) {
  const opcoes = course.hourOptions?.length ? course.hourOptions : OPCOES_PADRAO
  const [escolha, setEscolha] = useState(opcoes[0])
  const { dispatch } = useCart()
  const { toast } = useToast()

  const area = areaDoCurso(course)
  const whatsapp = linkWhatsApp(
    `Olá! Quero me matricular no curso "${course.title}", com certificado de ${escolha.hours} horas (${formatBRL(escolha.price)}). Vi no site da UNEAC.`,
  )

  const adicionarAoCarrinho = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: `${course.id}-${escolha.hours}`,
        courseId: course.id.toString(),
        title: course.title,
        hours: escolha.hours,
        price: escolha.price,
        category: course.category,
      },
    })
    toast({
      title: "Curso adicionado ao carrinho",
      description: `${course.title} (${escolha.hours} horas).`,
    })
  }

  const fatos = [
    { Icone: Clock, nome: "Carga horária", valor: cargasHorarias(course) },
    { Icone: Monitor, nome: "Modalidade", valor: "Online, no seu ritmo" },
    ...(course.instructor ? [{ Icone: GraduationCap, nome: "Quem ensina", valor: course.instructor }] : []),
    { Icone: Award, nome: "Certificado", valor: FACULDADE },
  ]

  return (
    <div className="relative">
      {/* Faixa na cor da área, atrás do título e da imagem. */}
      <div
        className="absolute inset-x-0 top-0 h-[26rem] lg:h-[30rem]"
        style={{ background: `linear-gradient(to bottom, color-mix(in srgb, ${area.cor} 26%, white), white)` }}
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4 pb-16 pt-7 lg:pb-24">
        <Trilha
          passos={[
            { nome: "Cursos", caminho: "/cursos" },
            { nome: course.category, caminho: area.slug ? `/categoria/${area.slug}` : "/cursos" },
            { nome: nomeCurto(course), caminho: urlDoCurso(course) },
          ]}
        />

        <div className="mt-8 grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_25rem]">
          <header className="lg:col-start-1 lg:row-start-1">
            <p className="text-lg font-semibold text-primary">Curso online com certificado</p>
            <h1 className="mt-2 text-[2.125rem] font-extrabold leading-[1.08] sm:text-5xl">{course.title}</h1>

            <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {fatos.map(({ Icone, nome, valor }) => (
                <div key={nome} className="flex gap-3.5">
                  <span
                    className="flex size-11 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: area.cor, color: area.texto }}
                    aria-hidden="true"
                  >
                    <Icone className="size-5" />
                  </span>
                  <div>
                    <dt className="text-sm text-muted-foreground">{nome}</dt>
                    <dd className="font-semibold leading-snug">{valor}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </header>

          {/* Cartão de matrícula: acompanha a rolagem no computador. */}
          <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1" aria-label="Matrícula">
            <div
              id="matricula"
              className="overflow-hidden rounded-xl bg-card shadow-[0_24px_60px_-24px_rgb(11_42_60/0.45)] ring-1 ring-noite/10 lg:sticky lg:top-24"
            >
              <div className="relative aspect-[16/9] bg-muted">
                <CourseImage course={course} sizes="(max-width: 1024px) 100vw, 400px" priority />
              </div>

              <div className="p-6">
                <p className="flex items-baseline gap-2">
                  <strong className="text-4xl font-extrabold tabular-nums tracking-tight">
                    {formatBRL(escolha.price)}
                  </strong>
                </p>
                {escolha.installments && (
                  <p className="mt-1 text-muted-foreground">ou {escolha.installments}</p>
                )}

                {opcoes.length > 1 ? (
                  <fieldset className="mt-5">
                    <legend className="font-semibold">Horas no certificado</legend>
                    <div className="mt-2.5 grid grid-cols-3 gap-2">
                      {opcoes.map((opcao) => (
                        <label
                          key={opcao.hours}
                          className="cursor-pointer rounded-lg border-2 border-border px-2 py-2.5 text-center transition-colors hover:border-marca has-[:checked]:border-primary has-[:checked]:bg-nevoa has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring"
                        >
                          <input
                            type="radio"
                            name="horas"
                            value={opcao.hours}
                            checked={escolha.hours === opcao.hours}
                            onChange={() => setEscolha(opcao)}
                            className="sr-only"
                          />
                          <span className="block text-lg font-extrabold tabular-nums">{opcao.hours} h</span>
                          <span className="block text-sm tabular-nums text-muted-foreground">
                            {formatBRL(opcao.price).replace(",00", "")}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ) : (
                  <p className="mt-4 font-semibold">Certificado de {escolha.hours} horas</p>
                )}

                <Button
                  asChild
                  className="mt-5 h-14 w-full bg-whatsapp text-base text-white hover:bg-[#075e35] sm:text-lg"
                >
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="size-6" />
                    Matricular pelo WhatsApp
                  </a>
                </Button>
                <Button variant="ghost" onClick={adicionarAoCarrinho} className="mt-2 h-11 w-full text-primary">
                  <ShoppingCart />
                  Adicionar ao carrinho
                </Button>

                <p className="mt-4 border-t pt-4 text-sm leading-relaxed text-muted-foreground">
                  Você combina o pagamento com a nossa equipe no WhatsApp e recebe o conteúdo do curso por lá.
                </p>
              </div>
            </div>
          </aside>

          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <nav
              aria-label="Nesta página"
              className="sticky top-[4.5rem] z-20 -mx-4 overflow-x-auto border-b bg-background px-4 lg:mx-0 lg:px-0"
            >
              <ul className="flex gap-6">
                {SECOES.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block whitespace-nowrap border-b-[3px] border-transparent py-4 font-semibold hover:border-marca hover:text-primary"
                    >
                      {s.nome}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <section id="sobre" className="scroll-mt-36 pt-10">
              <h2 className="text-3xl font-extrabold">Sobre o curso</h2>
              <div className="mt-5 max-w-[68ch] space-y-4 text-[1.0625rem] leading-relaxed">
                {course.description.split("\n\n").map((paragrafo, i) => (
                  <p key={i}>{paragrafo.trim()}</p>
                ))}
              </div>

              <h3 className="mt-8 text-xl font-bold">Para quem é</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {course.targetAudience.map((publico) => (
                  <li key={publico} className="rounded-lg bg-nevoa px-3.5 py-2 font-medium">
                    {publico}
                  </li>
                ))}
              </ul>
            </section>

            <section id="conteudo" className="scroll-mt-36 pt-14">
              <h2 className="text-3xl font-extrabold">O que você vai estudar</h2>
              {course.curriculum.map((modulo) => (
                <div key={modulo.module} className="mt-5">
                  {course.curriculum.length > 1 && <h3 className="text-xl font-bold">{modulo.module}</h3>}
                  <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
                    {modulo.topics.map((topico) => (
                      <li key={topico} className="flex gap-3 border-b py-3.5 leading-snug">
                        <Check className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={3} aria-hidden="true" />
                        {topico}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section id="certificado" className="scroll-mt-36 pt-14">
              <h2 className="text-3xl font-extrabold">Seu certificado</h2>
              <p className="mt-4 max-w-[65ch] text-[1.0625rem] leading-relaxed">
                Emitido pela {FACULDADE}, instituição de ensino superior credenciada pelo MEC. É digital e vale em todo
                o Brasil.
              </p>
              <div className="mt-7 rounded-xl bg-nevoa p-5 sm:p-9">
                <CertificadoModelo curso={course.title} horas={escolha.hours} />
              </div>
              <h3 className="mt-8 text-xl font-bold">Onde usar</h3>
              <ul className="mt-3 grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
                {USOS_DO_CERTIFICADO.map((uso) => (
                  <li key={uso} className="flex gap-3">
                    <Check className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={3} aria-hidden="true" />
                    {uso}
                  </li>
                ))}
              </ul>
            </section>

            <section id="duvidas" className="scroll-mt-36 pt-14">
              <h2 className="mb-5 text-3xl font-extrabold">Dúvidas frequentes</h2>
              <Duvidas />
            </section>
          </div>
        </div>
      </div>

      {/* No celular, preço e matrícula ficam sempre à mão. */}
      <div className="sticky bottom-0 z-30 flex items-center justify-between gap-4 border-t bg-background px-4 py-3 lg:hidden">
        <a href="#matricula" className="leading-tight">
          <strong className="block text-xl font-extrabold tabular-nums">{formatBRL(escolha.price)}</strong>
          <span className="text-sm text-primary underline underline-offset-2">{escolha.hours} horas</span>
        </a>
        <Button asChild className="h-12 bg-whatsapp px-5 text-base text-white hover:bg-[#075e35]">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-5" />
            Matricular
          </a>
        </Button>
      </div>
    </div>
  )
}
