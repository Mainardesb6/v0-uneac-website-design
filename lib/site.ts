/** Dados institucionais num lugar só: cabeçalho, rodapé, contato e SEO leem daqui. */
export const SITE_URL = "https://www.cursosuneac.com.br"
export const FACULDADE = "Faculdade Dom Bosco de Cornélio Procópio"

export const CONTATO = {
  whatsapp: "(43) 99643-0458",
  whatsappNumero: "5543996430458",
  email: "cursosjacarezinho@gmail.com",
  rua: "Avenida Getúlio Vargas, 785",
  bairro: "Centro",
  cidade: "Jacarezinho",
  uf: "PR",
  cnpj: "19.993.130/0001-09",
}

export const REDES = {
  instagram: "https://www.instagram.com/uneacuneac/",
  facebook: "https://www.facebook.com/p/Cursos-UNEAC-100057184131567/",
  youtube: "https://www.youtube.com/channel/UCeuG7xAJmEFRFFCegvqkgnw/videos",
}

export function linkWhatsApp(mensagem?: string): string {
  const base = `https://wa.me/${CONTATO.whatsappNumero}`
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base
}
