"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Search, X, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CourseCard } from "@/components/course-card"
import { courses } from "@/lib/courses-data"
import { comSinonimos, contemTodosOsTermos } from "@/lib/text"

const TODAS = "todas"

/**
 * Catálogo com busca por texto e filtro por área.
 *
 * São ~88 cursos numa página só. Sem busca, encontrar "Libras" exigia rolar
 * a lista inteira. A filtragem é feita no cliente: o catálogo é estático e
 * pequeno o bastante para isso ser instantâneo, sem ida ao servidor.
 *
 * O estado vai para a URL (?q= e ?area=) para que o resultado possa ser
 * compartilhado, favoritado e para que o botão voltar funcione.
 *
 * Os filtros da URL são lidos num efeito, depois da montagem, e não com
 * useSearchParams. O motivo é concreto: useSearchParams obriga o Next a
 * abrir mão da renderização estática desta subárvore, e o HTML entregue ao
 * Google passaria a conter só o fallback de carregamento, sem nenhum dos
 * cursos. Lendo depois, a lista completa continua no HTML estático.
 */
export function CourseCatalog() {
  const router = useRouter()

  const [busca, setBusca] = useState("")
  const [area, setArea] = useState(TODAS)
  const [montado, setMontado] = useState(false)

  // Aplica os filtros que vieram na URL (link compartilhado ou favorito).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const q = params.get("q")
    const a = params.get("area")
    if (q) setBusca(q)
    if (a) setArea(a)
    setMontado(true)
  }, [])

  // Áreas derivadas dos próprios dados: nenhuma lista fixa para manter em dia
  // quando um curso novo entrar. Ordenadas por quantidade.
  const areas = useMemo(() => {
    const contagem = new Map<string, number>()
    for (const curso of courses) {
      contagem.set(curso.category, (contagem.get(curso.category) ?? 0) + 1)
    }
    return [...contagem.entries()]
      .map(([nome, total]) => ({ nome, total }))
      .sort((a, b) => b.total - a.total || a.nome.localeCompare(b.nome, "pt-BR"))
  }, [])

  const resultados = useMemo(() => {
    return courses.filter((curso) => {
      if (area !== TODAS && curso.category !== area) return false
      if (!busca.trim()) return true
      // Busca no título, na descrição, na área e no nome do professor — alguém
      // pode procurar pelo autor ou por um tema citado só na ementa.
      const conteudo = [curso.title, curso.description, curso.category, curso.instructor ?? ""].join(" ")
      return contemTodosOsTermos(comSinonimos(conteudo), busca)
    })
  }, [busca, area])

  // Sincroniza a URL sem empilhar uma entrada no histórico a cada tecla.
  useEffect(() => {
    // Antes da montagem não há o que sincronizar — e escrever aqui apagaria
    // os parâmetros que o efeito acima ainda vai ler.
    if (!montado) return
    const timer = setTimeout(() => {
      const params = new URLSearchParams()
      if (busca.trim()) params.set("q", busca.trim())
      if (area !== TODAS) params.set("area", area)
      const query = params.toString()
      router.replace(query ? `/cursos?${query}` : "/cursos", { scroll: false })
    }, 300)
    return () => clearTimeout(timer)
  }, [busca, area, montado, router])

  const filtrando = busca.trim() !== "" || area !== TODAS

  function limparTudo() {
    setBusca("")
    setArea(TODAS)
  }

  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        {/* Busca */}
        <div className="relative max-w-2xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Tema, área ou professor"
            aria-label="Buscar cursos"
            className="h-14 rounded-xl bg-background pl-12 pr-12 text-base md:text-base"
          />
          {busca && (
            <button
              type="button"
              onClick={() => setBusca("")}
              aria-label="Limpar busca"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Filtro por área */}
        <div className="mt-6">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <SlidersHorizontal className="h-4 w-4" />
            Filtrar por área
          </div>
          {/* No mobile vira uma faixa rolável na horizontal, em vez de
              empilhar oito linhas de botões antes dos cursos. */}
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:px-0">
            <FiltroArea
              rotulo="Todas as áreas"
              total={courses.length}
              ativo={area === TODAS}
              onClick={() => setArea(TODAS)}
            />
            {areas.map(({ nome, total }) => (
              <FiltroArea
                key={nome}
                rotulo={nome}
                total={total}
                ativo={area === nome}
                onClick={() => setArea(area === nome ? TODAS : nome)}
              />
            ))}
          </div>
        </div>

        {/* Contador */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {resultados.length === 0 ? (
              "Nenhum curso encontrado"
            ) : (
              <>
                <strong className="text-foreground">{resultados.length}</strong>
                {resultados.length === 1 ? " curso" : " cursos"}
                {filtrando ? " encontrado" : ""}
                {filtrando && resultados.length > 1 ? "s" : ""}
                {busca.trim() && <> para &ldquo;{busca.trim()}&rdquo;</>}
              </>
            )}
          </p>
          {filtrando && (
            <Button variant="ghost" size="sm" onClick={limparTudo} className="text-sm">
              <X className="mr-1 h-4 w-4" />
              Limpar filtros
            </Button>
          )}
        </div>

        {/* Resultados */}
        {resultados.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg font-medium">Nenhum curso corresponde a essa busca.</p>
            <p className="mt-2 text-muted-foreground">
              Tente outra palavra, ou fale com a gente pelo WhatsApp que ajudamos a encontrar.
            </p>
            <Button onClick={limparTudo} className="mt-6">
              Ver todos os {courses.length} cursos
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {resultados.map((curso, index) => (
              <CourseCard key={curso.id} course={curso} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function FiltroArea({
  rotulo,
  total,
  ativo,
  onClick,
}: {
  rotulo: string
  total: number
  ativo: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      className={`flex shrink-0 items-center gap-2 rounded-lg border px-4 py-2.5 font-medium transition-colors ${
        ativo
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background hover:border-primary/40 hover:bg-muted"
      }`}
    >
      {rotulo}
      <span className={ativo ? "text-primary-foreground/80" : "text-muted-foreground"}>{total}</span>
    </button>
  )
}
