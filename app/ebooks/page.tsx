import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { EbookCartProvider } from "@/lib/ebook-cart-context"
import { EbookGrid } from "@/components/ebook-grid"
import { EbookCartSidebar } from "@/components/ebook-cart-sidebar"
import { EbookPricingCards } from "@/components/ebook-pricing-cards"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { metadados } from "@/lib/seo"

export const metadata: Metadata = metadados({
  titulo: "eBooks sobre autismo e neurociência em PDF",
  descricao:
    "eBooks ilustrados em PDF sobre autismo (TEA), neurociência e alfabetização, da Profª Juliana Moraes. A partir de R$ 19,99.",
  caminho: "/ebooks",
})


export default function EbooksPage() {
  return (
    <EbookCartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        
        <PageHeader titulo="eBooks sobre autismo, neurociência e alfabetização">
          <p>Em PDF, ilustrados e comentados pela Profª Juliana Moraes. Quanto mais títulos, menor o preço de cada um.</p>
        </PageHeader>
        <div className="container mx-auto px-4 pt-12">
          <EbookPricingCards />
        </div>

        {/* Main Content */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* eBooks Grid */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-extrabold">Todos os eBooks</h2>
                    <p className="text-muted-foreground">
                      Selecione os eBooks que deseja adquirir
                    </p>
                  </div>
                </div>
                <EbookGrid />
              </div>

              {/* Cart Sidebar */}
              <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
                <EbookCartSidebar />
              </div>
            </div>
          </div>
        </section>

        {/* Author Section */}
        <section className="py-12 bg-nevoa">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-extrabold mb-4">Sobre a autora</h2>
              <p className="text-muted-foreground mb-6">
                Todos os eBooks são desenvolvidos pela{" "}
                <span className="font-semibold text-foreground">Profª Juliana Moraes</span>,
                especialista em Educação Especial e Inclusiva, com foco em Transtorno do 
                Espectro Autista (TEA) e Neurociência aplicada à Educação.
              </p>
              <p className="text-sm text-muted-foreground">
                Os materiais são constantemente atualizados para refletir as mais recentes 
                pesquisas e práticas na área, garantindo conteúdo de qualidade e relevância.
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </EbookCartProvider>
  )
}
