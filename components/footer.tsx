import Image from "next/image"
import Link from "next/link"
import { Facebook, Instagram, Youtube } from "lucide-react"
import { CookiePreferencesLink } from "@/components/cookie-banner"
import { AREAS_COM_CURSOS } from "@/lib/areas"
import { CONTATO, FACULDADE, REDES, linkWhatsApp } from "@/lib/site"

const INSTITUCIONAL = [
  { nome: "Quem somos", href: "/quem-somos" },
  { nome: "Nossa equipe", href: "/nossa-equipe" },
  { nome: "Cursos presenciais", href: "/cursos-presenciais" },
  { nome: "Turmas do mês", href: "/cursos-mensais" },
  { nome: "eBooks", href: "/ebooks" },
  { nome: "Aulas gratuitas", href: "/lives" },
  { nome: "Contato", href: "/contato" },
]

const SOCIAIS = [
  { nome: "Instagram", href: REDES.instagram, Icone: Instagram },
  { nome: "Facebook", href: REDES.facebook, Icone: Facebook },
  { nome: "YouTube", href: REDES.youtube, Icone: Youtube },
]

const linkClasse = "text-white/85 underline-offset-4 hover:text-white hover:underline"

export function Footer() {
  return (
    <footer className="bg-noite text-white">
      <div className="container mx-auto grid gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="inline-block rounded-lg bg-white p-3">
            <Image src="/images/uneac-logo.jpg" alt="UNEAC, página inicial" width={150} height={80} className="h-12 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs leading-relaxed text-white/85">
            Cursos de extensão com certificado emitido pela {FACULDADE}.
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIAIS.map(({ nome, href, Icone }) => (
              <a
                key={nome}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={nome}
                className="flex size-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-marca hover:bg-marca hover:text-noite"
              >
                <Icone className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Áreas">
          <h2 className="text-lg font-bold tracking-normal">Cursos por área</h2>
          <ul className="mt-4 space-y-2.5">
            {AREAS_COM_CURSOS.map((area) => (
              <li key={area.slug}>
                <Link href={`/categoria/${area.slug}`} className={linkClasse}>
                  {area.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Institucional">
          <h2 className="text-lg font-bold tracking-normal">A UNEAC</h2>
          <ul className="mt-4 space-y-2.5">
            {INSTITUCIONAL.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClasse}>
                  {item.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-lg font-bold tracking-normal">Fale com a gente</h2>
          <address className="mt-4 space-y-2.5 not-italic text-white/85">
            <p>
              <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className={linkClasse}>
                WhatsApp {CONTATO.whatsapp}
              </a>
            </p>
            <p>
              <a href={`mailto:${CONTATO.email}`} className={linkClasse}>
                {CONTATO.email}
              </a>
            </p>
            <p>
              {CONTATO.rua}, {CONTATO.bairro}
              <br />
              {CONTATO.cidade}, {CONTATO.uf}
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container mx-auto flex flex-col gap-3 px-4 py-6 text-sm text-white/75 md:flex-row md:justify-between md:pr-52">
          <p>
            © {new Date().getFullYear()} UNEAC. CNPJ {CONTATO.cnpj}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/politica-privacidade" className={linkClasse}>
              Política de Privacidade
            </Link>
            <Link href="/termos-uso" className={linkClasse}>
              Termos de Uso
            </Link>
            <CookiePreferencesLink className={linkClasse} />
          </div>
        </div>
      </div>
    </footer>
  )
}
