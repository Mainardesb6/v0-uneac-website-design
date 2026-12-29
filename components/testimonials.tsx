const DEPOIMENTOS = [
  {
    name: "Adejane Pinheiro Mendes",
    text: "Nossa tudo foi incrível, mas gostei muito da professora Renata",
  },
  {
    name: "Celina Cardoso de Sá",
    text: "Foi muito boa aprendi mais e vou seguir aprendendo com todos esses excelente professores",
  },
  {
    name: "Adriana Maria Brito Lopes",
    text: "Uma experiência excelente, professores com alto conhecimento na área, bem preparados. Tema bem explicado.",
  },
  {
    name: "Alessandra Mallmann",
    text: "Estudar sempre é importante, ainda mais nós professores que estamos inseridos na sala de aula, tão diversa e dinâmica, precisamos estar atualizados para dar conta da demanda! Vou participar de outros cursos, sempre que possível! Ótimas contribuições.",
  },
  {
    name: "Selma Moreira Lara Jorge",
    text: "Foi um curso maravilhoso, esclarecedor! Possibilitou com que as principais dúvidas a respeito da educação especial fossem sanadas e o assunto tratado de uma forma mais tranquila e calma para os professores da educação especial.",
  },
  {
    name: "Carol Fernandes Fernandes",
    text: "Aprendi muito em tão pouco tempo, sou professora e com certeza levarei essas contribuições para minha vida na educação.",
  },
  {
    name: "Rita Cordeiro de Oliveira Fernandes",
    text: "Todos os Cursos da UNEAC do qual tenho participado são excelentes. Muito bem organizado e os professores apresentam de forma clara, objetiva. Meus parabéns a todos envolvidos neste trabalho. Gratidão sem fim.",
  },
  {
    name: "Rosmari Lima",
    text: "Os cursos que eu participei foram ótimos, os professores são bem preparados e dominam o conteúdo, isto é maravilhoso pois dependendo da dúvida eles vão além na explicação, não ficam enrolando. Os cursos também tem um grande diferencial, não tem no mercado, isso faz toda a diferença.",
  },
  {
    name: "Anna Katz",
    text: "Adorei todos os cursos que já fiz. O certificado é de simples visualização e impressão. Tenho compartilhado os links com outras professoras que assim como eu também estão gostando. Muito obrigada.",
  },
  {
    name: "Rita Marinho Ribeiro",
    text: "O curso foi muito bem explanado, com professores capacitados e muita informação que estávamos precisando veio com uma leveza nas palavras que só tenho a dizer Gratidão.",
  },
  {
    name: "Arlice Monteiro",
    text: "Ótima experiência. Conhecimento nunca é demais e vocês da Uneac nos proporcionam momentos maravilhosos de aprendizado. Compartilhar, interagir e auxiliar na formação do professor é dar a oportunidade de melhorar o desenvolvimento profissional e de ensino. Obrigada.",
  },
  {
    name: "Marcilene Silvia Garcia",
    text: "Excelente como sempre! Parabéns aos professores por nós proporcionar tanta sabedoria.",
  },
  {
    name: "Valena Rodrigues",
    text: "O Instituto UNEAC oferta cursos de qualidade, com professores de excelência na teoria e práticas sobre as temáticas abordadas. E na modalidade Online de acesso a todos e em horários flexíveis no turno da noite. Muito bom para quem já trabalha e estuda.",
  },
  {
    name: "Maria Aldete Souza",
    text: "Sou professora transcritora do CAP na UEES Dr José Tadeu Duarte Bastos na cidade de Santarém. Os cursos da UNEAC são apaixonantes. Todas as contribuições são enriquecedoras e de excelência. Falo como professora especialista em Educação Especial, mestrado em Matemática, atuante na modalidade desde 1999. Parabéns!",
  },
  {
    name: "Ieda Colussi",
    text: "Quero manifestar meu contentamento, aproveitamento dos cursos que fiz na Uneac, são técnicos e professores habilitados, foi de grande importância na minha faculdade de Letras-Libras.",
  },
  {
    name: "Tatiane Santos",
    text: "Experiência excelente com cursos maravilhosos. Essenciais na minha formação enquanto pedagoga em formação.",
  },
  {
    name: "Márcia Barros",
    text: "Parabenizo a Uneac pela excelência de seus professores e cursos, garantindo qualidade ao processo de formação docente.",
  },
]

/** Nomes escolhidos para abrir a seção: os relatos mais concretos. */
const DESTAQUES = ["Rosmari Lima", "Maria Aldete Souza", "Selma Moreira Lara Jorge"]

export function Testimonials() {
  const destaques = DESTAQUES.flatMap((nome) => DEPOIMENTOS.filter((d) => d.name === nome))
  const demais = DEPOIMENTOS.filter((d) => !DESTAQUES.includes(d.name))

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-extrabold md:text-4xl">O que dizem os alunos</h2>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Mais de 8 mil avaliações positivas no Google com nota máxima.
        </p>

        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {destaques.map((d) => (
            <Depoimento key={d.name} {...d} />
          ))}
        </div>

        <details className="group mt-6">
          <summary className="inline-block cursor-pointer list-none font-semibold text-primary underline-offset-4 hover:underline group-open:hidden [&::-webkit-details-marker]:hidden">
            Ler mais {demais.length} depoimentos
          </summary>
          <div className="gap-5 md:columns-2 lg:columns-3">
            {demais.map((d) => (
              <div key={d.name} className="mb-5 break-inside-avoid">
                <Depoimento {...d} />
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  )
}

function Depoimento({ name, text }: { name: string; text: string }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-xl bg-nevoa p-6">
      <blockquote className="leading-relaxed">“{text}”</blockquote>
      <figcaption className="mt-5 font-bold">{name}</figcaption>
    </figure>
  )
}
