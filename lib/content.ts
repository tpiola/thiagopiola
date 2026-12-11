/**
 * Fonte única de verdade (SSOT) do site: todo texto, link, serviço e item da trajetória.
 * Tudo aqui é fato informado pelo Thiago: nada de métrica, depoimento ou caso inventado.
 * PT e EN com a mesma estrutura.
 */

const whatsappText = encodeURIComponent("Olá, tudo bem? Meu nome é");

const whatsappTextEn = encodeURIComponent("Hi, how are you? My name is");

export const site = {
  name: "Thiago Biasoli Garcia Piola",
  shortName: "Thiago Piola",
  credential: "Farmacêutico CRF/SP 58.519",
  credentialEn: "Pharmacist CRF/SP 58.519",
  location: "Franca, SP, Brasil",
  locationEn: "Franca, SP, Brazil",
  geo: { locality: "Franca", region: "SP", country: "BR" },
  phone: "(16) 99233-3344",
  phoneHref: "tel:5516992333344",
  email: "contato@thiagopiola.com.br",
  whatsapp: `https://wa.me/5516992333344?text=${whatsappText}`,
  whatsappEn: `https://wa.me/5516992333344?text=${whatsappTextEn}`,
  linkedin: "https://www.linkedin.com/in/thiago-piolaoficial",
  x: "https://x.com/thiago_piola",
  crfConsultaUrl: "https://www.crfsp.org.br",
  cvUrl: "https://thiagopiola.notion.site/",
  cvLabel: "Ver Currículo",
  cvLabelEn: "View Resume",
  description:
    "Farmacêutico com atuação técnico-comercial em saúde — operação farmacêutica, hospitalar, treinamento, vendas consultivas e tecnologia.",
  descriptionEn:
    "Pharmacist with technical-commercial expertise in healthcare — pharmaceutical and hospital operations, training, consultative sales and technology.",
  url: "https://thiagopiola.com.br",
  reidasvendas: "https://reidasvendas.com.br",
  saudegpt: "https://saudegpt.vercel.app",
  thiagolab: "https://thiago-lab.vercel.app",
  facebook: "https://www.facebook.com/thiagoopiolaoficial",
  instagram: "https://www.instagram.com/othiagopiolaoficial",
  github: "https://github.com/tpiola",
  tiktok: "https://www.tiktok.com/@tpiola",
  telegram: "https://t.me/m/pGzbdmS2ZWRh",
  reddit: "https://www.reddit.com/user/Mental_Individual641/",
} as const;

/* ─── Dados estruturados (Schema.org em components/JsonLd.tsx) ─── */

