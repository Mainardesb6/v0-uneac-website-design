/**
 * Normaliza texto para busca: minúsculas, sem acentos e sem espaços sobrando.
 *
 * O público do site digita "historia", "educacao especial" e "libras" sem
 * acento. Sem normalizar, "história" não seria encontrado por "historia".
 *
 * normalizar("História da África") => "historia da africa"
 */
export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    // Remove os diacríticos separados pelo NFD (acentos, cedilha, til).
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
}

/**
 * Verifica se todos os termos da busca aparecem no conteúdo.
 *
 * Busca por "libras saude" encontra um curso que tenha as duas palavras em
 * qualquer ordem e em campos diferentes (uma no título, outra na categoria).
 */
export function contemTodosOsTermos(conteudo: string, busca: string): boolean {
  const alvo = normalizar(conteudo)
  const termos = normalizar(busca).split(/\s+/).filter(Boolean)
  if (termos.length === 0) return true
  return termos.every((termo) => alvo.includes(termo))
}
