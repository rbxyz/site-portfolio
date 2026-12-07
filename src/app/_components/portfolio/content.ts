// Conteúdo da home num lugar só, para editar texto sem mexer em layout.

export const PERFIL = {
  nome: "Ruan Bueno",
  cargo: "Desenvolvedor full-stack",
  local: "Santa Cruz do Sul, RS",
  resumo:
    "Desenvolvo os sistemas internos de uma distribuidora: compras, armazém, logística, marketplace e atendimento. Meu trabalho é entender como a operação funciona e transformar planilha, mensagem solta e retrabalho em software que a equipe usa todo dia.",
} as const;

export const CONTATO = {
  email: "rbcr4z1@gmail.com",
  whatsapp: { label: "+55 51 99736-5697", href: "https://wa.me/5551997365697" },
  linkedin: "https://linkedin.com/in/rbxyz",
  github: "https://github.com/rbxyz",
} as const;

/** Trabalho atual: o que cada sistema resolve para o negócio. */
export const TRABALHO = {
  empresa: "Distribuidora",
  papel: "Desenvolvimento e dados",
  periodo: "2025 — hoje",
  resumo:
    "Sou responsável pelo desenvolvimento dos sistemas internos. Hoje são 10 sistemas em produção sob minha manutenção, usados por compras, armazém, logística, vendas em marketplace e atendimento.",
  numeros: [
    { valor: "10", rotulo: ["Sistemas", "em produção"] },
    { valor: "05", rotulo: ["Áreas", "atendidas"] },
    { valor: "02", rotulo: ["Empresas", "do grupo"] },
  ],
  sistemas: [
    {
      nome: "EzLog",
      area: "Logística",
      texto:
        "Rastreamento das entregas. A versão 2 junta numa base só as implementações que eram separadas para as duas empresas do grupo e prepara o sistema para ser vendido como SaaS.",
    },
    {
      nome: "EzBuy",
      area: "Compras",
      texto:
        "Portal de compras que digitaliza o setor: solicitações, cotações e aprovações centralizadas num único ambiente online.",
    },
    {
      nome: "EzMarket",
      area: "Marketplace",
      texto:
        "Gestão das vendas em marketplace: acompanhamento de custo, análise de Buy Box e BI do canal.",
    },
    {
      nome: "Recebimento",
      area: "Armazém",
      texto:
        "Automação do lançamento das notas de chegada. Os dados alimentam o dashboard do recebimento, com indicadores de produção e capacidade do armazém, e aproximam Compras e Recebimento.",
    },
    {
      nome: "Autozap",
      area: "Atendimento",
      texto: "Automação de mensagens no WhatsApp, hoje na versão 3.",
    },
  ],
  outros:
    "Também mantenho a priorização de pedidos, a gestão de máquinas, a intranet, o Prisma e as integrações com o ERP, que ligam esses sistemas aos dados de toda a empresa.",
  processo:
    "Além dos sistemas, conduzo o plano de melhoria do desenvolvimento: testes e CI/CD com rollback para evitar erro em produção, governança dos repositórios, documentação para os projetos terem continuidade e revisão de permissões de acesso a relatórios e dashboards.",
} as const;

export type Projeto = {
  nome: string;
  ano: string;
  texto: string;
  stack: string;
  /** Ex.: "arquivado", "acesso antecipado". Aparece ao lado do ano. */
  status?: string;
  /** Sem link público: a linha aparece sem seta e sem clique. */
  href?: string;
  /** Texto do link; padrão "Visitar projeto →". */
  cta?: string;
  /** Prévia em /public. `logo` = imagem é um logo preto no branco, exibido invertido. */
  imagem?: { src: string; logo?: boolean };
};

/** Projetos em destaque: linhas grandes com prévia. */
export const PROJETOS: Projeto[] = [
  {
    nome: "Nexus Poker",
    ano: "2026",
    status: "acesso antecipado",
    texto:
      "App desktop que revisa as sessões de pôquer depois do jogo e mostra, em português, quais decisões custaram fichas e quanto. As mãos não saem do PC do jogador.",
    stack: "Go · TypeScript · PostgreSQL · IA",
    href: "https://nexus-poker-lp.vercel.app",
    imagem: { src: "/projetos/nexus-poker.png" },
  },
  {
    nome: "Revender",
    ano: "2026",
    status: "no ar",
    texto:
      "Marketplace B2B que conecta software houses a revendedores: catálogo de oportunidades, candidatura e comissão a cada venda confirmada.",
    stack: "Next.js · tRPC · Drizzle · PostgreSQL",
    href: "https://www.revender.app",
    imagem: { src: "/projetos/revender.png" },
  },
  {
    nome: "WatchTower",
    ano: "2026",
    status: "uso interno",
    texto:
      "Gestão de software house numa cadeia só: lead, orçamento, contrato, cobrança, nota fiscal, boleto e conciliação bancária, com a margem de cada projeto. Dá para operar tudo por IA, via MCP.",
    stack: "Next.js · tRPC · PostgreSQL · MCP",
  },
  {
    nome: "Kaiju",
    ano: "2026",
    status: "em desenvolvimento",
    texto:
      "Métricas de SaaS self-hosted: conecta no banco de produção, sincroniza para um data lake próprio e entrega MRR, churn e retenção em dashboards.",
    stack: "TypeScript · DuckDB · Parquet · Docker",
    href: "/blog/kaiju-as-metricas-do-seu-saas-plugadas-no-seu-banco-5",
    cta: "Ler o post →",
  },
];

/** Outros projetos: grade compacta abaixo dos destaques. */
export const OUTROS_PROJETOS: Projeto[] = [
  {
    nome: "Vantix",
    ano: "2026",
    status: "em desenvolvimento",
    texto:
      "Chat com vários agentes de IA, execução de código em sandbox e voz em tempo real. Tem uma versão para escritórios de contabilidade, com carteira de clientes e conciliação por extrato.",
    stack: "Next.js · Drizzle · AI SDK · Python",
  },
  {
    nome: "AllProtect",
    ano: "2023",
    texto: "Proteção contra golpes e fraudes online, com alertas em tempo real e painel administrativo.",
    stack: "Java · Spring Boot · Firebase",
    href: "https://allprotectapp.allpines.com.br",
    cta: "Abrir o app →",
  },
  {
    nome: "MarcaAI",
    ano: "2025",
    status: "arquivado",
    texto:
      "SaaS para prestadores de serviço: agendamento e atendimento automáticos com Google Agenda, WhatsApp e IA.",
    stack: "Next.js · TypeScript · Drizzle · IA",
  },
  {
    nome: "Ethos",
    ano: "2025",
    status: "arquivado",
    texto: "Projetos, orçamentos, CRM e precificação por valor num só sistema.",
    stack: "Next.js · Prisma · TypeScript",
    href: "https://ethos-theta.vercel.app/",
  },
];

export const STACK: { grupo: string; itens: string }[] = [
  { grupo: "Linguagem e web", itens: "TypeScript, Next.js, Node.js, Prisma" },
  { grupo: "Dados", itens: "PostgreSQL, SQL Server, Power BI, Microsoft Fabric" },
  { grupo: "Automação", itens: "n8n, integrações por API, WhatsApp" },
];
