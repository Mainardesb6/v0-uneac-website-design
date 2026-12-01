import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock } from "lucide-react"
import type { Course } from "@/lib/courses-data"

// Cursos com uma única opção de carga horária têm preço especial e arte
// quadrada; os demais usam a proporção 16:9 padrão do catálogo.
function hasCustomHourOptions(course: Course): boolean {
  return !!(course.hourOptions && course.hourOptions.length === 1)
}

interface CourseCardProps {
  course: Course
  /**
   * Posição do card na listagem. As três primeiras imagens entram com
   * prioridade (estão visíveis de cara); o resto fica no lazy loading
   * padrão do next/image.
   */
  index?: number
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const quadrado = hasCustomHourOptions(course)

  return (
    <Card className="group flex flex-col hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div
        className={`relative overflow-hidden rounded-t-lg ${quadrado ? "aspect-square bg-muted/20" : "aspect-video"}`}
      >
        <Image
          src={course.image || "/placeholder.svg"}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={index < 3}
          className={`group-hover:scale-105 transition-transform duration-300 ${quadrado ? "object-contain" : "object-cover"}`}
        />
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="text-xs">
            {course.category}
          </Badge>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="h-4 w-4 mr-1" />
            {course.duration}
          </div>
        </div>
        <CardTitle className="text-lg font-semibold leading-tight text-balance">{course.title}</CardTitle>
      </CardHeader>

      {/* flex-1 + mt-auto no rodapé mantêm preço e botão alinhados entre
          cards da mesma linha, mesmo com títulos de alturas diferentes. */}
      <CardContent className="flex flex-1 flex-col space-y-4">
        <CardDescription className="text-sm leading-relaxed line-clamp-3">
          {course.description.split("\n")[0]}
        </CardDescription>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="text-lg font-bold text-primary">{course.price}</div>
          <Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href={`/curso/${course.id}`}>Saiba Mais</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
