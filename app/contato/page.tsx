"use client"
import { useState, type FormEvent } from "react"
import { Header } from "@/components/header"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Loader2, CheckCircle } from "lucide-react"
import { linkWhatsApp } from "@/lib/site"
import { createClient } from "@/lib/supabase/client"

type ContactFormData = {
  name: string
  email: string
  phone?: string
  message: string
}

export default function ContatoPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const supabase = createClient()

      const { error: insertError } = await supabase.from("contact_messages").insert({
        name,
        email,
        phone: phone || null,
        message,
        status: "new",
      })

      if (insertError) {
        console.error("[v0 Contact] Insert error:", insertError)
        setError(`Erro ao enviar mensagem: ${insertError.message}`)
      } else {
        setIsSubmitted(true)
        setName("")
        setEmail("")
        setPhone("")
        setMessage("")
        setTimeout(() => setIsSubmitted(false), 5000)
      }
    } catch (err) {
      console.error("[v0 Contact] Catch error:", err)
      setError("Erro ao enviar mensagem. Tente novamente.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHeader titulo="Fale com a UNEAC">
          <p>Tire dúvidas sobre cursos, certificado e matrícula. O WhatsApp é o caminho mais rápido.</p>
        </PageHeader>

        {/* Contact Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Envie sua mensagem</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {isSubmitted ? (
                      <div className="text-center py-8 space-y-3">
                        <div className="flex justify-center">
                          <CheckCircle className="h-12 w-12 text-green-500" />
                        </div>
                        <div className="text-green-600 font-semibold text-lg">Mensagem enviada com sucesso!</div>
                        <p className="text-muted-foreground">Retornaremos em breve.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                          <div className="text-sm text-red-600 p-3 bg-red-50 rounded border border-red-200">
                            {error}
                          </div>
                        )}
                        <Input
                          aria-label="Seu nome completo"
                          placeholder="Seu nome completo"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          disabled={isLoading}
                        />
                        <Input
                          type="email"
                          aria-label="Seu e-mail"
                          placeholder="Seu e-mail"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          disabled={isLoading}
                        />
                        <Input
                          type="tel"
                          aria-label="Seu telefone (opcional)"
                          placeholder="Seu telefone (opcional)"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          disabled={isLoading}
                        />
                        <Textarea
                          aria-label="Sua mensagem"
                          placeholder="Sua mensagem"
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          required
                          disabled={isLoading}
                        />
                        <Button
                          type="submit"
                          disabled={isLoading}
                          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                        >
                          {isLoading ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Enviando...
                            </>
                          ) : (
                            "Enviar Mensagem"
                          )}
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Outras formas de contato</h2>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-nevoa">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">WhatsApp</h3>
                        <a
                          href={linkWhatsApp("Olá! Vim pelo site da UNEAC e gostaria de tirar uma dúvida.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-primary underline underline-offset-4"
                        >
                          (43) 99643-0458
                        </a>
                        <p className="text-sm text-muted-foreground mt-1">
                          Atendimento de segunda a sexta, das 8h às 18h
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-nevoa">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">E-mail</h3>
                        <p className="text-muted-foreground">cursosjacarezinho@gmail.com</p>
                        <p className="text-sm text-muted-foreground mt-1">Resposta em até 24 horas</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-nevoa">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Endereço</h3>
                        <p className="text-muted-foreground">Avenida Getúlio Vargas, 785, Centro, Jacarezinho, PR</p>
                        <p className="text-sm text-muted-foreground mt-1">Cursos online para todo o Brasil</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