export const trajetoria = {
  title: "Trajetória",
  titleEn: "Career Journey",
  lead: "Experiência verificável em ambientes de alta exigência. Resultado, segurança regulatória e crescimento sustentável.",
  leadEn:
    "Verifiable experience in high-demand environments. Results, regulatory safety and sustainable growth.",
  career: [
    {
      company: "Operação Farmacêutica e Varejo de Saúde",
      companyEn: "Pharmaceutical Operations & Health Retail",
      period: "Atual",
      periodEn: "Current",
      role: "Farmacêutico RT",
      roleEn: "Pharmacist RT",
      desc: "Experiência em atendimento farmacêutico, orientação, vendas consultivas, indicadores e treinamento de equipes.",
      descEn:
        "Experience in pharmaceutical care, counseling, consultative sales, KPIs and team training.",
      impacts: ["Treinamento de equipe com compliance CRF/SP e foco em resultado comercial"],
      impactsEn: ["Team training with CRF/SP compliance and focus on commercial results"],
    },
    {
      company: "Drogaria Americana",
      companyEn: "Drogaria Americana",
      period: "2013–2014",
      periodEn: "2013–2014",
      role: "Farmacêutico RT",
      roleEn: "Pharmacist RT",
      desc: "Operação, atendimento e gestão de rotina técnica",
      descEn: "Operations, customer service and technical routine management",
      impacts: [
        "Gestão de rotina técnica e indicadores operacionais",
        "Atendimento e dispensação com conformidade regulatória",
      ],
      impactsEn: [
        "Technical routine management and operational KPIs",
        "Customer service and dispensing with regulatory compliance",
      ],
    },
    {
      company: "Farma Cruz",
      companyEn: "Farma Cruz",
      period: "2012–2013",
      periodEn: "2012–2013",
      role: "Farmacêutico RT",
      roleEn: "Pharmacist RT",
      desc: "Compliance documental e rotina técnica",
      descEn: "Document compliance and technical routine",
      impacts: [
        "Controle documental e conformidade ANVISA",
        "Padronização de processos de dispensação",
      ],
      impactsEn: [
        "Document control and ANVISA compliance",
        "Standardization of dispensing processes",
      ],
    },
    {
      company: "Hospital Unimed",
      companyEn: "Hospital Unimed",
      period: "2008–2011",
      periodEn: "2008–2011",
      role: "Aux. de Farmácia",
      roleEn: "Pharmacy Assistant",
      desc: "Farmácia hospitalar — vivência com médicos, prescrições, equipe multiprofissional, fluxos assistenciais e logística de medicamentos.",
      descEn:
        "Hospital pharmacy — experience with physicians, prescriptions, multidisciplinary teams, care flows and medication logistics.",
      impacts: [
        "Comunicação técnica com profissionais da saúde",
        "Logística de medicamentos e rastreabilidade em ambiente hospitalar",
        "Contato direto com prescrições e equipe multiprofissional",
      ],
      impactsEn: [
        "Technical communication with healthcare professionals",
        "Medication logistics and traceability in hospital environment",
        "Direct contact with prescriptions and multidisciplinary team",
      ],
    },
  ],
  education: [
    {
      course: "Pós-graduação em Engenharia de IA",
      courseEn: "Postgraduate in AI Engineering",
      status: "Em andamento",
      statusEn: "In progress",
    },
    {
      course: "GEAR/Google — IA e Agentes Inteligentes",
      courseEn: "GEAR/Google — AI and Intelligent Agents",
      status: "Concluído",
      statusEn: "Completed",
    },
    {
      course: "MBA em Gestão Empresarial",
      courseEn: "MBA in Business Management",
      status: "Concluído",
      statusEn: "Completed",
    },
    {
      course: "MBA em Gestão Estratégica",
      courseEn: "MBA in Strategic Management",
      status: "Concluído",
      statusEn: "Completed",
    },
    {
      course: "Farmácia — UNIFRAN",
      courseEn: "Pharmacy — UNIFRAN",
      status: "Concluído",
      statusEn: "Completed",
    },
  ],
} as const;

/* ═════════ Portfólio: navegação, páginas e textos PT/EN ═════════ */

const WA = "5516992333344";
export const wa = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

export const links = {
  linkedin: "https://www.linkedin.com/in/thiago-piolaoficial",
  cv: "https://thiagopiola.notion.site/",
  email: "contato@thiagopiola.com.br",
  phone: "(16) 99233-3344",
  crf: "https://www.crfsp.org.br",
};

/** Redes sociais (mesmos perfis do site anterior). */
export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/thiago-piolaoficial", pro: true },
  { label: "Currículo · Notion", href: "https://thiagopiola.notion.site/", pro: true },
  {
    label: "Google Developers",
    href: "https://me.developers.google.com/u/105476544026751993130",
    pro: true,
  },
  { label: "GitHub", href: "https://github.com/tpiola", pro: true },
  { label: "X", href: "https://x.com/thiago_piola", pro: true },
  { label: "Instagram", href: "https://www.instagram.com/othiagopiolaoficial", pro: false },
  { label: "Facebook", href: "https://www.facebook.com/thiagoopiolaoficial", pro: false },
  { label: "TikTok", href: "https://www.tiktok.com/@tpiola", pro: false },
  { label: "Telegram", href: "https://t.me/m/pGzbdmS2ZWRh", pro: false },
] as const;

