"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Play, Clock, Users } from "lucide-react"

type Live = {
  id: string
  title: string
  date: string
  views: string
  thumbnail: string
  youtubeUrl: string
}

const lives: Live[] = [
  {
    id: "lM7MJIFqVGs",
    title: "Práticas Educ. Inclusivas: Estratégias para a Comunicação, Educação de Surdos e Ensino Natural",
    date: "03/11/2025",
    views: "1,9 mil",
    thumbnail: "https://img.youtube.com/vi/lM7MJIFqVGs/hqdefault.jpg",
    youtubeUrl: "https://www.youtube-nocookie.com/embed/lM7MJIFqVGs",
  },
  {
    id: "j9pWqjjDkgc",
    title: "Diálogos Inclusivos: acessibilidade curricular, autismo e altas habilidades/superdotação em foco",
    date: "02/10/2025",
    views: "2,6 mil",
    thumbnail: "https://img.youtube.com/vi/j9pWqjjDkgc/hqdefault.jpg",
    youtubeUrl: "https://www.youtube-nocookie.com/embed/j9pWqjjDkgc",
  },
  {
    id: "JhdmX3tfpjU",
    title: "Congresso Multidisciplinar de Educação: da Neurodiversidade às Inteligências Artificiais",
    date: "01/09/2025",
    views: "2,8 mil",
    thumbnail: "https://img.youtube.com/vi/JhdmX3tfpjU/hqdefault.jpg",
    youtubeUrl: "https://www.youtube-nocookie.com/embed/JhdmX3tfpjU",
  },
  {
    id: "EV2OtdNv_VY",
    title: "Workshop sobre Neurociência, DV e Alfabetização significativa: (re)descobrindo possibilidades",
    date: "01/08/2025",
    views: "2,3 mil",
    thumbnail: "https://img.youtube.com/vi/EV2OtdNv_VY/hqdefault.jpg",
    youtubeUrl: "https://www.youtube-nocookie.com/embed/EV2OtdNv_VY",
  },
  {
    id: "_NMXP6RCg4U",
    title: 'Encontro Nacional - "Diálogos sobre Inclusão"',
    date: "01/07/2025",
    views: "4 mil",
    thumbnail: "https://img.youtube.com/vi/_NMXP6RCg4U/hqdefault.jpg",
    youtubeUrl: "https://www.youtube-nocookie.com/embed/_NMXP6RCg4U",
  },
  {
    id: "TAM4eGo2CPc",
    title: "Congresso Inovar na Educação: Currículos Acessíveis, Planej. Ped. e Avaliação Neuropsicopedagógica",
    date: "02/06/2025",
    views: "2,2 mil",
    thumbnail: "https://img.youtube.com/vi/TAM4eGo2CPc/hqdefault.jpg",
    youtubeUrl: "https://www.youtube-nocookie.com/embed/TAM4eGo2CPc",
  },
  {
    id: "mOYXHfEzu9k",
    title: "Simpósio Práticas Educativas Inclusiva: AH/superdotação, ABA e competências socioemocionais",
    date: "01/05/2025",
    views: "3,2 mil",
    thumbnail: "https://img.youtube.com/vi/mOYXHfEzu9k/hqdefault.jpg",
    youtubeUrl: "https://www.youtube-nocookie.com/embed/mOYXHfEzu9k",
  },
]

export function LivesList() {
  const [filter, setFilter] = useState<"all" | "recent" | "popular">("all")
  const [selectedLive, setSelectedLive] = useState<Live | null>(null)

  const filteredLives = lives.filter((live) => {
    if (filter === "recent") return lives.indexOf(live) < 3
    if (filter === "popular") {
      const viewCount = Number.parseFloat(live.views.replace(",", ".")) * (live.views.includes("mil") ? 1000 : 1)
      return viewCount >= 2500
    }
    return true
  })

  return (
    <section className="container mx-auto px-4 py-12">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          onClick={() => setFilter("all")}
          className={filter === "all" ? "bg-primary" : ""}
        >
          Todas as Lives
        </Button>
        <Button
          variant={filter === "recent" ? "default" : "outline"}
          onClick={() => setFilter("recent")}
          className={filter === "recent" ? "bg-primary" : ""}
        >
          Mais Recentes
        </Button>
        <Button
          variant={filter === "popular" ? "default" : "outline"}
          onClick={() => setFilter("popular")}
          className={filter === "popular" ? "bg-primary" : ""}
        >
          Mais Populares
        </Button>
      </div>

      {/* Video Player - Featured Live */}
      {selectedLive && (
        <div className="mb-12 max-w-5xl">
          <div className="bg-card rounded-lg overflow-hidden border">
            <div className="aspect-video">
              <iframe
                src={selectedLive.youtubeUrl}
                title={selectedLive.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3 text-balance">{selectedLive.title}</h2>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{selectedLive.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>{selectedLive.views} visualizações</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLives.map((live) => (
          <div
            key={live.id}
            className="bg-card rounded-lg overflow-hidden border transition-colors hover:border-marca group cursor-pointer"
            onClick={() => setSelectedLive(live)}
          >
            <div className="relative aspect-video overflow-hidden bg-muted">
              <img
                src={live.thumbnail || "/placeholder.svg"}
                alt={live.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="h-8 w-8 text-primary-foreground ml-1" fill="currentColor" />
                </div>
              </div>
            </div>
            <div className="p-4">
              <h2 className="mb-3 text-base font-bold leading-snug">
                <button type="button" className="text-left group-hover:text-primary">
                  {live.title}
                </button>
              </h2>
              <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{live.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  <span>{live.views} views</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="mt-16">
        <div className="rounded-xl bg-nevoa p-8 sm:p-10">
          <h3 className="text-2xl font-bold mb-3">Avisamos quando tiver aula nova</h3>
          <p className="max-w-xl text-muted-foreground mb-6">
            Inscreva-se no nosso canal do YouTube e ative o sininho para receber notificações de todas as nossas
            transmissões ao vivo.
          </p>
          <Button asChild size="lg" className="bg-[#CC0000] hover:bg-[#a30000] text-white">
            <a href="https://www.youtube.com/@cursosuneac2618" target="_blank" rel="noopener noreferrer">
              <Play className="mr-2 h-5 w-5" />
              Inscrever-se no YouTube
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
