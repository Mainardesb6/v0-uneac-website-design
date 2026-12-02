"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Maximize2, ExternalLink, Play } from "lucide-react"
import { useConsentimento } from "@/lib/consent"

interface InstagramVideoPlayerProps {
  videoUrl: string
}

export function InstagramVideoPlayer({ videoUrl }: InstagramVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  // Autorização dada neste vídeo específico, sem alterar a escolha geral do site.
  const [autorizadoAqui, setAutorizadoAqui] = useState(false)
  const { consentimento, montado } = useConsentimento()

  const podeCarregar = montado && (consentimento === "aceito" || autorizadoAqui)

  useEffect(() => {
    // O embed do Instagram grava cookies da Meta, então o script só entra na
    // página depois de autorização — geral, pelo banner, ou neste vídeo.
    if (!podeCarregar) return

    const existingScript = document.querySelector('script[src="https://www.instagram.com/embed.js"]')

    if (existingScript) {
      if (window.instgrm) {
        window.instgrm.Embeds.process()
        setIsLoading(false)
      }
      return
    }

    const script = document.createElement("script")
    script.src = "https://www.instagram.com/embed.js"
    script.async = true
    script.crossOrigin = "anonymous"

    script.onload = () => {
      if (window.instgrm) {
        window.instgrm.Embeds.process()
        setIsLoading(false)
      }
    }

    script.onerror = () => {
      console.warn("[uneac] Falha ao carregar o script de embed do Instagram")
      setIsLoading(false)
    }

    document.body.appendChild(script)

    // O script não é removido na limpeza porque outros vídeos da página o usam.
  }, [podeCarregar])

  const handleFullscreen = () => {
    if (containerRef.current?.requestFullscreen) {
      containerRef.current.requestFullscreen()
    }
  }

  const handleOpenInstagram = () => {
    window.open(videoUrl, "_blank", "noopener,noreferrer")
  }

  // Sem autorização, nada do Instagram é carregado: o visitante vê o aviso e decide.
  if (!podeCarregar) {
    return (
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="flex min-h-[400px] md:min-h-[600px] flex-col items-center justify-center gap-4 bg-gradient-to-br from-primary/5 to-background p-8 text-center">
            <div className="rounded-full bg-primary/10 p-4">
              <Play className="h-8 w-8 text-primary" />
            </div>
            <div className="max-w-sm space-y-2">
              <p className="text-base font-semibold text-foreground">Vídeo hospedado no Instagram</p>
              <p className="text-sm text-muted-foreground">
                Para exibir aqui, o Instagram precisa carregar seu próprio player, que grava cookies da Meta no seu
                navegador. Nada é carregado sem a sua autorização.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button onClick={() => setAutorizadoAqui(true)} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Carregar vídeo
              </Button>
              <Button variant="outline" onClick={handleOpenInstagram}>
                <ExternalLink className="mr-2 h-4 w-4" />
                Abrir no Instagram
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="relative bg-gradient-to-br from-primary/5 to-background">
          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              className="h-8 w-8 p-0 bg-background/80 backdrop-blur-sm hover:bg-background"
              onClick={handleFullscreen}
              title="Tela cheia"
            >
              <Maximize2 className="h-4 w-4" />
              <span className="sr-only">Tela cheia</span>
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="h-8 w-8 p-0 bg-background/80 backdrop-blur-sm hover:bg-background"
              onClick={handleOpenInstagram}
              title="Abrir no Instagram"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="sr-only">Abrir no Instagram</span>
            </Button>
          </div>

          <div ref={containerRef} className="flex items-center justify-center min-h-[400px] md:min-h-[600px]">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
              </div>
            )}
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={videoUrl}
              data-instgrm-version="14"
              style={{
                background: "#FFF",
                border: 0,
                borderRadius: "3px",
                boxShadow: "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                margin: "1px",
                maxWidth: "540px",
                minWidth: "326px",
                padding: 0,
                width: "calc(100% - 2px)",
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void
      }
    }
  }
}