const pt = {
  nav: [
    { href: "/atuacao", label: "Atuação" },
    { href: "/trajetoria", label: "Trajetória" },
    { href: "/casos", label: "Casos" },
    { href: "/contato", label: "Contato" },
  ],
  navCta: "WhatsApp",
  navCtaMsg: "Olá, Thiago! Vi seu site e gostaria de conversar.",
  menu: { open: "Abrir menu", close: "Fechar menu", home: "Início" },
  hero: {
    kicker: "Farmacêutico · CRF/SP 58.519 · Franca, SP",
    lines: ["Especialista em operação", "farmacêutica de alta demanda."],
    accent: "Do plano à execução.",
    lead: "Mais de 12 anos como responsável técnico em grande rede e 18 anos em farmácia, do hospital ao varejo. Levo para a loja vendas consultivas, gestão de pessoas, gestão de projetos e execução: equipe preparada, operação em conformidade e processo que se sustenta em qualquer turno.",
    skills: ["Vendas", "Gestão de pessoas", "Gestão de projetos", "Execução"],
    primary: "Conversar no WhatsApp",
    primaryMsg: "Olá, Thiago! Vi seu site e gostaria de conversar sobre uma oportunidade.",
    secondary: "Ver casos reais",
    badge: "Responsável técnico em grande rede desde 2014",
    portraitAlt: "Thiago Piola, farmacêutico CRF/SP 58.519",
  },
  proof: [
    { value: 18, prefix: "", suffix: "", label: "anos em farmácia, do hospital ao varejo" },
    { value: 12, prefix: "", suffix: "+", label: "anos como responsável técnico em grande rede" },
    { value: 3, prefix: "", suffix: "", label: "farmácias como responsável técnico" },
    { value: 2, prefix: "", suffix: "", label: "MBAs em gestão concluídos" },
  ],
  manifesto:
    "Indicador bom não nasce no fim do mês. Nasce no balcão, em cada atendimento bem orientado e em cada processo que a equipe executa sem precisar ser lembrada. É aí que eu trabalho.",
  value: {
    kicker: "O que chega junto",
    title: "Três frentes em que uma farmácia ganha ou perde.",
    items: [
      {
        n: "01",
        title: "Conformidade que não depende de sorte",
        text: "Boas Práticas, controle especial e documentação organizados para atravessar fiscalização e auditoria sem sobressalto.",
        tags: ["RDC 44/2009", "Portaria 344/98", "Auditoria interna"],
      },
      {
        n: "02",
        title: "Equipe que orienta e vende com ética",
        text: "Treinamento técnico e de atendimento com um protocolo comum: o paciente sai orientado e a loja vende melhor, sem empurrar.",
        tags: ["Atendimento consultivo", "Manuais", "Liderança"],
      },
      {
        n: "03",
        title: "Processo que vira indicador",
        text: "Rotina, escala, ruptura e mix lidos com dado. O que funciona vira padrão e passa a ser acompanhado por colaborador.",
        tags: ["Indicadores", "Mix e ruptura", "Pós-dispensação"],
      },
    ],
  },
  expertise: {
    kicker: "Especialidade",
    title: "Quatro competências, uma operação que funciona.",
    items: [
      {
        title: "Vendas",
        text: "Atendimento consultivo com ética: o paciente sai orientado e a loja vende melhor, sem empurrar. Leitura de preço, mix e ruptura.",
      },
      {
        title: "Gestão de pessoas",
        text: "Formação contínua da equipe, manual de atendimento e acompanhamento individual por indicador.",
      },
      {
        title: "Gestão de projetos",
        text: "Do diagnóstico ao padrão: programa de pós-dispensação, etiquetas para termolábeis e comparativo competitivo de 174 itens.",
      },
      {
        title: "Execução",
        text: "Processo que roda no pico do movimento, com painel diário e conformidade sanitária em dia.",
      },
    ],
  },
  explore: {
    kicker: "Continue",
    items: [
      { href: "/atuacao", title: "Atuação", text: "Conformidade, equipe e operação" },
      { href: "/trajetoria", title: "Trajetória", text: "De 2008 até hoje" },
      { href: "/casos", title: "Casos", text: "Problemas reais, resolvidos com método" },
      { href: "/contato", title: "Contato", text: "WhatsApp, e-mail e redes" },
    ],
  },
  cta: {
    title: "Uma conversa de 15 minutos diz mais que um currículo.",
    button: "Marcar uma conversa",
    msg: "Olá, Thiago! Gostaria de marcar uma conversa rápida com você.",
    secondary: "Currículo completo",
  },
  next: "Próxima página",
  pages: {
    atuacao: {
      kicker: "Atuação",
      title: "Onde eu gero resultado.",
      lead: "Para drogarias e redes que precisam de equipe preparada, operação em conformidade e processo que funcione no pico do movimento.",
    },
    trajetoria: {
      kicker: "Trajetória",
      title: "De 2008 até hoje, sempre perto do paciente.",
      lead: "Do hospital ao varejo, cada etapa somou uma camada: prescrição, conformidade, gestão de equipe e resultado comercial.",
    },
    casos: {
      kicker: "Casos",
      title: "Problemas reais de loja, resolvidos com método.",
      lead: "Quatro situações do dia a dia de uma farmácia de grande movimento: o que encontrei, o que fiz e o que ficou como padrão.",
    },
    contato: {
      kicker: "Contato",
      title: "Vamos conversar.",
      lead: "Escolha o assunto e a conversa já começa no WhatsApp. Resposta pessoal, sem robô.",
    },
  },
  journey: {
    hint: "Role para avançar",
    steps: [
      {
        when: "2008 — 2011",
        year: "2008",
        role: "Auxiliar de Farmácia Hospitalar",
        org: "Hospital Unimed",
        text: "Análise de prescrições, equipe multiprofissional, fluxos assistenciais, logística e rastreabilidade de medicamentos.",
      },
      {
        when: "2012 — 2013",
        year: "2012",
        role: "Farmacêutico Responsável Técnico",
        org: "Farma Cruz",
        text: "Conformidade documental junto à ANVISA e padronização dos processos de dispensação.",
      },
      {
        when: "2013 — 2014",
        year: "2013",
        role: "Farmacêutico Responsável Técnico",
        org: "Drogaria Americana",
        text: "Gestão da rotina técnica, indicadores operacionais e dispensação em conformidade regulatória.",
      },
      {
        when: "2014 — hoje",
        year: "2014",
        role: "Farmacêutico Responsável Técnico",
        org: "Grande rede de varejo farmacêutico · Franca/SP",
        text: "Responsabilidade técnica, gestão de pessoas e processos, controle especial, serviços farmacêuticos, indicadores e formação contínua da equipe.",
      },
    ],
    educationTitle: "Formação",
    education: [
      ["Farmácia · UNIFRAN", "Graduação"],
      ["MBA em Gestão Empresarial", "Concluído"],
      ["MBA em Gestão Estratégica", "Concluído"],
      ["Google GEAR · IA e Agentes Inteligentes", "Concluído"],
      ["Pós-graduação em Engenharia de IA", "Em curso"],
    ],
  },
  cases: {
    labels: { found: "O que encontrei", action: "O que fiz", outcome: "O que ficou" },
    items: [
      {
        tag: "Adesão · Segurança do paciente",
        title: "Programa de acompanhamento pós-dispensação",
        found:
          "O contato com o paciente dependia de ficha de papel e da memória da equipe. Não havia registro de melhora, abandono ou reação adversa.",
        action:
          "Sistema digital com registro em até 40 segundos no balcão, mensagens por motivo (serviço farmacêutico, MIP, psicotrópicos, agonistas de GLP-1) e pendências que passam sozinhas para o dia seguinte.",
        outcome:
          "Operação dimensionada para 2.000 acompanhamentos por mês, com painel diário de execução por colaborador.",
      },
      {
        tag: "Dispensação · Conservação",
        title: "Orientação padronizada para suspensões e termolábeis",
        found:
          "Suspensões antibióticas e produtos refrigerados saíam do balcão sem orientação escrita de preparo, horários e estabilidade após aberto.",
        action:
          "Etiquetas para 9 suspensões antibióticas e 13 produtos refrigerados, incluindo agonistas de GLP-1, com prazo pós-primeiro uso, cartão de horários e alerta de excipientes.",
        outcome: "Orientação por escrito no ato da dispensação, igual para toda a equipe.",
      },
      {
        tag: "Inteligência de PDV",
        title: "Leitura competitiva de preço e mix",
        found:
          "Concorrência local com tabloide agressivo e nenhuma leitura objetiva de onde a loja perdia na comparação.",
        action:
          "Comparativo de 174 itens de tabloide, 113 com equivalente direto, ranqueados pela diferença de preço e por categoria.",
        outcome: "Lista priorizada para ajuste de mix, estoque e comunicação de loja.",
      },
      {
        tag: "Gestão de equipe",
        title: "Formação e gestão da equipe de loja",
        found:
          "Atendimento rápido demais perde o paciente; lento demais derruba a satisfação. Faltava um protocolo comum entre os dois extremos.",
        action:
          "Manual de atendimento consultivo com exemplos por categoria, pontos cegos do balcão e tempo de atendimento, mais painel de equipe com indicadores e escala.",
        outcome: "Material aplicado na rotina, com acompanhamento individual por indicador.",
      },
    ],
  },
  skills: {
    kicker: "Competências",
    title: "O que levo para a sua operação.",
    groups: [
      {
        kicker: "Regulatório",
        title: "Qualidade e conformidade",
        chips: [
          "Boas Práticas · RDC 44/2009",
          "Controle especial · Portaria 344/98",
          "Documentação técnica",
          "Auditoria interna",
          "Responsabilidade técnica",
        ],
      },
      {
        kicker: "Clínico",
        title: "Cuidado e segurança do paciente",
        chips: [
          "Adesão ao tratamento",
          "Serviços farmacêuticos",
          "Pós-dispensação",
          "Reações adversas",
          "Termolábeis e GLP-1",
          "Farmácia hospitalar",
        ],
      },
      {
        kicker: "Canal",
        title: "Ponto de venda e negócio",
        chips: [
          "Execução no PDV",
          "Mix, ruptura e estoque",
          "Preço competitivo",
          "Atendimento consultivo",
          "Relacionamento com prescritores",
          "Indicadores",
        ],
      },
      {
        kicker: "Educação",
        title: "Treinamento e comunicação",
        chips: [
          "Treinamento técnico",
          "Manuais e protocolos",
          "Comunicação para leigos",
          "Liderança em alta demanda",
        ],
      },
      {
        kicker: "Tecnologia",
        title: "Dados e automação a serviço da loja",
        chips: [
          "Dashboards de KPI",
          "Excel e Google Sheets avançado",
          "Automação",
          "IA aplicada à rotina",
        ],
      },
    ],
  },
  industry: {
    kicker: "Também para indústria e distribuição",
    title: "O ponto de venda, contado por quem está nele.",
    lead: "Para laboratórios, distribuidores e healthtechs que precisam que o portfólio seja entendido, lembrado e indicado no balcão.",
    items: [
      [
        "Treinamento de canal",
        "Portfólio explicado para balconistas e farmacêuticos, com casos reais de balcão.",
      ],
      [
        "Suporte ao paciente",
        "Fluxo de acompanhamento, mensagens e indicadores, a partir de um programa já operado em loja.",
      ],
      ["Leitura de PDV", "Exposição, indicação, ruptura e objeções reais da equipe e do paciente."],
      [
        "Conteúdo técnico",
        "Materiais, aulas e roteiros revisados com critério técnico e regulatório.",
      ],
    ],
  },
  contact: {
    intentsTitle: "Sobre o que vamos falar?",
    intents: [
      {
        label: "Vaga de RT ou gestão",
        msg: "Olá, Thiago! Gostaria de conversar sobre uma vaga de farmacêutico RT / gestão.",
      },
      {
        label: "Treinamento de equipe",
        msg: "Olá, Thiago! Gostaria de conversar sobre treinamento para a equipe da minha farmácia.",
      },
      {
        label: "Indústria e distribuição",
        msg: "Olá, Thiago! Gostaria de conversar sobre um projeto com a indústria / distribuição.",
      },
    ],
    direct: "Direto",
    whatsapp: "WhatsApp",
    email: "E-mail",
    socialsTitle: "Redes",
    notice: "Por favor, não envie exames, receitas ou outros dados de saúde por aqui.",
  },
  footer: {
    line: "Farmacêutico CRF/SP 58.519 · Franca, SP",
    pages: "Páginas",
    socials: "Redes",
    contact: "Contato",
    crf: "Consultar CRF-SP",
    privacy: "Privacidade",
    rights: "Todos os direitos reservados.",
    top: "Voltar ao topo",
  },
  lang: "EN",
  langLabel: "Switch to English",
};

