import type { Metadata } from "next"
import type { Course } from "@/lib/courses-data"
import { areaDoCurso } from "@/lib/areas"
import { cargasHorarias, nomeCurto, urlDoCurso } from "@/lib/course-links"
import { CONTATO, FACULDADE, REDES, SITE_URL } from "@/lib/site"

/**
 * Metadados de uma página pública. Cada página declara o próprio canonical:
 * se ele ficar no layout raiz, todas herdam o da home e o Google entende que
 * são cópias dela.
 */
export function metadados({
  titulo,
  descricao,
  caminho,
  imagem = "/og-uneac.jpg",
}: {
  titulo: string
  descricao: string
  caminho: string
  imagem?: string
}): Metadata {
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "UNEAC",
      url: caminho,
      title: titulo,
      description: descricao,
      images: [imagem],
    },
    twitter: { card: "summary_large_image", title: titulo, description: descricao, images: [imagem] },
  }
}

/** Páginas de conta e compra: úteis para o aluno, sem sentido no Google. */
export const NAO_INDEXAR: Metadata = { robots: { index: false, follow: true } }

const ID_ORGANIZACAO = `${SITE_URL}/#organizacao`

export const ldOrganizacao = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": ID_ORGANIZACAO,
      name: "UNEAC",
      legalName: "União Educacional e Administrativa de Cursos",
      url: SITE_URL,
      logo: `${SITE_URL}/images/uneac-logo.jpg`,
      email: CONTATO.email,
      telephone: `+${CONTATO.whatsappNumero}`,
      foundingDate: "2015",
      address: {
        "@type": "PostalAddress",
        streetAddress: CONTATO.rua,
        addressLocality: CONTATO.cidade,
        addressRegion: CONTATO.uf,
        addressCountry: "BR",
      },
      sameAs: Object.values(REDES),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: SITE_URL,
      name: "UNEAC",
      inLanguage: "pt-BR",
      publisher: { "@id": ID_ORGANIZACAO },
    },
  ],
}

export function ldTrilha(itens: { nome: string; caminho: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itens.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.nome,
      item: `${SITE_URL}${item.caminho}`,
    })),
  }
}

export function ldLista(cursos: Course[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: cursos.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}${urlDoCurso(c)}`,
      name: nomeCurto(c),
    })),
  }
}

export function descricaoDoCurso(course: Course): string {
  const inicio = `Curso online com certificado de ${cargasHorarias(course)}. `
  const resumo = course.description.split("\n")[0].trim()
  const espaco = 158 - inicio.length
  return inicio + (resumo.length > espaco ? `${resumo.slice(0, espaco - 3).replace(/\s+\S*$/, "")}...` : resumo)
}

export function ldCurso(course: Course) {
  const url = `${SITE_URL}${urlDoCurso(course)}`
  const opcoes = course.hourOptions ?? []
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#curso`,
    url,
    name: course.title,
    alternateName: nomeCurto(course),
    description: course.description,
    inLanguage: "pt-BR",
    about: areaDoCurso(course).nome,
    educationalCredentialAwarded: `Certificado de curso de extensão emitido pela ${FACULDADE}`,
    provider: { "@type": "EducationalOrganization", "@id": ID_ORGANIZACAO, name: "UNEAC", url: SITE_URL },
    offers: opcoes.map((o) => ({
      "@type": "Offer",
      name: `Certificado de ${o.hours} horas`,
      category: "Paid",
      price: o.price.toFixed(2),
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
      url,
    })),
    hasCourseInstance: opcoes.map((o) => ({
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: `PT${o.hours}H`,
      ...(course.instructor ? { instructor: { "@type": "Person", name: course.instructor } } : {}),
    })),
  }
}
