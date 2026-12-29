import type { Metadata } from "next"
import { metadados } from "@/lib/seo"

export const metadata: Metadata = metadados({
  titulo: "Contato e WhatsApp",
  descricao:
    "Fale com a UNEAC pelo WhatsApp (43) 99643-0458, por e-mail ou pelo formulário. Tire dúvidas sobre cursos, certificados e matrícula.",
  caminho: "/contato",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
