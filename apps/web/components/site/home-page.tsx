import { BeforeAfterDemo } from "@/components/site/before-after-demo"
import { ChannelCards } from "@/components/site/channel-cards"
import { ContextualCta } from "@/components/site/contextual-cta"
import { DifferentiationBlock } from "@/components/site/differentiation-block"
import { FaqAccordion } from "@/components/site/faq-accordion"
import { HeroByAudience } from "@/components/site/hero-by-audience"
import { OrganizationJsonLd } from "@/components/site/organization-jsonld"
import { ProblemSection } from "@/components/site/problem-section"
import { ProofStrip } from "@/components/site/proof-strip"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { StepsFlow } from "@/components/site/steps-flow"
import { TrustLimits } from "@/components/site/trust-limits"
import { UseCaseGrid } from "@/components/site/use-case-grid"
import { getPlanCatalog } from "@/lib/server/billing-store"
import { getChannelPlanLimitMap } from "@/lib/server/channel-plan-limits-store"
import { CTA_MESSAGES, buildWhatsAppLink } from "@/lib/site-config"

function formatMoney(cents: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100)
}

function billingPeriod(value: string) {
  if (["MONTHLY", "month"].includes(value)) return "/ mês"
  if (["ANNUALLY", "year"].includes(value)) return "/ ano"
  if (["WEEKLY", "week"].includes(value)) return "/ semana"
  if (value === "SEMIANNUALLY") return "/ semestre"
  return ""
}

// A seção de planos é opcional: se o banco estiver indisponível, a home
// continua no ar sem ela em vez de responder 500.
async function loadPublicPlans() {
  try {
    const [planCatalog, channelPlans] = await Promise.all([getPlanCatalog(), getChannelPlanLimitMap()])
    return Object.values(planCatalog).filter((plan) => plan.enabled).map((plan) => ({
      ...plan,
      period: billingPeriod(plan.cycle),
      limits: channelPlans[plan.planCode] ?? { conversationsLimit: 0, catalogIncluded: false },
    }))
  } catch (error) {
    console.error("[home] Falha ao carregar planos públicos", error)
    return []
  }
}

const heroDemoItem = {
  id: "banheiro-hero",
  tabLabel: "Acabamento",
  before: {
    src: "/images/compare/banheiro/antes.webp",
    alt: "Banheiro em fase de acabamento bruto, com contrapiso, box sem instalar e pontos hidráulicos aparentes, antes da simulação",
  },
  after: {
    src: "/images/compare/banheiro/depois.webp",
    alt: "Simulação do mesmo banheiro pronto, com revestimento em mármore, banheira de imersão e acabamento de alto padrão",
  },
}

const demoItems = [
  {
    id: "construcao-reforma",
    tabLabel: "Construção e Reforma",
    before: {
      src: "/images/compare/construcao/antes.webp",
      alt: "Unidade em fase de acabamento bruto, com contrapiso e paredes sem pintura, antes da simulação",
    },
    after: {
      src: "/images/compare/construcao/depois.webp",
      alt: "Simulação da mesma unidade pronta e decorada, com piso, pintura e mobiliário",
    },
  },
  {
    id: "acabamento",
    tabLabel: "Acabamento",
    before: { src: "/images/compare/porcelanato/antes.webp", alt: "Sala de estar com parede lisa e piso simples, antes da simulação de acabamento" },
    after: { src: "/images/compare/porcelanato/depois.webp", alt: "Simulação da mesma sala com parede em ripado de madeira e piso renovado" },
  },
  {
    id: "mobiliario",
    tabLabel: "Mobiliário",
    before: { src: "/images/compare/moveis-decoracao/antes.webp", alt: "Sala de estar vazia, sem móveis nem decoração, antes da simulação" },
    after: { src: "/images/compare/moveis-decoracao/depois.webp", alt: "Simulação da mesma sala decorada, com sofá, poltrona e composição de objetos" },
  },
  {
    id: "ambientacao",
    tabLabel: "Ambientação",
    before: { src: "/images/compare/tinta/antes.webp", alt: "Ambiente original, antes da simulação de pintura" },
    after: { src: "/images/compare/tinta/depois.webp", alt: "Simulação de pintura aplicada ao ambiente" },
  },
]

