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

/**
 * Siglas e nomes que as pessoas usam como sinônimos. Quem busca "autismo"
 * também quer os cursos que só citam "TEA", e vice-versa.
 */
const SINONIMOS: [RegExp, string][] = [
  [/\btea\b|autis/, "tea autismo autista"],
  [/\btdah\b|hiperatividade/, "tdah hiperatividade deficit de atencao"],
  [/\baee\b|atendimento educacional especializado/, "aee atendimento educacional especializado"],
  [/\bpei\b|educacional individualizado/, "pei planejamento educacional individualizado"],
  [/\bdua\b|desenho universal/, "dua desenho universal para a aprendizagem"],
  [/\baba\b|analise do comportamento/, "aba analise do comportamento"],
  [/superdotacao/, "altas habilidades superdotado"],
  [/surdo|lingua brasileira de sinais/, "libras surdez"],
]

export function comSinonimos(conteudo: string): string {
  const alvo = normalizar(conteudo)
  const extras = SINONIMOS.filter(([padrao]) => padrao.test(alvo)).map(([, termos]) => termos)
  return [conteudo, ...extras].join(" ")
}
