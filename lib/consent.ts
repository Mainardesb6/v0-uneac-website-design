"use client"

import { useCallback, useEffect, useState } from "react"

export type Consentimento = "aceito" | "recusado"

const CHAVE = "uneac-cookie-consent"
/** Chave usada pela versão anterior do banner, em que fechar equivalia a aceitar. */
const CHAVE_ANTIGA = "cookies-accepted"
const EVENTO = "uneac-consent-change"

/**
 * Lê a escolha do visitante. Devolve null quando ele ainda não escolheu —
 * e nesse caso nada de não essencial pode ser carregado.
 */
export function lerConsentimento(): Consentimento | null {
  if (typeof window === "undefined") return null

  try {
    const valor = window.localStorage.getItem(CHAVE)
    if (valor === "aceito" || valor === "recusado") return valor

    // Quem já havia aceito no banner antigo continua aceito, sem ser perguntado de novo.
    if (window.localStorage.getItem(CHAVE_ANTIGA) === "true") return "aceito"

    return null
  } catch {
    // localStorage pode estar bloqueado (modo privado, políticas do navegador).
    return null
  }
}

export function gravarConsentimento(valor: Consentimento): void {
  if (typeof window === "undefined") return

  try {
    window.localStorage.setItem(CHAVE, valor)
    window.localStorage.removeItem(CHAVE_ANTIGA)
  } catch {
    // Sem persistência a escolha vale só para esta navegação; o evento abaixo ainda a aplica.
  }

  window.dispatchEvent(new CustomEvent(EVENTO, { detail: valor }))
}

/** Apaga a escolha para que o visitante possa decidir de novo. */
export function limparConsentimento(): void {
  if (typeof window === "undefined") return

  try {
    window.localStorage.removeItem(CHAVE)
    window.localStorage.removeItem(CHAVE_ANTIGA)
  } catch {
    // ignorado
  }

  window.dispatchEvent(new CustomEvent(EVENTO, { detail: null }))
}

/**
 * Estado de consentimento para componentes.
 *
 * `montado` separa "ainda não sei" de "o visitante recusou": no servidor e no
 * primeiro render não há localStorage, e tratar isso como recusa faria o
 * conteúdo piscar. Quem depende do consentimento só deve agir com montado true.
 */
export function useConsentimento() {
  const [consentimento, setConsentimento] = useState<Consentimento | null>(null)
  const [montado, setMontado] = useState(false)

  useEffect(() => {
    setConsentimento(lerConsentimento())
    setMontado(true)

    const aoMudar = (evento: Event) => {
      const detalhe = (evento as CustomEvent<Consentimento | null>).detail
      setConsentimento(detalhe ?? null)
    }

    // Mudanças nesta aba chegam pelo evento; em outras abas, pelo storage.
    window.addEventListener(EVENTO, aoMudar)
    const aoMudarStorage = () => setConsentimento(lerConsentimento())
    window.addEventListener("storage", aoMudarStorage)

    return () => {
      window.removeEventListener(EVENTO, aoMudar)
      window.removeEventListener("storage", aoMudarStorage)
    }
  }, [])

  const aceitar = useCallback(() => gravarConsentimento("aceito"), [])
  const recusar = useCallback(() => gravarConsentimento("recusado"), [])
  const redecidir = useCallback(() => limparConsentimento(), [])

  return { consentimento, montado, aceitar, recusar, redecidir }
}
