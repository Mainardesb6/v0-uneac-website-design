"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

/**
 * Botão "Entrar com o Google", seguindo as diretrizes de marca do Google
 * (developers.google.com/identity/branding-guidelines).
 *
 * O "G" NÃO é desenhado aqui: as diretrizes exigem o arquivo oficial, que
 * vive em public/google-logo.svg e vem do bundle signin-assets.zip do
 * próprio Google. Um "G" redesenhado à mão violaria as regras deles.
 *
 * Se o arquivo não estiver presente, o botão continua funcional e some só
 * com o logo — assim um deploy adiantado não exibe imagem quebrada.
 */

type Variante = "entrar" | "cadastrar" | "continuar"
type Tema = "light" | "dark" | "neutral"

// Textos aprovados pelo Google, em português. As diretrizes permitem e
// incentivam a localização, desde que o sentido seja um dos três oficiais.
const TEXTOS: Record<Variante, string> = {
  entrar: "Fazer login com o Google",
  cadastrar: "Inscrever-se com o Google",
  continuar: "Continuar com o Google",
}

// Cores exatas da tabela das diretrizes.
//
// `logo` aponta para arquivos diferentes de propósito: as diretrizes dizem
// que o "G" não pode ter tamanho nem cor alterados e deve aparecer sobre
// fundo branco. No tema escuro, portanto, não serve o "G" solto — tem de
// ser a variante do bundle que já traz o ladrilho branco atrás dele.
const TEMAS: Record<Tema, { fundo: string; borda: string | null; texto: string; logo: string }> = {
  light: { fundo: "#FFFFFF", borda: "#747775", texto: "#1F1F1F", logo: "/google-logo.svg" },
  dark: { fundo: "#131314", borda: "#8E918F", texto: "#E3E3E3", logo: "/google-logo-on-white.svg" },
  neutral: { fundo: "#F2F2F2", borda: null, texto: "#1F1F1F", logo: "/google-logo.svg" },
}

interface GoogleSignInButtonProps {
  /** Para onde mandar o usuário depois de autenticar. */
  next?: string
  variante?: Variante
  tema?: Tema
  className?: string
}

export function GoogleSignInButton({
  next = "/minha-conta",
  variante = "entrar",
  tema = "light",
  className,
}: GoogleSignInButtonProps) {
  const [carregando, setCarregando] = useState(false)
  const [logoFalhou, setLogoFalhou] = useState(false)
  const { signInWithGoogle } = useAuth()
  const { toast } = useToast()

  const cores = TEMAS[tema]

  async function entrar() {
    setCarregando(true)
    try {
      await signInWithGoogle(next)
      // Em caso de sucesso o navegador já saiu daqui para o Google.
    } catch {
      setCarregando(false)
      toast({
        title: "Não foi possível abrir o login do Google",
        description: "Tente de novo em instantes ou entre com e-mail e senha.",
        variant: "destructive",
      })
    }
  }

  return (
    <button
      type="button"
      onClick={entrar}
      disabled={carregando}
      aria-label={TEXTOS[variante]}
      className={`flex w-full items-center justify-center rounded transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 ${className ?? ""}`}
      style={{
        height: 40,
        backgroundColor: cores.fundo,
        color: cores.texto,
        // Borda "inside" de 1px, conforme a tabela de cores das diretrizes.
        border: cores.borda ? `1px solid ${cores.borda}` : "none",
        // Padding exigido para web: 12px antes do logo, 10px depois dele,
        // 12px depois do texto.
        paddingLeft: 12,
        paddingRight: 12,
        // A página em inglês pede Google Sans Medium 14/20; a em português,
        // Roboto Medium 14/20. Mantemos as duas na pilha, nessa ordem, com a
        // fonte do site como último recurso.
        fontFamily: '"Google Sans", Roboto, Inter, system-ui, sans-serif',
        fontSize: 14,
        lineHeight: "20px",
        fontWeight: 500,
      }}
    >
      {!logoFalhou && (
        <img
          src={cores.logo}
          alt=""
          aria-hidden="true"
          width={18}
          height={18}
          // Proporção preservada: as diretrizes permitem escalar, nunca esticar.
          style={{ width: 18, height: 18, marginRight: 10, flexShrink: 0 }}
          onError={() => setLogoFalhou(true)}
        />
      )}
      <span>{carregando ? "Abrindo o Google..." : TEXTOS[variante]}</span>
    </button>
  )
}

/** Divisor "ou" entre o botão do Google e o formulário de e-mail e senha. */
export function SeparadorOu() {
  return (
    <div className="relative my-5">
      <div className="absolute inset-0 flex items-center">
        <span className="w-full border-t" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-card px-2 text-muted-foreground">ou</span>
      </div>
    </div>
  )
}
