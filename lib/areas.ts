import { courses, type Course } from "@/lib/courses-data"

/**
 * Áreas do catálogo. Cada uma tem uma cor fixa, usada nas capas, nas etiquetas
 * e no topo das páginas. `texto` é a cor legível sobre `cor`.
 */
export interface Area {
  slug: string
  nome: string
  cor: string
  texto: string
  /** Frase sob o título da página da área. */
  resumo: string
  /** Meta description da página da área. */
  descricao: string
}

const TINTA = "#0b2a3c"
const BRANCO = "#ffffff"

export const AREAS: Area[] = [
  {
    slug: "educacao-especial",
    nome: "Educação Especial",
    cor: "#ffc629",
    texto: TINTA,
    resumo:
      "Autismo (TEA), TDAH, dislexia, AEE, PEI, DUA, deficiência visual, altas habilidades e análise do comportamento, com foco no que acontece dentro da escola.",
    descricao:
      "Cursos online de Educação Especial com certificado: autismo (TEA), TDAH, AEE, PEI, DUA, ABA e altas habilidades. De 40 a 100 horas, a partir de R$ 95.",
  },
  {
    slug: "educacao",
    nome: "Educação",
    cor: "#00aeef",
    texto: TINTA,
    resumo:
      "Alfabetização, neurociência, coordenação e gestão escolar, BNCC, metodologias ativas e os autores que sustentam a prática pedagógica.",
    descricao:
      "Cursos online para professores com certificado: alfabetização, neurociência, coordenação pedagógica, BNCC e metodologias ativas. A partir de R$ 95.",
  },
  {
    slug: "filosofia",
    nome: "Filosofia",
    cor: "#8a2348",
    texto: BRANCO,
    resumo: "De Aristóteles a Bauman: cursos para quem ensina Filosofia ou quer estudá-la com orientação.",
    descricao:
      "Cursos online de Filosofia com certificado: Aristóteles, Descartes, Pascal, Sartre, Bauman e Lipovetsky. De 40 a 100 horas, a partir de R$ 95.",
  },
  {
    slug: "letras",
    nome: "Letras",
    cor: "#ff7a59",
    texto: TINTA,
    resumo: "Leitura, sequência didática e literatura para professores de Língua Portuguesa.",
    descricao:
      "Cursos online de Letras com certificado: sequência didática, hábito de leitura e literatura brasileira. De 40 a 100 horas, a partir de R$ 95.",
  },
  {
    slug: "saude",
    nome: "Saúde",
    cor: "#0a6b52",
    texto: BRANCO,
    resumo: "Atendimento humanizado e comunicação acessível para quem trabalha com saúde.",
    descricao:
      "Cursos online de Saúde com certificado: humanização no atendimento e Libras para fisioterapeutas. De 40 a 100 horas, a partir de R$ 95.",
  },
  {
    slug: "educacao-ambiental",
    nome: "Educação Ambiental",
    cor: "#8dc63f",
    texto: TINTA,
    resumo: "Educação ambiental crítica e ética da responsabilidade, da teoria ao projeto escolar.",
    descricao:
      "Cursos online de Educação Ambiental com certificado, para professores e educadores. De 40 a 100 horas, a partir de R$ 95.",
  },
  {
    slug: "libras",
    nome: "Libras",
    cor: "#ff9a3d",
    texto: TINTA,
    resumo: "As características básicas da Língua Brasileira de Sinais, para começar.",
    descricao:
      "Curso online de Libras com certificado: características básicas da Língua Brasileira de Sinais. De 40 a 100 horas, a partir de R$ 95.",
  },
  {
    slug: "historia",
    nome: "História",
    cor: "#7b4425",
    texto: BRANCO,
    resumo: "África antiga, seus povos e reinos, para ampliar o currículo de História.",
    descricao:
      "Curso online de História da África Antiga com certificado, para professores e estudantes. De 40 a 100 horas, a partir de R$ 95.",
  },
]

/** Só as áreas que têm curso, com a contagem, da maior para a menor. */
export const AREAS_COM_CURSOS = AREAS.map((area) => ({
  ...area,
  total: courses.filter((c) => c.category === area.nome).length,
}))
  .filter((a) => a.total > 0)
  .sort((a, b) => b.total - a.total)

const PADRAO: Area = { slug: "", nome: "", cor: "#0b2a3c", texto: BRANCO, resumo: "", descricao: "" }

export function areaDoCurso(course: Pick<Course, "category">): Area {
  return AREAS.find((a) => a.nome === course.category) ?? PADRAO
}

export function areaPorSlug(slug: string): Area | undefined {
  return AREAS.find((a) => a.slug === slug)
}
