import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CourseCard } from "@/components/course-card"
import { courses } from "@/lib/courses-data"

interface CourseGridProps {
  category?: string
}

/**
 * Grade simples, sem busca nem filtro. Usada nas páginas de categoria, onde
 * o recorte já vem da própria rota. O catálogo completo (/cursos) usa o
 * CourseCatalog, que acrescenta busca e filtro por área.
 */
export function CourseGrid({ category }: CourseGridProps) {
  const filteredCourses = category ? courses.filter((course) => course.category === category) : courses

  if (filteredCourses.length === 0) {
    return (
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">Nenhum curso disponível nesta categoria no momento.</p>
            <Button asChild className="mt-6">
              <Link href="/cursos">Ver Todos os Cursos</Link>
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
