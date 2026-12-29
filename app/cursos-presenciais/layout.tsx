import type { Metadata } from "next"
import { metadados } from "@/lib/seo"

export const metadata: Metadata = metadados({
  titulo: "Cursos de Ventosaterapia e Massagem Relaxante presenciais",
  descricao:
    "Cursos presenciais da UNEAC em Ventosaterapia e Massagem Relaxante, com prática guiada e certificado. Consulte as próximas turmas pelo WhatsApp.",
  caminho: "/cursos-presenciais",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
