"use client"

import { Analytics } from "@vercel/analytics/next"
import { useConsentimento } from "@/lib/consent"

/**
 * Só monta o Vercel Analytics depois do "Aceitar".
 *
 * Ele não grava cookies, mas registra IP e páginas visitadas, o que é
 * tratamento de dado pessoal pela LGPD. Enquanto a escolha for recusa ou
 * ainda não existir, nada é carregado nem enviado.
 */
export function AnalyticsConsentida() {
  const { consentimento, montado } = useConsentimento()

  if (!montado || consentimento !== "aceito") return null

  return <Analytics />
}
