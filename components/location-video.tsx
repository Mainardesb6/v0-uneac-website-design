import { ExternalLink, MapPin } from "lucide-react"
import { CONTATO } from "@/lib/site"

const MAPA = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `UNEAC, ${CONTATO.rua}, ${CONTATO.cidade} - ${CONTATO.uf}`,
)}`

/**
 * Sede. O vídeo abre no Instagram em vez de ser embutido: o embed gravava
 * cookies da Meta antes do consentimento e pesava no carregamento da home.
 */
export function LocationVideo() {
  return (
    <div>
      <h2 className="text-3xl font-extrabold">Uma escola com endereço</h2>
      <p className="mt-4 text-lg leading-relaxed text-white/90">
        A UNEAC nasceu em 2015, em {CONTATO.cidade}, no Paraná, e já atendeu mais de 10 mil alunos.
      </p>
      <address className="mt-5 flex gap-3 not-italic">
        <MapPin className="mt-0.5 size-5 shrink-0 text-marca" aria-hidden="true" />
        <span>
          {CONTATO.rua}, {CONTATO.bairro}, {CONTATO.cidade}, {CONTATO.uf}
        </span>
      </address>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-semibold">
        <a href={MAPA} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-sol">
          Ver no mapa
        </a>
        <a
          href="https://www.instagram.com/reel/DOJ65majxzw/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 underline underline-offset-4 hover:text-sol"
        >
          Conhecer a sede em vídeo
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