const marketPages = [
  {
    title: "Construtoras e incorporadoras",
    description:
      "Ajude o comprador a visualizar acabamentos, personalizações, ambientações e possibilidades do imóvel antes da obra, da entrega ou da decisão.",
    href: "/solucoes/construtoras-incorporadoras",
    linkLabel: "Ver solução para construtoras",
  },
  {
    title: "Imobiliárias e corretores",
    description: "Mostre o potencial do imóvel durante a visita, no anúncio ou no WhatsApp: mobiliado, reformado ou adaptado ao estilo do comprador.",
    href: "/solucoes/imobiliarias-corretores",
    linkLabel: "Ver solução para imobiliárias",
  },
  {
    title: "Acabamentos e revestimentos",
    description: "Aplique pisos, pedras, tintas, revestimentos e outros produtos no ambiente real do cliente, usando catálogo ou foto de referência.",
    href: "/solucoes/acabamentos-revestimentos",
    linkLabel: "Ver solução para acabamentos",
  },
  {
    title: "Móveis e decoração",
    description: "Ajude o cliente a explorar móveis, iluminação e composições no próprio espaço antes de escolher.",
    href: "/solucoes/moveis-decoracao",
    linkLabel: "Ver solução para móveis",
  },
  {
    title: "Moda e provador virtual",
    description: "Explore projetos de visualização para peças e combinações com escopo, privacidade e transparência definidos caso a caso.",
    href: "/solucoes/moda-provador-virtual",
    linkLabel: "Conhecer possibilidades futuras",
    badge: "Aplicação futura",
  },
]

const homeFaq = [
  {
    question: "O que é a ComoFica.ai?",
    answer:
      "É uma plataforma de visualização comercial com IA que ajuda você, sua equipe e seus clientes a ver como produtos, acabamentos e ideias podem ficar em ambientes antes da decisão.",
  },
  {
    question: "Onde a experiência funciona?",
    answer:
      "Na plataforma própria, integrada ao seu site e no WhatsApp da sua empresa. Você escolhe quais canais ativar e quem terá acesso.",
  },
  {
    question: "Preciso cadastrar um catálogo?",
    answer:
      "Não. É possível usar uma foto de referência do produto. Quando o catálogo está configurado, a simulação pode permanecer associada ao produto, SKU e preço.",
  },
  {
    question: "É necessário saber criar prompts?",
    answer: "Não. O fluxo foi configurado para pedir apenas a orientação essencial: o que aplicar, onde aplicar ou o que substituir.",
  },
  {
    question: "Quanto tempo leva uma geração?",
    answer: "Normalmente, cerca de 10 a 20 segundos. Em alguns casos, pode levar até um minuto.",
  },
  {
    question: "A imagem é igual ao resultado real?",
    answer:
      "Não deve ser tratada como garantia. A configuração busca preservar o contexto e representar a possibilidade com realismo, mas materiais, medidas, disponibilidade e especificações precisam ser validados.",
  },
  {
    question: "A ComoFica substitui um profissional?",
    answer: "Não. Ela acelera exploração e comunicação; projeto, medição, especificação e responsabilidade técnica permanecem com os profissionais habilitados.",
  },
  {
    question: "Por que usar a ComoFica em vez de apenas uma IA genérica?",
    answer:
      "Uma IA genérica resolve bem uma necessidade pontual, mas cada geração depende de quem está no comando: é preciso montar o pedido, testar e ajustar manualmente, e o resultado varia conforme essa habilidade. A ComoFica foi parametrizada especificamente para visualização comercial - o fluxo já sabe o que perguntar, então sua equipe e seus clientes não precisam de conhecimento técnico pra obter um resultado consistente. Isso sustenta um uso contínuo e em volume, não um teste isolado: a identidade da sua empresa, o catálogo, a equipe, o histórico, o analytics e a integração ao site e ao WhatsApp continuam presentes em cada geração, elevando o padrão de atendimento em vez de depender de um recurso avulso.",
  },
  {
    question: "A plataforma pode integrar com outros sistemas?",
    answer: "Integrações com ERP, CRM, estoque e e-commerce podem ser desenvolvidas sob demanda, conforme o sistema, as APIs, a segurança e o escopo comercial.",
  },
  {
    question: "Quanto custa?",
    answer:
      "O investimento depende do volume de gerações, canais, usuários, catálogo, implantação e serviços necessários. A proposta vigente é apresentada após a demonstração e o entendimento do caso de uso.",
  },
]

