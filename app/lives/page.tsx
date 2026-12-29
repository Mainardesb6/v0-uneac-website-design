import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LivesList } from "@/components/lives-list"
import { PageHeader } from "@/components/page-header"
import { metadados } from "@/lib/seo"

export const metadata: Metadata = metadados({
  titulo: "Aulas gratuitas sobre educação inclusiva",
  descricao:
    "Assista de graça às lives da UNEAC sobre autismo, ABA, alfabetização, neurociência e acessibilidade curricular.",
  caminho: "/lives",
})


export default function LivesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <PageHeader titulo="Aulas gratuitas">
          <p>
            Congressos, workshops e lives da UNEAC sobre educação inclusiva, autismo, alfabetização e neurociência. É só
            escolher e assistir.
          </p>
        </PageHeader>

        <LivesList />
      </main>
      <Footer />
    </>
  )
}
