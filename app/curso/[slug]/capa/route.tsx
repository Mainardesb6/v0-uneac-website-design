import { ImageResponse } from "next/og"
import { areaDoCurso } from "@/lib/areas"
import { cargasHorarias, cursoPorSlug, nomeCurto } from "@/lib/course-links"

/**
 * Imagem que aparece quando o link do curso é colado no WhatsApp: a cor da
 * área e o nome do curso. Usa o runtime edge porque, no Node, o next/og desta
 * versão do Next quebra em Windows. A resposta fica em cache na CDN.
 */
export const runtime = "edge"

let fonte: Promise<ArrayBuffer | null>

function carregarFonte() {
  fonte ??= (async (): Promise<ArrayBuffer | null> => {
    try {
      const css = await fetch("https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@800").then((r) => r.text())
      const url = css.match(/src: url\((.+?\.ttf)\)/)?.[1]
      return url ? await fetch(url).then((r) => r.arrayBuffer()) : null
    } catch {
      return null // sem a fonte, a imagem sai com a letra padrão
    }
  })()
  return fonte
}

export async function GET(_: Request, { params }: { params: { slug: string } }) {
  const course = cursoPorSlug(params.slug)
  if (!course) return new Response(null, { status: 404 })

  const area = areaDoCurso(course)
  const nome = nomeCurto(course)
  const dados = await carregarFonte()

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: area.cor,
          color: area.texto,
        }}
      >
        <svg
          width="640"
          height="910"
          viewBox="0 0 432 614"
          style={{ position: "absolute", right: -150, top: -120, opacity: 0.16 }}
        >
          <path
            fill={area.texto}
            fillRule="evenodd"
            d="M321 2C180 42 1 160 1 307c0 119 96 213 217 213l-107 92c140-42 320-158 320-305 0-119-98-213-218-213L321 2ZM215 172a134 134 0 1 0 0 268 134 134 0 0 0 0-268Z"
          />
        </svg>
        <div style={{ display: "flex", fontSize: 34 }}>UNEAC | Curso online</div>
        <div style={{ display: "flex", fontSize: nome.length > 38 ? 76 : 96, lineHeight: 1.05, maxWidth: 980 }}>
          {nome}
        </div>
        <div style={{ display: "flex", fontSize: 34 }}>{`Certificado de ${cargasHorarias(course)}`}</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: dados ? [{ name: "Libre Franklin", data: dados, weight: 800, style: "normal" }] : undefined,
    },
  )
}
