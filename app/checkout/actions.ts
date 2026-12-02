"use server"

import { randomUUID } from "crypto"
import { createClient } from "@/lib/supabase/server"
import { courses } from "@/lib/courses-data"
import { ebooks } from "@/lib/ebooks-data"

/**
 * Criação de pedido no servidor.
 *
 * Antes, lib/orders-context.tsx montava o pedido no navegador e inseria
 * direto em `orders`, com o total e o preço de cada item vindos do cliente.
 * Qualquer pessoa podia abrir o console e registrar um pedido de R$ 0,01 —
 * e como o pagamento é combinado por WhatsApp olhando o pedido, ele chegava
 * com um valor aparentemente legítimo.
 *
 * Aqui o cliente só diz O QUE quer comprar. Quanto custa é decidido deste
 * lado, a partir de lib/courses-data.ts e lib/ebooks-data.ts.
 */

/** O que o navegador pode pedir: identificação do item, nunca o preço. */
export interface ItemSolicitado {
  /** id do curso (número) ou do ebook ("ebook-1"). */
  id: string
  /** Carga horária escolhida. Só para cursos; ignorada em ebooks. */
  hours?: number
}

export interface ResultadoPedido {
  ok: boolean
  orderId?: string
  erro?: string
}

/** Item já validado e precificado pelo servidor. */
interface ItemPrecificado {
  course_id: number | null
  title: string
  category: string
  hours: number
  price: number
}

/**
 * Resolve um item solicitado para o seu preço oficial.
 * Devolve null quando o item não existe ou a carga horária é inválida —
 * nesses casos o pedido inteiro é recusado, em vez de seguir com um item
 * silenciosamente errado.
 */
function precificar(item: ItemSolicitado): ItemPrecificado | null {
  // eBook: preço fixo na tabela de dados.
  const ebook = ebooks.find((e) => e.id === item.id)
  if (ebook) {
    return {
      course_id: null,
      title: ebook.title,
      category: "eBook",
      hours: 0,
      price: ebook.price,
    }
  }

  const cursoId = Number.parseInt(item.id, 10)
  if (!Number.isInteger(cursoId)) return null

  const curso = courses.find((c) => c.id === cursoId)
  if (!curso) return null

  const opcoes = curso.hourOptions ?? []
  if (opcoes.length === 0) return null

  // A carga horária tem de ser uma das ofertadas para ESTE curso. Sem isso,
  // daria para pedir 100 horas pagando o preço de 40.
  const opcao = opcoes.find((o) => o.hours === item.hours)
  if (!opcao) return null

  return {
    course_id: curso.id,
    title: curso.title,
    category: curso.category,
    hours: opcao.hours,
    price: opcao.price,
  }
}

export async function criarPedido(itens: ItemSolicitado[]): Promise<ResultadoPedido> {
  if (!Array.isArray(itens) || itens.length === 0) {
    return { ok: false, erro: "Carrinho vazio." }
  }
  if (itens.length > 50) {
    return { ok: false, erro: "Carrinho com itens demais." }
  }

  const supabase = await createClient()

  // A identidade vem da sessão, nunca de um userId enviado pelo cliente.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { ok: false, erro: "Sessão expirada. Entre novamente." }
  }

  const precificados: ItemPrecificado[] = []
  for (const item of itens) {
    const p = precificar(item)
    if (!p) {
      return { ok: false, erro: "Item inválido no carrinho. Recarregue a página e tente de novo." }
    }
    precificados.push(p)
  }

  const total = precificados.reduce((soma, i) => soma + i.price, 0)

  // Math.random não é um gerador criptográfico e, com 6 caracteres, colide
  // antes do que se imagina. randomUUID é adequado e já vem do Node.
  const orderId = randomUUID().replace(/-/g, "").slice(0, 10).toUpperCase()

  const { error: erroPedido } = await supabase.from("orders").insert({
    id: orderId,
    user_id: user.id,
    total,
    status: "Aguardando Pagamento",
  })

  if (erroPedido) {
    console.error("[checkout] Falha ao criar pedido:", erroPedido)
    return { ok: false, erro: "Não foi possível criar o pedido." }
  }

  const { error: erroItens } = await supabase
    .from("order_items")
    .insert(precificados.map((i) => ({ order_id: orderId, ...i })))

  if (erroItens) {
    console.error("[checkout] Falha ao criar itens, desfazendo o pedido:", erroItens)
    await supabase.from("orders").delete().eq("id", orderId)
    return { ok: false, erro: "Não foi possível criar o pedido." }
  }

  return { ok: true, orderId }
}
