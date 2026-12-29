import Link from "next/link"
import { Simbolo } from "@/components/marca/simbolo"
import { AREAS_COM_CURSOS } from "@/lib/areas"
import { cn } from "@/lib/utils"

/** Índice por área. As duas maiores ocupam mais espaço porque são quase todo o catálogo. */
export function CourseCategories() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-extrabold md:text-4xl">Escolha pela sua área</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
          {AREAS_COM_CURSOS.map((area, i) => (
            <li key={area.slug} className={i < 2 ? "col-span-2 lg:col-span-3" : "lg:col-span-1"}>
              <Link
                href={`/categoria/${area.slug}`}
                className={cn(
                  "group relative flex h-full flex-col justify-end overflow-hidden rounded-xl p-5 outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2",
                  i < 2 ? "min-h-48 sm:p-7" : "min-h-36",
                )}
                style={{ backgroundColor: area.cor, color: area.texto }}
              >
                <Simbolo
                  className={cn(
                    "absolute w-auto opacity-[0.16] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-45",
                    i < 2 ? "-right-6 -top-24 h-96" : "-right-10 -top-16 h-52",
                  )}
                />
                <span className={cn("relative font-extrabold leading-tight", i < 2 ? "text-3xl" : "text-lg")}>
                  {area.nome}
                </span>
                <span className="relative mt-1 font-medium">
                  {area.total} {area.total === 1 ? "curso" : "cursos"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
