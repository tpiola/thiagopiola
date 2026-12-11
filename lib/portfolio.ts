/**
 * Conteúdo do portfólio (home). Tudo aqui é fato informado pelo Thiago:
 * nada de métrica, depoimento ou caso inventado.
 * Mesma estrutura em PT e EN.
 */

const WA = "5516992333344";
export const wa = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

export const links = {
  linkedin: "https://www.linkedin.com/in/thiago-piolaoficial",
  cv: "https://thiagopiola.notion.site/",
  email: "contato@thiagopiola.com.br",
  crf: "https://www.crfsp.org.br",
  instagram: "https://www.instagram.com/othiagopiolaoficial",
};

const pt = {
  nav: [
    { href: "#atuacao", label: "Atuação" },
    { href: "#trajetoria", label: "Trajetória" },
    { href: "#casos", label: "Casos" },
    { href: "#contato", label: "Contato" },
  ],
  navCta: "WhatsApp",
  navCtaMsg: "Olá, Thiago! Vi seu site e gostaria de conversar.",
  hero: {
    kicker: "Farmacêutico · CRF/SP 58.519 · Franca, SP",
    lines: ["Entre a receita e o paciente,", "o tratamento se perde."],
    accent: "Eu trabalho nesse intervalo.",
    lead: "Farmacêutico responsável técnico em grande rede há mais de 12 anos, com início na farmácia hospitalar em 2008. Treino equipes, mantenho a operação em conformidade e transformo orientação técnica em resultado no balcão.",
    primary: "Conversar no WhatsApp",
    primaryMsg: "Olá, Thiago! Vi seu site e gostaria de conversar sobre uma oportunidade.",
    secondary: "Ver trajetória",
    badge: "Finalista · Farmacêutico Notável RD Saúde 2025",
    portraitAlt: "Thiago Piola, farmacêutico CRF/SP 58.519",
    scroll: "Role",
  },
  proof: [
    { value: "12+", label: "anos como RT em grande rede" },
    { value: "1/14.000", label: "finalista Farmacêutico Notável RD Saúde 2025" },
    { value: "2008", label: "início na farmácia hospitalar" },
    { value: "2", label: "MBAs em gestão concluídos" },
  ],
  pillars: {
    kicker: "Para drogarias e redes",
    title: "Operação que sustenta indicador.",
    lead: "Para donos, gestores e farmacêuticos que precisam de equipe preparada e processo que funcione no pico do movimento.",
    items: [
      {
        n: "01",
        title: "Conformidade sem susto",
        text: "Boas Práticas Farmacêuticas, controle especial e documentação em dia para atravessar qualquer auditoria.",
        tags: ["RDC 44/2009", "Portaria 344/98", "Auditoria interna"],
      },
      {
        n: "02",
        title: "Equipe que orienta e vende com ética",
        text: "Treinamento técnico e de atendimento para balconistas e farmacêuticos, com protocolo comum para o balcão.",
        tags: ["Atendimento consultivo", "Manuais", "Liderança"],
      },
      {
        n: "03",
        title: "Leitura da operação",
        text: "Rotina, escala, indicadores, ruptura e mix lidos com dado, não com impressão. Mais acompanhamento pós-dispensação e fidelização.",
        tags: ["Indicadores", "Mix e ruptura", "Pós-dispensação"],
      },
    ],
  },
  journey: {
    kicker: "Trajetória",
    title: "De 2008 até hoje, sempre perto do paciente.",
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
    kicker: "Casos",
    title: "Problemas reais de loja, resolvidos com método.",
    labels: { found: "O que encontrei", action: "O que fiz", outcome: "Resultado" },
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
    kicker: "Contato",
    title: "Vamos conversar.",
    lead: "Escolha o assunto e a conversa já começa no WhatsApp. Resposta pessoal, sem robô.",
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
    or: "ou",
    email: "E-mail",
    linkedin: "LinkedIn",
    cv: "Currículo completo",
    notice: "Por favor, não envie exames, receitas ou outros dados de saúde por aqui.",
  },
  footer: {
    line: "Farmacêutico CRF/SP 58.519 · Franca, SP",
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
    { href: "#atuacao", label: "Expertise" },
    { href: "#trajetoria", label: "Career" },
    { href: "#casos", label: "Cases" },
    { href: "#contato", label: "Contact" },
  ],
  navCta: "WhatsApp",
  navCtaMsg: "Hi Thiago! I saw your website and would like to talk.",
  hero: {
    kicker: "Pharmacist · CRF/SP 58.519 · Franca, Brazil",
    lines: ["Between the prescription and the patient,", "treatment gets lost."],
    accent: "That gap is where I work.",
    lead: "Responsible pharmacist at a major retail chain for over 12 years, starting in hospital pharmacy in 2008. I train teams, keep operations compliant and turn technical guidance into results at the counter.",
    primary: "Chat on WhatsApp",
    primaryMsg: "Hi Thiago! I saw your website and would like to talk about an opportunity.",
    secondary: "See career",
    badge: "Finalist · Notable Pharmacist RD Saúde 2025",
    portraitAlt: "Thiago Piola, pharmacist CRF/SP 58.519",
    scroll: "Scroll",
  },
  proof: [
    { value: "12+", label: "years as responsible pharmacist at a major chain" },
    { value: "1/14,000", label: "finalist, Notable Pharmacist RD Saúde 2025" },
    { value: "2008", label: "started in hospital pharmacy" },
    { value: "2", label: "MBAs in management completed" },
  ],
  pillars: {
    kicker: "For drugstores and chains",
    title: "Operations that hold the numbers.",
    lead: "For owners, managers and pharmacists who need a prepared team and processes that work at peak hours.",
    items: [
      {
        n: "01",
        title: "Compliance without surprises",
        text: "Good Pharmacy Practices, controlled substances and documentation in order to pass any audit.",
        tags: ["RDC 44/2009", "Ordinance 344/98", "Internal audit"],
      },
      {
        n: "02",
        title: "A team that advises and sells ethically",
        text: "Technical and service training for clerks and pharmacists, with one shared protocol for the counter.",
        tags: ["Consultative service", "Manuals", "Leadership"],
      },
      {
        n: "03",
        title: "Reading the operation",
        text: "Routine, scheduling, KPIs, stock-outs and mix read with data, not impressions. Plus post-dispensing follow-up and loyalty.",
        tags: ["KPIs", "Mix and stock-outs", "Follow-up"],
      },
    ],
  },
  journey: {
    kicker: "Career",
    title: "From 2008 to today, always close to the patient.",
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
    kicker: "Cases",
    title: "Real store problems, solved with method.",
    labels: { found: "What I found", action: "What I did", outcome: "Outcome" },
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
    kicker: "Contact",
    title: "Let's talk.",
    lead: "Pick a topic and the conversation starts on WhatsApp. Personal reply, no bots.",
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
    or: "or",
    email: "Email",
    linkedin: "LinkedIn",
    cv: "Full résumé",
    notice: "Please don't send exams, prescriptions or other health data here.",
  },
  footer: {
    line: "Pharmacist CRF/SP 58.519 · Franca, Brazil",
    crf: "Check CRF-SP",
    privacy: "Privacy",
    rights: "All rights reserved.",
    top: "Back to top",
  },
  lang: "PT",
  langLabel: "Mudar para português",
};

export const copy = { pt, en };
