import { courses, type Course } from "@/lib/courses-data"
import { normalizar } from "@/lib/text"

/**
 * Nome curto de cada curso. É o que aparece na capa, no resultado do Google e
 * no endereço da página, com o termo que as pessoas buscam vindo primeiro.
 * O título completo continua em courses-data.ts.
 *
 * Mudar um nome aqui muda o endereço do curso. Se a página já estiver no
 * Google, prefira não mexer. Curso novo sem entrada usa o próprio título.
 */
const NOMES: Record<number, string> = {
  7: "História da África Antiga",
  8: "Modernidade líquida e consumismo em Bauman",
  9: "Filosofia de Aristóteles",
  10: "Filosofia de Blaise Pascal",
  11: "Liberdade em Sartre",
  12: "Crise da ética na contemporaneidade",
  13: "Pós-modernidade em Lipovetsky",
  14: "Dúvida metódica em Descartes",
  15: "Libras básico",
  16: "Romantismo e identidade nacional",
  17: "Sequência didática em Língua Portuguesa",
  18: "Hábito da leitura e cidadania",
  19: "Libras para fisioterapeutas",
  20: "Humanização no atendimento em saúde",
  21: "Hans Jonas e a educação ambiental",
  22: "Educação ambiental crítica",
  23: "Ensino de Filosofia em Deleuze",
  24: "Gênero e sexualidades na educação",
  25: "Estado laico no Brasil",
  26: "Neurociência e ensino da matemática",
  27: "Psicomotricidade escolar",
  28: "Introdução à Psicopedagogia",
  29: "Foucault e a escola",
  30: "Durkheim e a educação",
  31: "Max Weber e a educação",
  32: "Karl Marx e a educação",
  33: "Bourdieu e a educação",
  34: "Pedagogia histórico-crítica",
  35: "Lei antibullying na escola",
  36: "ECA e educação",
  37: "Educação de idosos",
  38: "Lei Maria da Penha",
  39: "Educação em tempos de pandemia",
  40: "Piaget e o desenvolvimento humano",
  41: "ECA e direitos da criança",
  42: "Direitos humanos e educação",
  43: "Metodologias ativas na educação",
  44: "Ensino religioso",
  45: "Educação do campo",
  46: "História e leis da Educação Especial",
  47: "Transtornos globais do desenvolvimento: atendimento",
  48: "Deficiência intelectual e alfabetização",
  49: "Inclusão de alunos com TGD",
  50: "Dislexia: identificação e encaminhamentos",
  51: "Escrita em Braille",
  52: "Desafios da educação inclusiva",
  53: "Desenho Universal para a Aprendizagem (DUA)",
  54: "Projeto de mestrado e doutorado",
  55: "Educação bilíngue para surdos",
  56: "TDAH",
  57: "Cérebro autista",
  58: "Célestin Freinet",
  59: "Avaliação da aprendizagem",
  60: "Atendimento escolar hospitalar",
  61: "Coordenação pedagógica na educação infantil",
  62: "Matemática para crianças com TEA",
  63: "Currículo acessível",
  64: "Planejamento Educacional Individualizado (PEI)",
  65: "Avaliação psicoeducacional",
  66: "Acessibilidade curricular no autismo",
  67: "ABA em sala de aula",
  68: "Educação sexual na educação especial",
  69: "Avaliação neuropsicopedagógica",
  70: "Enriquecimento curricular e superdotação",
  71: "Instrumentos avaliativos da alfabetização",
  72: "Gestão escolar",
  73: "DUA na educação infantil",
  74: "Atendimento Educacional Especializado (AEE)",
  75: "Transtorno Opositor Desafiador (TOD) na escola",
  76: "Neurociência e aprendizagem",
  77: "TDAH e dislexia na prática",
  78: "Comunicação Alternativa e Aumentativa (CAA)",
  79: "Orientação, mobilidade e audiodescrição",
  80: "Habilidades sociais para crianças e adolescentes",
  81: "Currículo natural em ABA",
  82: "Alfabetização e letramento com relatos infantis",
  83: "Leitura e escrita para pessoas com deficiência",
  84: "Inteligência artificial na educação",
  85: "Distúrbios e dificuldades de aprendizagem",
  86: "Alfabetização na prática",
  87: "Formação de coordenadores pedagógicos",
  88: "Altas habilidades e superdotação",
  89: "Planejamento pedagógico e BNCC na educação infantil",
  90: "Neurociência aplicada à sala de aula",
  91: "Práticas inclusivas na deficiência visual",
  92: "Relatos infantis na alfabetização",
  93: "Ensino colaborativo e autismo",
  100: "Teste ABC de alfabetização",
}

/**
 * Cursos cuja imagem tem texto embaralhado, em inglês ou preço embutido.
 * Eles usam a capa colorida com o nome do curso. Ao trocar a imagem por uma
 * foto boa, basta tirar o número daqui.
 */
const SEM_FOTO = new Set([
  10, 13, 16, 17, 21, 27, 29, 32, 33, 34, 35, 38, 40, 41, 46, 48, 51, 52, 64, 65, 68, 69, 71, 77, 78, 79, 80, 81, 82,
  83, 84, 85, 86, 88, 100,
])

export function temFoto(course: Pick<Course, "id" | "image">): boolean {
  return Boolean(course.image) && !SEM_FOTO.has(course.id)
}

export function nomeCurto(course: Pick<Course, "id" | "title">): string {
  return NOMES[course.id] ?? course.title
}

export function slugDoCurso(course: Pick<Course, "id" | "title">): string {
  return normalizar(nomeCurto(course))
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export function urlDoCurso(course: Pick<Course, "id" | "title">): string {
  return `/curso/${slugDoCurso(course)}`
}

export function cursoPorSlug(slug: string): Course | undefined {
  return courses.find((c) => slugDoCurso(c) === slug)
}

/** "40, 80 ou 100 horas", a partir das opções reais do curso. */
export function cargasHorarias(course: Course): string {
  const horas = (course.hourOptions ?? []).map((o) => o.hours)
  if (horas.length === 0) return course.duration
  if (horas.length === 1) return `${horas[0]} horas`
  return `${horas.slice(0, -1).join(", ")} ou ${horas[horas.length - 1]} horas`
}

export function menorPreco(course: Course): number {
  const precos = (course.hourOptions ?? []).map((o) => o.price)
  return precos.length > 0 ? Math.min(...precos) : 95
}

/** Mesma área primeiro; completa com o restante do catálogo se faltar. */
export function cursosRelacionados(course: Course, limite = 4): Course[] {
  const mesma = courses.filter((c) => c.category === course.category)
  const i = mesma.findIndex((c) => c.id === course.id)
  const seguintes = [...mesma.slice(i + 1), ...mesma.slice(0, i)]
  const outros = courses.filter((c) => c.category !== course.category)
  return [...seguintes, ...outros].slice(0, limite)
}
