import { ChevronDown } from "lucide-react"
import { DUVIDAS } from "@/lib/faq"

/** Perguntas em <details>: funcionam sem JavaScript e o texto fica no HTML para o Google. */
export function Duvidas() {
  return (
    <div className="divide-y border-y">
      {DUVIDAS.map(({ pergunta, resposta }) => (
        <details key={pergunta} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold hover:text-primary [&::-webkit-details-marker]:hidden">
            {pergunta}
            <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="max-w-[65ch] pb-6 leading-relaxed text-muted-foreground">{resposta}</p>
        </details>
      ))}
    </div>
  )
}
