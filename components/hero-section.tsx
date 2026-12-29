import Image from "next/image"
import Link from "next/link"
import { Search } from "lucide-react"
import { Simbolo } from "@/components/marca/simbolo"
import { FACULDADE } from "@/lib/site"

const BUSCAS = ["Autismo", "TDAH", "Alfabetização", "AEE", "Neurociência"]

/** O anel do logo vira a moldura do retrato da diretora. */
export function HeroSection({ totalCursos }: { totalCursos: number }) {
  return (
    <section className="bg-gradient-to-b from-[#d4f0fc] to-background px-3 pt-4 sm:px-4 sm:pt-6">
      <div className="container relative mx-auto overflow-hidden rounded-2xl bg-noite text-white">
        <div className="grid items-center lg:grid-cols-[1.2fr_1fr]">
          <div className="relative z-10 px-6 pt-10 sm:px-12 sm:pt-14 lg:py-20 lg:pr-0">
            <h1 className="text-[2.375rem] font-extrabold leading-[1.04] sm:text-5xl xl:text-6xl">
              Cursos online com certificado para quem ensina e cuida
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
              {totalCursos} cursos de extensão para professores e profissionais da saúde, com certificado da {FACULDADE}
              , credenciada pelo MEC.
            </p>

            <form action="/cursos" role="search" className="mt-8 flex max-w-xl gap-2 rounded-xl bg-white p-2">
              <label className="flex min-w-0 flex-1 items-center gap-3 pl-3 text-noite">
                <Search className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="sr-only">Buscar cursos</span>
                <input
                  type="search"
                  name="q"
                  placeholder="O que você quer estudar?"
                  className="h-12 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted-foreground"
                />
              </label>
              <button
                type="submit"
                className="h-12 shrink-0 rounded-lg bg-sol px-5 font-bold text-noite transition-colors hover:bg-[#ffd45c] sm:px-7"
              >
                Buscar
              </button>
            </form>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {BUSCAS.map((termo) => (
                <li key={termo}>
                  <Link
                    href={`/cursos?q=${encodeURIComponent(termo)}`}
                    className="font-medium underline decoration-marca decoration-2 underline-offset-[6px] hover:text-sol"
                  >
                    {termo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto mt-4 aspect-[432/614] w-[min(76vw,21rem)] lg:mt-0 lg:w-[23rem] xl:w-[26rem]">
            {/* Mesmas medidas do anel do símbolo: centro em 215/306, raio interno 134. */}
            <div className="absolute left-[17%] top-[26.5%] aspect-square w-[65.5%] overflow-hidden rounded-full bg-[#e6e6e6]">
              <Image
                src="/images/maria-rita-martins.png"
                alt="Maria Rita Martins, diretora da UNEAC, de jaleco"
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 280px"
                className="object-cover"
              />
            </div>
            <Simbolo className="absolute inset-0 h-full w-full text-marca" />
          </div>
        </div>
      </div>
    </section>
  )
}
