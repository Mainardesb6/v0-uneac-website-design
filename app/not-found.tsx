import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"

export default function NaoEncontrada() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto flex-1 px-4 py-24">
        <h1 className="text-4xl font-extrabold">Não encontramos esta página</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          O endereço pode ter mudado. Use a busca no topo ou veja todos os cursos.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/cursos">Ver todos os cursos</Link>
        </Button>
      </main>
      <Footer />
    </div>
  )
}
