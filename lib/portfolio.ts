/**
 * Conteúdo do portfólio. Tudo aqui é fato informado pelo Thiago:
 * nada de métrica, depoimento ou caso inventado. Mesma estrutura em PT e EN.
 * Tom: discreto e seguro, pensado para quem decide contratação.
 */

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
    lines: ["Doze anos à frente", "de uma farmácia de grande rede."],
    accent: "Resultado que se repete.",
    lead: "Responsável técnico desde 2014 e finalista entre cerca de 14 mil farmacêuticos no Farmacêutico Notável RD Saúde 2025. Formo equipes, mantenho a operação em conformidade e transformo boas práticas em processo, para que a loja entregue o mesmo padrão em qualquer turno.",
    primary: "Conversar no WhatsApp",
    primaryMsg: "Olá, Thiago! Vi seu site e gostaria de conversar sobre uma oportunidade.",
    secondary: "Ver casos reais",
    badge: "Finalista · Farmacêutico Notável RD Saúde 2025",
    portraitAlt: "Thiago Piola, farmacêutico CRF/SP 58.519",
  },
  proof: [
    { value: 18, prefix: "", suffix: "", label: "anos em farmácia, do hospital ao varejo" },
    { value: 12, prefix: "", suffix: "+", label: "anos como responsável técnico em grande rede" },
    {
      value: 14000,
      prefix: "1/",
      suffix: "",
      label: "finalista no Farmacêutico Notável RD Saúde 2025",
    },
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
  recognition: {
    kicker: "Reconhecimento",
    title: "Finalista entre cerca de 14 mil farmacêuticos.",
    text: "Farmacêutico Notável RD Saúde 2025, um reconhecimento nacional que destaca ética, compromisso e lealdade.",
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
      {
        when: "2025",
        year: "2025",
        role: "Finalista Farmacêutico Notável",
        org: "RD Saúde",
        text: "Entre os finalistas de um reconhecimento que reuniu cerca de 14 mil farmacêuticos.",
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
    lines: ["Twelve years leading", "a major-chain pharmacy."],
    accent: "Results that repeat.",
    lead: "Responsible pharmacist since 2014 and a finalist among about 14,000 pharmacists in the RD Saúde Notable Pharmacist 2025 award. I build teams, keep operations compliant and turn good practice into process, so the store delivers the same standard on every shift.",
    primary: "Chat on WhatsApp",
    primaryMsg: "Hi Thiago! I saw your website and would like to talk about an opportunity.",
    secondary: "See real cases",
    badge: "Finalist · Notable Pharmacist RD Saúde 2025",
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
    { value: 14000, prefix: "1/", suffix: "", label: "finalist, RD Saúde Notable Pharmacist 2025" },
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
  recognition: {
    kicker: "Recognition",
    title: "A finalist among about 14,000 pharmacists.",
    text: "RD Saúde Notable Pharmacist 2025, a national award that highlights ethics, commitment and loyalty.",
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
      {
        when: "2025",
        year: "2025",
        role: "Notable Pharmacist finalist",
        org: "RD Saúde",
        text: "Among the finalists of an award that brought together about 14,000 pharmacists.",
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
