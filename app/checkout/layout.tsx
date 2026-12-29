import type { Metadata } from "next"
import { NAO_INDEXAR } from "@/lib/seo"

export const metadata: Metadata = { ...NAO_INDEXAR, title: "Finalizar pedido" }

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
