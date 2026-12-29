import Link from "next/link"
import { Simbolo } from "@/components/marca/simbolo"

export interface Passo {
  nome: string
  caminho: string
}

export function Trilha({ passos }: { passos: Passo[] }) {
  return (
    <nav aria-label="Você está em" className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {passos.map((passo, i) => (
          <li key={passo.caminho} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === passos.length - 1 ? (
              <span aria-current="page">{passo.nome}</span>
            ) : (
              <Link href={passo.caminho} className="underline-offset-4 hover:underline">
                {passo.nome}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Topo das páginas internas. A cor muda por área; o padrão é o azul-noite. */
export function PageHeader({
  titulo,
  children,
  passos,
  cor = "var(--noite)",
  texto = "#ffffff",
}: {
  titulo: string
  children?: React.ReactNode
  passos?: Passo[]
  cor?: string
  texto?: string
}) {
  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: cor, color: texto }}>
      <Simbolo className="absolute -right-10 -top-28 h-[34rem] w-auto opacity-[0.14] max-sm:-right-40" />
      <div className="container relative mx-auto px-4 pb-12 pt-7 md:pb-16">
        {passos && <Trilha passos={passos} />}
        <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-[1.05] md:text-5xl">{titulo}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg leading-relaxed">{children}</div>}
      </div>
    </div>
  )
}
