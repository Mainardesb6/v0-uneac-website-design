"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CourseCard } from "@/components/course-card"
import type { Course } from "@/lib/courses-data"
import { cn } from "@/lib/utils"

export interface Prateleira {
  nome: string
  href: string
  cursos: Course[]
}

/** Vitrine da home, com uma aba por tema. */
export function Vitrine({ prateleiras }: { prateleiras: Prateleira[] }) {
  const [ativa, setAtiva] = useState(0)
  const atual = prateleiras[ativa]

  return (
    <div>
      <div className="-mx-4 overflow-x-auto px-4">
        <div className="flex min-w-max gap-7 border-b" role="group" aria-label="Escolha um tema">
          {prateleiras.map((p, i) => (
            <button
              key={p.nome}
              type="button"
              aria-pressed={i === ativa}
              onClick={() => setAtiva(i)}
              className={cn(
                "-mb-px whitespace-nowrap border-b-[3px] py-3.5 text-lg font-semibold transition-colors",
                i === ativa
                  ? "border-marca text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {p.nome}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {atual.cursos.map((c) => (
          <CourseCard key={c.id} course={c} index={9} />
        ))}
      </div>

      <Button asChild size="lg" className="mt-9">
        <Link href={atual.href}>Ver mais cursos de {atual.nome}</Link>
      </Button>
    </div>
  )
}
