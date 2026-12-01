/**
 * Formatação de valores monetários no padrão brasileiro.
 *
 * Use sempre estas funções em vez de `price.toFixed(2)`: o toFixed produz
 * "95.00" (separador decimal em ponto), que é o padrão norte-americano e
 * transmite desconfiança numa página de pagamento em português.
 */

const BRL = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/**
 * Formata um número como moeda brasileira, com o símbolo.
 *
 * formatBRL(95)      => "R$ 95,00"
 * formatBRL(1234.5)  => "R$ 1.234,50"
 */
export function formatBRL(value: number): string {
  if (!Number.isFinite(value)) return "R$ 0,00"
  // O Intl usa espaço não separável (U+00A0) depois do "R$"; trocamos por
  // espaço comum para não quebrar buscas, testes e comparações de string.
  return BRL.format(value).replace(/ /g, " ")
}

/**
 * Formata apenas o número, sem o símbolo da moeda.
 * Útil quando o "R$" já aparece separado no layout.
 *
 * formatBRLNumber(19.99) => "19,99"
 */
export function formatBRLNumber(value: number): string {
  if (!Number.isFinite(value)) return "0,00"
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}
