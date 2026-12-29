import Link from "next/link"
import { Clock } from "lucide-react"
import { CourseImage } from "@/components/course-image"
import type { Course } from "@/lib/courses-data"
import { areaDoCurso } from "@/lib/areas"
import { cargasHorarias, menorPreco, urlDoCurso } from "@/lib/course-links"
import { formatBRL } from "@/lib/format"

interface CourseCardProps {
  course: Course
  /** Posição na listagem: as primeiras imagens já estão na tela e têm prioridade. */
  index?: number
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const area = areaDoCurso(course)
  const variasOpcoes = (course.hourOptions?.length ?? 0) > 1

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-[border-color,box-shadow] duration-200 hover:border-marca hover:shadow-[0_14px_34px_-14px_rgb(11_42_60/0.32)] has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <CourseImage
          course={course}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          priority={index < 4}
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <span className="size-2.5 rounded-full" style={{ backgroundColor: area.cor }} aria-hidden="true" />
          {course.category}
        </p>
        <h3 className="mt-2 text-[1.0625rem] font-bold leading-snug">
          {/* O link cobre o cartão inteiro. */}
          <Link href={urlDoCurso(course)} className="outline-none after:absolute after:inset-0">
            {course.title}
          </Link>
        </h3>

        <div className="mt-auto pt-5">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="size-4" aria-hidden="true" />
            {cargasHorarias(course)}
          </p>
          <p className="mt-3 flex items-baseline justify-between gap-2 border-t pt-3">
            <span>
              {variasOpcoes && <span className="text-sm text-muted-foreground">a partir de </span>}
              <strong className="text-lg font-extrabold tabular-nums">{formatBRL(menorPreco(course))}</strong>
            </span>
            <span className="text-sm font-semibold text-primary group-hover:underline" aria-hidden="true">
              Ver curso
            </span>
          </p>
        </div>
      </div>
    </article>
  )
}