export async function HomePage() {
  const homeCta = CTA_MESSAGES.home
  const publicPlans = await loadPublicPlans()

  return (
    <>
      <OrganizationJsonLd />
      <SiteHeader />

      <main id="main-content">
        <HeroByAudience
          tone="white"
          eyebrow="Plataforma de visualização comercial com IA"
          title="Mostre o que o cliente ainda não consegue ver."
          subheadline="A ComoFica.ai transforma fotos de ambientes, produtos e possibilidades em simulações visuais prontas para apoiar a decisão - pela plataforma própria, no seu site ou no seu WhatsApp, personalizada com a identidade da sua empresa."
          primaryCta={{ label: homeCta.label, href: buildWhatsAppLink(homeCta.message), external: true }}
          secondaryCta={{ label: "Ver como funciona", href: "#como-funciona" }}
          microcopy="Faça a demonstração com uma imagem, produto ou imóvel do seu negócio."
          visual={<BeforeAfterDemo tone="white" items={[heroDemoItem]} caption="Simulação visual ilustrativa" />}
        />

        <ProofStrip
          label="Uma experiência, integração em três canais"
          items={["Plataforma própria", "Site da sua empresa", "WhatsApp da sua empresa"]}
        />

        {/* 6.3 Demonstração principal */}
        <section className="bg-brand-blue pb-20 pt-16 text-white lg:pb-28 lg:pt-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Da dúvida para uma possibilidade visual, em segundos.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/75">
              Envie uma imagem do ambiente, escolha um produto do catálogo ou use uma foto de referência e diga o que
              deseja visualizar. A ComoFica é configurada para entender orientações simples, preservar o contexto e
              alterar o que foi solicitado.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-4xl px-4 sm:px-6 lg:px-8">
            <BeforeAfterDemo items={demoItems} caption="Simulação visual ilustrativa. Confirme materiais, medidas e especificações antes da decisão final." />
          </div>
        </section>

        <ProblemSection
          tone="white"
          eyebrow="O problema"
          title="Quando o cliente não consegue visualizar, a decisão perde força."
          text='Plantas, amostras, fotos e explicações são importantes, mas nem sempre respondem à pergunta pessoal do cliente: "como isso ficaria para mim?". Sem uma referência visual, a conversa pode se alongar, a comparação fica abstrata e o atendimento perde a oportunidade de personalizar a decisão.'
          cards={[
            { title: "Explicação demais", description: "A equipe tenta traduzir uma possibilidade visual apenas com palavras." },
            { title: "Processo interrompido", description: "O cliente precisa sair da conversa para imaginar, pedir opinião ou buscar outra referência." },
            { title: "Pouca personalização", description: "O material é o mesmo para todos, mesmo quando a dúvida é individual." },
          ]}
        />

        {/* 6.5 Definição */}
        <section className="bg-brand-mist px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-tiffany-dark">A nova possibilidade</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-blue sm:text-4xl">
              Uma camada visual dentro da jornada que sua empresa já possui.
            </h2>
            <p className="mt-5 text-lg leading-7 text-muted-foreground">
              A ComoFica.ai é uma plataforma de visualização comercial com inteligência artificial. Ela transforma
              produtos, acabamentos e ideias em simulações visuais no contexto de um ambiente, sem exigir prompts
              complexos e sem obrigar a sua empresa a abandonar seus canais atuais.
            </p>
            <p className="mt-4 font-medium text-brand-blue">
              O valor não está apenas na imagem gerada. Está em tornar a visualização acessível à equipe, ao cliente e
              ao processo comercial.
            </p>
          </div>
        </section>

        <StepsFlow
          id="como-funciona"
          tone="white"
          eyebrow="Como funciona"
          title="Quatro passos para transformar uma pergunta em visualização."
          steps={[
            { number: "01", title: "O ambiente", description: "A equipe ou o cliente envia uma foto, imagem aprovada ou render de referência." },
            { number: "02", title: "O produto ou a possibilidade", description: "Escolha um item do catálogo ou envie outra imagem como referência." },
            { number: "03", title: "Uma orientação simples", description: "Diga onde aplicar, o que substituir ou qual alternativa deseja explorar." },
            { number: "04", title: "O resultado", description: "Receba a simulação, compare antes/depois e continue o atendimento." },
          ]}
          note="As gerações normalmente ficam prontas em cerca de 10 a 20 segundos; em alguns casos, podem levar até um minuto."
        />

        <ChannelCards
          tone="mist"
          eyebrow="Formas de usar"
          title="Uma plataforma. Três formas de colocar a visualização em operação."
          channels={[
            {
              title: "Plataforma própria",
              description:
                "Sua equipe acessa pelo celular, tablet ou computador, gera simulações, acompanha históricos, administra usuários e consulta analytics em um painel personalizado com a identidade da sua empresa.",
              linkLabel: "Conhecer a plataforma",
              href: "/plataforma",
            },
            {
              title: "Integração ao site",
              description:
                "A experiência pode ser incorporada ao seu site para que seus clientes explorem produtos e possibilidades sem depender do atendimento presencial.",
              linkLabel: "Ver uso no site",
              href: "/plataforma#site",
            },
            {
              title: "WhatsApp da sua empresa",
              description:
                "A solicitação pode acontecer no número que a sua empresa já utiliza. A equipe mantém o atendimento humano e ativa a geração quando fizer sentido, com o resultado devolvido na conversa.",
              linkLabel: "Ver uso no WhatsApp",
              href: "/plataforma#whatsapp",
            },
          ]}
          footerNote="Uso apenas pela equipe · Uso pelos clientes · Modelo híbrido"
        />

        {publicPlans.length > 0 && (
          <section id="planos" className="bg-brand-mist px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-tiffany-dark">Planos</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-blue sm:text-4xl">Escolha o formato para sua operação.</h2>
                <p className="mt-4 text-muted-foreground">Conheça os planos habilitados e escolha a forma de contratação disponível para cada um.</p>
              </div>
              <div className="mt-10 flex flex-wrap items-stretch justify-center gap-5">
                {publicPlans.map((plan) => (
                  <article key={plan.planCode} className="flex w-full min-w-0 flex-col rounded-2xl border border-border bg-white p-6 shadow-sm sm:w-[calc((100%_-_1.25rem)/2)] xl:w-[calc((100%_-_3.75rem)/4)]">
                    <h3 className="break-words text-xl font-semibold text-brand-blue">{plan.productName}</h3>
                    <p className="mt-3 min-h-12 break-words text-sm leading-6 text-muted-foreground">{plan.description}</p>
                    <p className="mt-6 break-words text-2xl font-semibold text-brand-blue">
                      {plan.priceCents > 0 ? formatMoney(plan.priceCents) : "Sob consulta"}
                      {plan.priceCents > 0 && <span className="ml-1 text-sm font-normal text-muted-foreground">{plan.period}</span>}
                    </p>
                    <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-5 text-sm text-foreground">
                      {plan.tokensIncluded > 0 && <li>{plan.tokensIncluded.toLocaleString("pt-BR")} créditos incluídos</li>}
                      {plan.limits.conversationsLimit > 0 && <li>{plan.limits.conversationsLimit.toLocaleString("pt-BR")} conversas por mês</li>}
                      <li>{plan.limits.catalogIncluded ? "Catálogo incluído" : "Catálogo não incluído"}</li>
                    </ul>
                    <a href={plan.priceCents > 0 ? `/checkout?planCode=${encodeURIComponent(plan.planCode)}` : buildWhatsAppLink(`${homeCta.message} Tenho interesse no plano ${plan.productName}.`)} className="mt-7 inline-flex min-h-11 items-center justify-center rounded-md bg-brand-blue px-4 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-blue/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-tiffany-dark focus-visible:ring-offset-2">
                      {plan.priceCents > 0 ? "Assinar plano" : "Falar sobre este plano"}
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <UseCaseGrid tone="white" id="solucoes" eyebrow="Soluções" title="A mesma tecnologia, aplicada ao jeito de cada mercado decidir." items={marketPages} />

        <DifferentiationBlock
          tone="mist"
          eyebrow="Por que ComoFica.ai"
          title="Não é apenas acesso a uma IA. É uma experiência pronta para a operação da sua empresa."
          bullets={[
            "Sem prompts complexos: fluxo configurado para aplicação de produtos e possibilidades.",
            "Sua identidade, nossa assinatura: logo e cores da sua empresa, com a marca ComoFica.ai sempre visível para equipe e clientes finais.",
            "Catálogo opcional: use SKU e preço quando configurados ou comece com uma foto de referência.",
            "Equipe organizada: múltiplos usuários, histórico de gerações, gestão e analytics.",
            "Antes/depois compartilhável: slider e visualização lado a lado para continuar a conversa.",
            "Tecnologia administrada: a ComoFica seleciona e alterna fornecedores para preservar qualidade e continuidade.",
          ]}
          link={{ label: "Comparar com uma assinatura genérica de IA", href: "/plataforma#diferenciais" }}
        />

        <TrustLimits
          tone="white"
          title="Acelera a exploração. Preserva a decisão técnica."
          text="A ComoFica não substitui arquitetos, designers, projetistas, engenheiros, corretores ou vendedores. Ela ajuda esses profissionais a explorar alternativas rapidamente, comunicar possibilidades com clareza e concentrar o trabalho detalhado no que realmente avançará."
        />

        <FaqAccordion tone="mist" id="perguntas" eyebrow="Dúvidas comuns" title="Perguntas frequentes" items={homeFaq} />

        <ContextualCta
          id="demonstracao"
          title="Escolha um caso real. Nós mostramos como pode ficar."
          text="Traga uma imagem, um produto, um imóvel ou um ambiente do seu negócio. Em uma demonstração contextual, você conhece o fluxo, os três canais e as possibilidades para sua operação."
          ctaLabel={homeCta.label}
          ctaHref={buildWhatsAppLink(homeCta.message)}
          microcopy="Sem promessas genéricas. A conversa começa pela realidade da sua empresa."
        />
      </main>

      <SiteFooter />
    </>
  )
}
