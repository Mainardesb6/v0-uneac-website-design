"use client"

import { useState } from "react"
import { Loader2, LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

interface GoogleSignInButtonProps {
  /** Para onde mandar o usuário depois de autenticar. */
  next?: string
  /** Texto do botão. No cadastro costuma ser "Cadastrar com o Google". */
  label?: string
  className?: string
}

/**
 * Entrada com a conta Google.
 *
 * NOTA SOBRE A MARCA: as diretrizes do Google exigem que o botão oficial de
 * "Sign in with Google" use o "G" colorido deles, baixado dos assets oficiais
 * em developers.google.com/identity/branding-guidelines. Este botão sai com
 * um ícone neutro para não embutir a marca aqui — troque o <LogIn /> abaixo
 * pelo SVG oficial antes de publicar, mantendo o resto como está.
 */
export function GoogleSignInButton({
  next = "/minha-conta",
  label = "Continuar com o Google",
  className,
}: GoogleSignInButtonProps) {
  const [carregando, setCarregando] = useState(false)
  const { signInWithGoogle } = useAuth()
  const { toast } = useToast()

  async function entrar() {
    setCarregando(true)
    try {
      await signInWithGoogle(next)
      // Em caso de sucesso o navegador já navegou para o Google; não há
      // nada a fazer aqui e o estado de carregamento permanece até a saída.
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
    <Button
      type="button"
      variant="outline"
      onClick={entrar}
      disabled={carregando}
      className={`h-11 w-full ${className ?? ""}`}
    >
      {carregando ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LogIn className="mr-2 h-4 w-4" />}
      {label}
    </Button>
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
