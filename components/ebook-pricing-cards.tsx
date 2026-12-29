import { ebookPricingTiers } from "@/lib/ebooks-data"
import { formatBRL } from "@/lib/format"
import { cn } from "@/lib/utils"

export function EbookPricingCards() {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {ebookPricingTiers.map((tier, i) => (
        <li
          key={tier.quantity}
          className={cn("rounded-xl p-6", ["bg-nevoa", "bg-marca", "bg-sol"][i % 3])}
        >
          <h2 className="text-lg font-bold tracking-normal">{tier.label}</h2>
          <p className="mt-2 text-4xl font-extrabold tabular-nums tracking-tight">{formatBRL(tier.price)}</p>
          <p className="mt-1 font-medium">
            {tier.quantity > 1 ? `${formatBRL(tier.price / tier.quantity)} cada` : "Para experimentar"}
          </p>
          {tier.savings > 0 && <p>Economia de {formatBRL(tier.savings)}</p>}
        </li>
      ))}
    </ul>
  )
}
