import { Simbolo } from "@/components/marca/simbolo"
import { FACULDADE } from "@/lib/site"

/**
 * Ilustração do certificado, com o curso e a carga horária escolhida.
 * É um desenho, não o documento oficial, e a legenda deixa isso claro.
 */
export function CertificadoModelo({ curso, horas }: { curso: string; horas?: number }) {
  return (
    <figure>
      <div className="relative overflow-hidden rounded-xl bg-white p-3 text-noite shadow-[0_24px_50px_-22px_rgb(11_42_60/0.5)] ring-1 ring-noite/10">
        <div className="relative overflow-hidden rounded-lg border-2 border-marca px-5 py-7 text-center sm:px-9 sm:py-9">
          <Simbolo className="absolute -left-16 -top-20 h-56 w-auto text-marca/15" />
          <Simbolo className="absolute -bottom-24 -right-14 h-56 w-auto text-sol/40" />
          <div className="relative">
            <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">Certificado</p>
            <p className="mt-4 text-sm text-muted-foreground">Certificamos que</p>
            <p className="mx-auto mt-1 max-w-xs border-b-2 border-dotted border-noite/40 pb-1 text-xl font-bold">
              Seu nome aqui
            </p>
            <p className="mt-3 text-sm text-muted-foreground">concluiu o curso de extensão</p>
            <p className="mx-auto mt-1 max-w-md font-bold leading-snug text-balance">{curso}</p>
            {horas && (
              <p className="mt-4 inline-block rounded-full bg-sol px-4 py-1.5 text-sm font-bold tabular-nums">
                {horas} horas
              </p>
            )}
            <p className="mt-5 text-sm font-medium">{FACULDADE}</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        Ilustração. O layout do certificado oficial pode ser diferente.
      </figcaption>
    </figure>
  )
}
