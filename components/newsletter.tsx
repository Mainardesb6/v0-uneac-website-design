"use client"
import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, CheckCircle } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const supabase = createClient()

      const { error: insertError } = await supabase.from("newsletter_subscribers").insert({ email })

      if (insertError) {
        if (insertError.code === "23505") {
          setError("Este e-mail já está cadastrado.")
        } else {
          setError("Erro ao cadastrar e-mail. Tente novamente.")
        }
      } else {
        setIsSubmitted(true)
        setEmail("")
        setTimeout(() => setIsSubmitted(false), 5000)
      }
    } catch (err) {
      setError("Erro ao cadastrar e-mail. Tente novamente.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <h2 className="text-3xl font-extrabold">Receba os próximos cursos</h2>
      <p className="mt-4 text-lg leading-relaxed text-white/90">
        Lançamentos, promoções e aulas gratuitas no seu e-mail.
      </p>
      {isSubmitted ? (
        <p role="status" className="mt-6 flex items-center gap-2 text-lg font-semibold">
          <CheckCircle className="size-6 text-sol" aria-hidden="true" />
          E-mail cadastrado. Obrigado!
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              aria-label="Seu e-mail"
              autoComplete="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
              className="h-12 flex-1 border-0 bg-white text-base text-noite"
            />
            <Button type="submit" size="lg" disabled={isLoading} className="bg-sol text-noite hover:bg-[#ffd45c]">
              {isLoading && <Loader2 className="animate-spin" />}
              {isLoading ? "Cadastrando" : "Cadastrar"}
            </Button>
          </div>
          {error && (
            <p role="alert" className="mt-3 font-medium text-sol">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  )
}
