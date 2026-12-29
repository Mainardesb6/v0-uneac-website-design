"use client"

import { EbookCard } from "./ebook-card"
import { ebooks } from "@/lib/ebooks-data"

export function EbookGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {ebooks.map((ebook) => (
        <EbookCard key={ebook.id} ebook={ebook} />
      ))}
    </div>
  )
}
