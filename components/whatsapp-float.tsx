import { WhatsAppIcon } from "@/components/marca/whatsapp-icon"
import { linkWhatsApp } from "@/lib/site"
import { cn } from "@/lib/utils"

export function WhatsAppFloat({ className }: { className?: string }) {
  return (
    <a
      href={linkWhatsApp("Olá! Vim pelo site da UNEAC e gostaria de tirar uma dúvida.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a UNEAC no WhatsApp"
      className={cn(
        "fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 rounded-full bg-whatsapp px-4 font-semibold text-white shadow-lg transition-colors hover:bg-[#075e35] sm:px-5",
        className,
      )}
    >
      <WhatsAppIcon className="size-7 sm:size-6" />
      <span className="hidden sm:inline">Fale conosco</span>
    </a>
  )
}
