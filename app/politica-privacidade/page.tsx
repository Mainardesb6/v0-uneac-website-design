import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"

export const metadata = {
  title: "Política de Privacidade",
  description:
    "Como a UNEAC coleta, usa e protege seus dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD).",
}

export default function PoliticaPrivacidadePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Política de Privacidade</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Última atualização: dezembro de 2026</p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto prose prose-gray">
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Introdução</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                A UNEAC - União Educacional e Administrativa de Cursos (CNPJ: 19.993.130/0001-09) está comprometida com
                a proteção da privacidade e dos dados pessoais de seus usuários. Esta Política de Privacidade descreve
                como coletamos, usamos, armazenamos e protegemos suas informações pessoais em conformidade com a Lei
                Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">2. Dados Coletados</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Coletamos somente o necessário para criar sua conta e registrar seus pedidos:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>
                  <strong>No cadastro:</strong> nome completo e e-mail. Se você escolher entrar com o Google, recebemos
                  da sua conta Google apenas o nome e o e-mail.
                </li>
                <li>
                  <strong>Na finalização do pedido:</strong> CPF e telefone, usados para identificar a matrícula e
                  emitir o certificado.
                </li>
                <li>
                  <strong>Nos pedidos:</strong> cursos escolhidos, carga horária, valor e situação do pagamento.
                </li>
                <li>
                  <strong>Se você nos escrever:</strong> o conteúdo das mensagens enviadas pelo formulário de contato,
                  por e-mail ou por WhatsApp, inclusive documentos que você envie para emissão de certificado.
                </li>
                <li>
                  <strong>Navegação:</strong> endereço IP e páginas visitadas, para medição de audiência — coletados
                  apenas se você autorizar os cookies opcionais (item 7).
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mb-4">3. Dados que não coletamos</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Para que não haja dúvida: este site <strong>não coleta dados de pagamento</strong>. Não há meio de
                pagamento integrado ao site, e nenhum número de cartão, conta ou chave Pix passa por nossos servidores —
                o pagamento é combinado diretamente com nossa equipe por WhatsApp. Também não pedimos RG, data de
                nascimento, endereço residencial nem histórico acadêmico no cadastro.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">4. Finalidade e base legal</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A LGPD exige que todo tratamento tenha uma base legal. As nossas são estas:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>
                  <strong>Execução de contrato</strong> (art. 7º, V): criar e manter sua conta, registrar e acompanhar
                  pedidos, emitir certificados e dar suporte.
                </li>
                <li>
                  <strong>Consentimento</strong> (art. 7º, I): medição de audiência, exibição de vídeos do Instagram
                  dentro do site e envio de comunicações sobre cursos, eventos e novidades. Você pode recusar ou
                  revogar a qualquer momento.
                </li>
                <li>
                  <strong>Cumprimento de obrigação legal</strong> (art. 7º, II): guarda de registros exigida pela
                  legislação educacional, fiscal e pelo Marco Civil da Internet.
                </li>
                <li>
                  <strong>Legítimo interesse</strong> (art. 7º, IX): segurança da plataforma e prevenção a fraude e
                  abuso, como limitar tentativas de login.
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mb-4">5. Compartilhamento de Dados</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Não vendemos, alugamos nem cedemos seus dados pessoais para fins comerciais. Eles são compartilhados
                apenas com quem é necessário para o site funcionar:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>
                  <strong>Supabase</strong> — banco de dados e autenticação, onde sua conta e seus pedidos ficam
                  armazenados.
                </li>
                <li>
                  <strong>Vercel</strong> — hospedagem do site e medição de audiência.
                </li>
                <li>
                  <strong>Google</strong> — somente se você optar por entrar com sua conta Google.
                </li>
                <li>
                  <strong>Meta (Instagram)</strong> — somente se você autorizar o carregamento dos vídeos exibidos no
                  site.
                </li>
                <li>
                  <strong>Faculdade Dom Bosco de Cornélio Procópio</strong> — instituição parceira na emissão de
                  certificados.
                </li>
                <li>
                  <strong>Autoridades públicas</strong> — quando houver requisição legal ou ordem judicial.
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-6">
                <strong>Transferência internacional:</strong> Supabase, Vercel, Google e Meta operam servidores fora do
                Brasil, principalmente nos Estados Unidos. Isso significa que seus dados podem ser processados no
                exterior, nos termos dos arts. 33 e seguintes da LGPD, sempre sujeitos às cláusulas contratuais de
                proteção de dados desses fornecedores.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">6. Segurança dos Dados</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado,
                perda, destruição ou alteração. O tráfego do site é criptografado (HTTPS), as senhas são armazenadas
                apenas como hash, o acesso aos dados é restrito por políticas de permissão no banco e o painel
                administrativo é limitado a contas autorizadas.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">7. Cookies</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Usamos duas categorias de cookies e tecnologias semelhantes:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>
                  <strong>Essenciais</strong> — mantêm você conectado à sua conta e guardam os itens do seu carrinho.
                  Sem eles o site não funciona, por isso não dependem de autorização.
                </li>
                <li>
                  <strong>Opcionais</strong> — medição de audiência (Vercel Analytics) e o player de vídeo do Instagram,
                  que grava cookies da Meta no seu navegador. Só são carregados depois do seu &ldquo;Aceitar&rdquo;.
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Recusar os opcionais não limita nenhuma funcionalidade do site: você continua navegando, comprando e
                acessando sua conta normalmente. Para mudar sua escolha depois, use o link{" "}
                <strong>Preferências de cookies</strong> no rodapé de qualquer página.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">8. Seus Direitos</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">De acordo com a LGPD, você tem direito a:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>Confirmar a existência de tratamento de dados</li>
                <li>Acessar seus dados pessoais</li>
                <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
                <li>Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários</li>
                <li>Revogar o consentimento</li>
                <li>Solicitar a portabilidade dos dados</li>
                <li>Ser informado sobre com quem compartilhamos seus dados</li>
                <li>Opor-se a tratamento feito com base em legítimo interesse</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Você pode consultar os dados da sua conta e o histórico de pedidos na página{" "}
                <strong>Minha Conta</strong>. Para corrigir, excluir ou receber uma cópia desses dados, use os contatos
                do item 11 — respondemos em até 15 dias.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">9. Retenção de Dados</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Mantemos os dados da sua conta enquanto ela existir. Os registros de matrícula e certificação são
                guardados pelo prazo exigido pela legislação educacional, mesmo após o encerramento da conta, porque
                sustentam a validade do certificado emitido. Pedidos de exclusão são atendidos no que a lei permitir
                excluir, e informamos o que precisar ser mantido e por quê.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">10. Alterações nesta Política</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Podemos atualizar esta Política de Privacidade periodicamente. A data da última revisão aparece no topo
                desta página, e mudanças significativas serão comunicadas por e-mail ou por aviso no site.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">11. Contato</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Para exercer seus direitos ou esclarecer dúvidas sobre esta política, fale com o Encarregado pelo
                Tratamento de Dados Pessoais (DPO) da UNEAC:
              </p>
              <ul className="list-none text-muted-foreground space-y-2 mb-6">
                <li>
                  <strong>E-mail:</strong> cursosjacarezinho@gmail.com
                </li>
                <li>
                  <strong>WhatsApp:</strong> (43) 99643-0458
                </li>
                <li>
                  <strong>Endereço:</strong> Avenida Getúlio Vargas, 785 - Centro, Jacarezinho - PR
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
