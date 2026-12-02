"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useConsentimento } from "@/lib/consent"

export function CookieBanner() {
  const { consentimento, montado, aceitar, recusar } = useConsentimento()

  // Antes de montar não há como saber a escolha, e mostrar o banner aqui faria
  // ele piscar para quem já decidiu.
  if (!montado) return null
  if (consentimento !== null) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Preferências de cookies"
      className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border shadow-lg"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1">
            <p className="text-sm text-foreground">
              Usamos cookies essenciais para manter você conectado e guardar seu carrinho — esses são necessários para o
              site funcionar. Também gostaríamos de usar cookies de medição de audiência e carregar vídeos do Instagram,
              que dependem da sua autorização.
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Você pode recusar sem perder nenhuma funcionalidade e mudar de ideia quando quiser. Detalhes na{" "}
              <Link href="/politica-privacidade" className="text-primary hover:underline font-medium">
                Política de Privacidade
              </Link>
              .
            </p>
          </div>

          {/* Os dois botões têm o mesmo tamanho e o mesmo destaque: recusar não pode ser
              mais difícil que aceitar. */}
          <div className="flex flex-col sm:flex-row gap-2 lg:shrink-0">
            <Button
              variant="outline"
              onClick={recusar}
              className="sm:min-w-[140px] border-primary text-primary hover:bg-primary/10"
            >
              Recusar
            </Button>
            <Button
              onClick={aceitar}
              className="sm:min-w-[140px] bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Aceitar
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Link para o visitante rever a escolha depois de já ter decidido.
 * Some para quem ainda não decidiu, porque nesse caso o banner já está na tela.
 */
export function CookiePreferencesLink({ className }: { className?: string }) {
  const { consentimento, montado, redecidir } = useConsentimento()

  if (!montado || consentimento === null) return null

  return (
    <button type="button" onClick={redecidir} className={className}>
      Preferências de cookies
    </button>
  )
}
