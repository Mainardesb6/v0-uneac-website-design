import { CourseCard } from "@/components/course-card"
import type { Course } from "@/lib/courses-data"

/** Grade simples, sem busca. O catálogo completo usa o CourseCatalog. */
export function CourseGrid({ cursos }: { cursos: Course[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {cursos.map((course, index) => (
        <CourseCard key={course.id} course={course} index={index} />
      ))}
    </div>
  )
}