export type Copy = typeof pt;

const en: Copy = {
  nav: [
    { href: "/atuacao", label: "Expertise" },
    { href: "/trajetoria", label: "Career" },
    { href: "/casos", label: "Cases" },
    { href: "/contato", label: "Contact" },
  ],
  navCta: "WhatsApp",
  navCtaMsg: "Hi Thiago! I saw your website and would like to talk.",
  menu: { open: "Open menu", close: "Close menu", home: "Home" },
  hero: {
    kicker: "Pharmacist · CRF/SP 58.519 · Franca, Brazil",
    lines: ["Expert in high-demand", "pharmacy operations."],
    accent: "From plan to execution.",
    lead: "Over 12 years as responsible pharmacist at a major chain and 18 years in pharmacy, from hospital to retail. I bring consultative sales, people management, project management and execution to the store: a prepared team, compliant operations and processes that hold on every shift.",
    skills: ["Sales", "People management", "Project management", "Execution"],
    primary: "Chat on WhatsApp",
    primaryMsg: "Hi Thiago! I saw your website and would like to talk about an opportunity.",
    secondary: "See real cases",
    badge: "Responsible pharmacist at a major chain since 2014",
    portraitAlt: "Thiago Piola, pharmacist CRF/SP 58.519",
  },
  proof: [
    { value: 18, prefix: "", suffix: "", label: "years in pharmacy, from hospital to retail" },
    {
      value: 12,
      prefix: "",
      suffix: "+",
      label: "years as responsible pharmacist at a major chain",
    },
    { value: 3, prefix: "", suffix: "", label: "pharmacies as responsible pharmacist" },
    { value: 2, prefix: "", suffix: "", label: "MBAs in management completed" },
  ],
  manifesto:
    "Good numbers aren't made at the end of the month. They're made at the counter, in every well-guided patient and every process the team runs without being reminded. That's where I work.",
  value: {
    kicker: "What comes with me",
    title: "Three fronts where a pharmacy wins or loses.",
    items: [
      {
        n: "01",
        title: "Compliance that doesn't rely on luck",
        text: "Good Practices, controlled substances and documentation organized to get through inspections and audits without surprises.",
        tags: ["RDC 44/2009", "Ordinance 344/98", "Internal audit"],
      },
      {
        n: "02",
        title: "A team that advises and sells ethically",
        text: "Technical and service training with one shared protocol: patients leave well informed and the store sells better, without pushing.",
        tags: ["Consultative service", "Manuals", "Leadership"],
      },
      {
        n: "03",
        title: "Process that becomes a KPI",
        text: "Routine, scheduling, stock-outs and mix read with data. What works becomes standard and is tracked per team member.",
        tags: ["KPIs", "Mix and stock-outs", "Follow-up"],
      },
    ],
  },
  expertise: {
    kicker: "Expertise",
    title: "Four skills, one operation that works.",
    items: [
      {
        title: "Sales",
        text: "Ethical consultative service: patients leave well informed and the store sells better, without pushing. Price, mix and stock-out reading.",
      },
      {
        title: "People management",
        text: "Ongoing team training, a service manual and individual follow-up by KPI.",
      },
      {
        title: "Project management",
        text: "From diagnosis to standard: post-dispensing program, cold-chain labels and a 174-item competitive comparison.",
      },
      {
        title: "Execution",
        text: "Processes that run at peak hours, with a daily panel and health compliance in order.",
      },
    ],
  },
  explore: {
    kicker: "Continue",
    items: [
      { href: "/atuacao", title: "Expertise", text: "Compliance, team and operations" },
      { href: "/trajetoria", title: "Career", text: "From 2008 to today" },
      { href: "/casos", title: "Cases", text: "Real problems, solved with method" },
      { href: "/contato", title: "Contact", text: "WhatsApp, email and social" },
    ],
  },
  cta: {
    title: "A 15-minute conversation says more than a résumé.",
    button: "Book a conversation",
    msg: "Hi Thiago! I'd like to book a quick conversation with you.",
    secondary: "Full résumé",
  },
  next: "Next page",
  pages: {
    atuacao: {
      kicker: "Expertise",
      title: "Where I create results.",
      lead: "For drugstores and chains that need a prepared team, compliant operations and processes that work at peak hours.",
    },
    trajetoria: {
      kicker: "Career",
      title: "From 2008 to today, always close to the patient.",
      lead: "From hospital to retail, each stage added a layer: prescriptions, compliance, team management and commercial results.",
    },
    casos: {
      kicker: "Cases",
      title: "Real store problems, solved with method.",
      lead: "Four everyday situations in a busy pharmacy: what I found, what I did and what became standard.",
    },
    contato: {
      kicker: "Contact",
      title: "Let's talk.",
      lead: "Pick a topic and the conversation starts on WhatsApp. Personal reply, no bots.",
    },
  },
  journey: {
    hint: "Scroll to move forward",
    steps: [
      {
        when: "2008 — 2011",
        year: "2008",
        role: "Hospital Pharmacy Assistant",
        org: "Hospital Unimed",
        text: "Prescription review, multidisciplinary team, care flows, medication logistics and traceability.",
      },
      {
        when: "2012 — 2013",
        year: "2012",
        role: "Responsible Pharmacist",
        org: "Farma Cruz",
        text: "Document compliance with ANVISA and standardized dispensing processes.",
      },
      {
        when: "2013 — 2014",
        year: "2013",
        role: "Responsible Pharmacist",
        org: "Drogaria Americana",
        text: "Technical routine management, operational KPIs and compliant dispensing.",
      },
      {
        when: "2014 — today",
        year: "2014",
        role: "Responsible Pharmacist",
        org: "Major pharmacy retail chain · Franca, Brazil",
        text: "Technical responsibility, people and process management, controlled substances, pharmacy services, KPIs and ongoing team training.",
      },
    ],
    educationTitle: "Education",
    education: [
      ["Pharmacy · UNIFRAN", "Degree"],
      ["MBA in Business Management", "Completed"],
      ["MBA in Strategic Management", "Completed"],
      ["Google GEAR · AI and Intelligent Agents", "Completed"],
      ["Postgraduate in AI Engineering", "In progress"],
    ],
  },
  cases: {
    labels: { found: "What I found", action: "What I did", outcome: "What stayed" },
    items: [
      {
        tag: "Adherence · Patient safety",
        title: "Post-dispensing follow-up program",
        found:
          "Patient contact depended on paper forms and the team's memory. There was no record of improvement, dropout or adverse reactions.",
        action:
          "Digital system with check-in in under 40 seconds at the counter, messages by reason (pharmacy service, OTC, psychotropics, GLP-1 agonists) and pending items that roll to the next day automatically.",
        outcome:
          "Operation sized for 2,000 follow-ups per month, with a daily execution panel per team member.",
      },
      {
        tag: "Dispensing · Storage",
        title: "Standard guidance for suspensions and cold-chain products",
        found:
          "Antibiotic suspensions and refrigerated products left the counter without written guidance on preparation, schedule and stability after opening.",
        action:
          "Labels for 9 antibiotic suspensions and 13 refrigerated products, including GLP-1 agonists, with in-use shelf life, a dosing card and excipient alerts.",
        outcome: "Written guidance at the moment of dispensing, the same for the whole team.",
      },
      {
        tag: "Point-of-sale intelligence",
        title: "Competitive price and mix reading",
        found:
          "Local competitors with aggressive flyers and no objective view of where the store was losing.",
        action:
          "Comparison of 174 flyer items, 113 with a direct equivalent, ranked by price gap and by category.",
        outcome: "A prioritized list to adjust mix, stock and in-store communication.",
      },
      {
        tag: "Team management",
        title: "Store team training and management",
        found:
          "Service that is too fast loses the patient; too slow hurts satisfaction. There was no shared protocol between the two.",
        action:
          "Consultative service manual with examples by category, counter blind spots and service time, plus a team panel with KPIs and schedule.",
        outcome: "Material used in daily routine, with individual follow-up by KPI.",
      },
    ],
  },
  skills: {
    kicker: "Skills",
    title: "What I bring to your operation.",
    groups: [
      {
        kicker: "Regulatory",
        title: "Quality and compliance",
        chips: [
          "Good Practices · RDC 44/2009",
          "Controlled substances · 344/98",
          "Technical documentation",
          "Internal audit",
          "Technical responsibility",
        ],
      },
      {
        kicker: "Clinical",
        title: "Patient care and safety",
        chips: [
          "Treatment adherence",
          "Pharmacy services",
          "Post-dispensing follow-up",
          "Adverse reactions",
          "Cold chain and GLP-1",
          "Hospital pharmacy",
        ],
      },
      {
        kicker: "Channel",
        title: "Point of sale and business",
        chips: [
          "POS execution",
          "Mix, stock-outs and inventory",
          "Competitive pricing",
          "Consultative service",
          "Prescriber relations",
          "KPIs",
        ],
      },
      {
        kicker: "Education",
        title: "Training and communication",
        chips: [
          "Technical training",
          "Manuals and protocols",
          "Plain-language communication",
          "Leadership under pressure",
        ],
      },
      {
        kicker: "Technology",
        title: "Data and automation for the store",
        chips: [
          "KPI dashboards",
          "Advanced Excel and Google Sheets",
          "Automation",
          "AI in daily routine",
        ],
      },
    ],
  },
  industry: {
    kicker: "Also for industry and distribution",
    title: "The point of sale, told by someone inside it.",
    lead: "For labs, distributors and healthtechs that need their portfolio understood, remembered and recommended at the counter.",
    items: [
      [
        "Channel training",
        "Portfolio explained to clerks and pharmacists, with real counter cases.",
      ],
      [
        "Patient support",
        "Follow-up flow, messages and KPIs, based on a program already run in-store.",
      ],
      [
        "POS reading",
        "Display, recommendation, stock-outs and real objections from team and patients.",
      ],
      [
        "Technical content",
        "Materials, classes and scripts reviewed with technical and regulatory criteria.",
      ],
    ],
  },
  contact: {
    intentsTitle: "What shall we talk about?",
    intents: [
      {
        label: "Pharmacist or management role",
        msg: "Hi Thiago! I'd like to talk about a pharmacist / management role.",
      },
      {
        label: "Team training",
        msg: "Hi Thiago! I'd like to talk about training for my pharmacy team.",
      },
      {
        label: "Industry and distribution",
        msg: "Hi Thiago! I'd like to talk about an industry / distribution project.",
      },
    ],
    direct: "Direct",
    whatsapp: "WhatsApp",
    email: "Email",
    socialsTitle: "Social",
    notice: "Please don't send exams, prescriptions or other health data here.",
  },
  footer: {
    line: "Pharmacist CRF/SP 58.519 · Franca, Brazil",
    pages: "Pages",
    socials: "Social",
    contact: "Contact",
    crf: "Check CRF-SP",
    privacy: "Privacy",
    rights: "All rights reserved.",
    top: "Back to top",
  },
  lang: "PT",
  langLabel: "Mudar para português",
};

export const copy = { pt, en };
