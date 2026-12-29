import Image from "next/image"
import { Simbolo } from "@/components/marca/simbolo"
import type { Course } from "@/lib/courses-data"
import { areaDoCurso } from "@/lib/areas"
import { nomeCurto, temFoto } from "@/lib/course-links"
import { cn } from "@/lib/utils"

/**
 * Imagem do curso: a foto, quando ela é boa, ou uma capa na cor da área com o
 * nome do curso e o anel da UNEAC. O pai define a proporção.
 */
export function CourseImage({
  course,
  sizes,
  priority = false,
  grande = false,
}: {
  course: Course
  sizes: string
  priority?: boolean
  grande?: boolean
}) {
  if (temFoto(course)) {
    return <Image src={course.image} alt="" fill sizes={sizes} priority={priority} className="object-cover" />
  }

  const area = areaDoCurso(course)
  // Três recortes do anel, para capas vizinhas da mesma área não ficarem iguais.
  const recorte = [
    "-right-[12%] -bottom-[45%] w-[62%]",
    "-right-[22%] -top-[50%] w-[70%] rotate-90",
    "-right-[6%] -bottom-[70%] w-[75%] -rotate-45",
  ][course.id % 3]

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden"
      style={{ backgroundColor: area.cor, color: area.texto }}
    >
      <Simbolo className={cn("absolute h-auto opacity-[0.16]", recorte)} />
      <p
        className={cn(
          "absolute bottom-0 left-0 max-w-[88%] font-extrabold leading-[1.05] tracking-tight text-balance",
          grande ? "p-7 text-3xl sm:text-4xl" : "p-4 text-xl",
        )}
      >
        {nomeCurto(course)}
      </p>
    </div>
  )
}
