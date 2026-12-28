/** Conteúdo centralizado — perfil profissional
 *  Copy profissional com posicionamento técnico-comercial em saúde.
 *  Tom: factual, direto, baseado em resultados e competências verificáveis.
 *
 *  Cada seção tem versão PT e EN (sufixo En) para i18n.
 */

const whatsappText = encodeURIComponent(
  "Olá, tudo bem? Meu nome é",
);

const whatsappTextEn = encodeURIComponent(
  "Hi, how are you? My name is",
);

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
    "Farmacêutico com 12 anos de varejo farmacêutico: gestão de pessoas, gestão de projetos, execução e conformidade sanitária.",
  descriptionEn:
    "Pharmacist with 12 years in pharmaceutical retail: people management, project management, execution and health compliance.",
  url: "https://thiagopiola.com.br",
  reidasvendas: "https://reidasvendas.com.br",
  saudegpt: "https://saudegpt.vercel.app",
  thiagolab: "https://thiago-lab.vercel.app",
  facebook: "https://www.facebook.com/thiagoopiolaoficial",
  instagram: "https://www.instagram.com/othiagopiolaoficial",
  github: "https://github.com/tpiola",
  tiktok: "https://www.tiktok.com/@tpiola",
  telegram: "https://t.me/m/pGzbdmS2ZWRh",
} as const;

export const footerTagline =
  "Farmacêutico CRF/SP 58.519 — Especialista em operação de varejo farmacêutico.";
export const footerTaglineEn =
  "Pharmacist CRF/SP 58.519 — Expert in pharmaceutical retail operations.";

export const socialLinks = [
  { href: "https://github.com/tpiola", label: "GitHub" },
  { href: "https://me.developers.google.com/u/105476544026751993130", label: "Google Developers" },
  { href: site.linkedin, label: "LinkedIn" },
  { href: "https://thiagopiola.notion.site/", label: "Notion" },
  { href: site.x, label: "X" },
  { href: site.instagram, label: "Instagram" },
  { href: site.facebook, label: "Facebook" },
  { href: "https://www.tiktok.com/@tpiola", label: "TikTok" },
  { href: "https://t.me/m/pGzbdmS2ZWRh", label: "Telegram" },
] as const;

export const socialLinksProfessional = socialLinks.filter((l) =>
  ["GitHub", "Google Developers", "LinkedIn", "Notion", "X"].includes(l.label));

export const socialLinksCommunity = socialLinks.filter((l) =>
  ["Instagram", "Facebook", "TikTok", "Telegram"].includes(l.label));

export const nav = [
  { href: "/atuacao", label: "Atuação", labelEn: "Expertise" },
  { href: "/trajetoria", label: "Trajetória", labelEn: "Career" },
  { href: "/casos", label: "Casos", labelEn: "Cases" },
  { href: "/contato", label: "Contato", labelEn: "Contact" },
] as const;

/* ═══════════════════════════════════════════
   HERO — Posicionamento técnico-comercial
   Tom: direto, factual, baseado em competências reais
   ═══════════════════════════════════════════ */
export const hero = {
  tagline: "Farmacêutico CRF/SP 58.519 · Operação técnica e comercial em saúde",
  statement: "Especialista em operação de varejo farmacêutico.",
  pillars: ["Gestão de pessoas", "Gestão de projetos", "Execução", "Vendas consultivas"],
  description:
    "Farmacêutico com 12 anos de varejo farmacêutico e início na farmácia hospitalar em 2008. Formo equipes, conduzo projetos do diagnóstico ao padrão e garanto execução com conformidade sanitária, no balcão e nos indicadores.",
  ctaCases: "Ver casos reais",
  titleLine1: "Thiago Biasoli Garcia Piola",
  titleLine2: "Farmacêutico CRF/SP 58.519 · Franca/SP",
  subtitleBefore: "Operação hospitalar e drogaria",
  subtitleAfter: "Gestão de pessoas, projetos e execução",
  lead:
    "Farmacêutico CRF/SP 58.519 — operação, treinamento, compliance e execução comercial em saúde.",
  ctaWhatsapp: "",
  ctaEmail: "E-mail",
  ctaLinkedin: "Ver perfil no LinkedIn",
  whatsappLabel: "",
  ctaPrincipal: "Ver perfil no LinkedIn",
  ctaSecundario: "",
  microCta: "CRF/SP 58.519 · Perfil profissional",
  rotatingLabel: "Seu próximo passo:",
  descriptionCard: "Operação farmacêutica e hospitalar · Vendas consultivas e tecnologia",
  founderPrefix: "Founder",
  scrollLabel: "Role para explorar",
  menuCloseLabel: "Fechar menu",
  menuOpenLabel: "Abrir menu",
  menuLinkedinLabel: "Ver perfil no LinkedIn",
  menuMicroCopy: "CRF/SP 58.519 · Franca/SP",
  ariaHero: "Hero principal",
  ariaNav: "Principal",
  linkedinAria: "LinkedIn",
  whatsappAria: "Contato via WhatsApp",
} as const;

export const heroEn = {
  tagline: "Pharmacist CRF/SP 58.519 · Technical and commercial operations in healthcare",
  statement: "Expert in pharmaceutical retail operations.",
  pillars: ["People management", "Project management", "Execution", "Consultative sales"],
  description:
    "Pharmacist with 12 years in pharmaceutical retail, starting in hospital pharmacy in 2008. I build teams, take projects from diagnosis to standard and ensure compliant execution, at the counter and in the numbers.",
  ctaCases: "See real cases",
  titleLine1: "Thiago Biasoli Garcia Piola",
  titleLine2: "Pharmacist CRF/SP 58.519 · Franca/SP",
  subtitleBefore: "Hospital and drugstore operations",
  subtitleAfter: "People, project management and execution",
  lead:
    "Pharmacist CRF/SP 58.519 — operations, training, compliance and commercial execution in healthcare.",
  ctaWhatsapp: "",
  ctaEmail: "Email",
  ctaLinkedin: "View LinkedIn profile",
  whatsappLabel: "",
  ctaPrincipal: "View LinkedIn profile",
  ctaSecundario: "",
  microCta: "CRF/SP 58.519 · Professional profile",
  rotatingLabel: "Your next step:",
  descriptionCard: "Pharmaceutical and hospital operations · Consultative sales and technology",
  founderPrefix: "Founder",
  scrollLabel: "Scroll to explore",
  menuCloseLabel: "Close menu",
  menuOpenLabel: "Open menu",
  menuLinkedinLabel: "View LinkedIn profile",
  menuMicroCopy: "CRF/SP 58.519 · Franca/SP, Brazil",
  ariaHero: "Main hero",
  ariaNav: "Main navigation",
  linkedinAria: "LinkedIn",
  whatsappAria: "Contact via WhatsApp",
} as const;

export const provasEntrega = [
  { value: "12", label: "Anos de varejo farmacêutico", labelEn: "Years in pharmaceutical retail", detail: "Atendimento, equipe, conformidade sanitária e execução comercial no dia a dia da loja", detailEn: "Patient care, team, health compliance and commercial execution in daily store operations" },
  { value: "2008", label: "Início na farmácia hospitalar", labelEn: "Started in hospital pharmacy", detail: "Prescrições, equipe multiprofissional e logística de medicamentos no Hospital Unimed", detailEn: "Prescriptions, multidisciplinary team and medication logistics at Hospital Unimed" },
  { value: "2", label: "MBAs em gestão concluídos", labelEn: "MBAs in management completed", detail: "Gestão Empresarial e Gestão Estratégica, além da graduação em Farmácia pela UNIFRAN", detailEn: "Business Management and Strategic Management, plus a Pharmacy degree from UNIFRAN" },
  { value: "58.519", label: "CRF/SP ativo e consultável", labelEn: "Active CRF/SP registration", detail: "Registro profissional verificável no Conselho Regional de Farmácia de São Paulo", detailEn: "Professional registration verifiable at the São Paulo Regional Pharmacy Council", href: "https://www.crfsp.org.br" },
] as const;

export const trajetoria = {
  title: "Trajetória",
  titleEn: "Career Journey",
  lead: "Experiência em operação farmacêutica, hospitalar e varejo de saúde, com compliance regulatório.",
  leadEn: "Experience in pharmaceutical, hospital and health retail operations, with regulatory compliance.",
  career: [
    { company: "Operação Farmacêutica e Varejo de Saúde", companyEn: "Pharmaceutical Operations & Health Retail", period: "Atual", periodEn: "Current", role: "Farmacêutico RT", roleEn: "Pharmacist RT", desc: "Experiência em atendimento farmacêutico, orientação, vendas consultivas, indicadores e treinamento de equipes.", descEn: "Experience in pharmaceutical care, counseling, consultative sales, KPIs and team training.", impacts: ["Treinamento de equipe com compliance CRF/SP e foco em resultado comercial"], impactsEn: ["Team training with CRF/SP compliance and focus on commercial results"] },
    { company: "Drogaria Americana", companyEn: "Drogaria Americana", period: "2013–2014", periodEn: "2013–2014", role: "Farmacêutico RT", roleEn: "Pharmacist RT", desc: "Operação, atendimento e gestão de rotina técnica", descEn: "Operations, customer service and technical routine management", impacts: ["Gestão de rotina técnica e indicadores operacionais", "Atendimento e dispensação com conformidade regulatória"], impactsEn: ["Technical routine management and operational KPIs", "Customer service and dispensing with regulatory compliance"] },
    { company: "Farma Cruz", companyEn: "Farma Cruz", period: "2012–2013", periodEn: "2012–2013", role: "Farmacêutico RT", roleEn: "Pharmacist RT", desc: "Compliance documental e rotina técnica", descEn: "Document compliance and technical routine", impacts: ["Controle documental e conformidade ANVISA", "Padronização de processos de dispensação"], impactsEn: ["Document control and ANVISA compliance", "Standardization of dispensing processes"] },
    { company: "Hospital Unimed", companyEn: "Hospital Unimed", period: "2008–2011", periodEn: "2008–2011", role: "Aux. de Farmácia", roleEn: "Pharmacy Assistant", desc: "Farmácia hospitalar — vivência com médicos, prescrições, equipe multiprofissional, fluxos assistenciais e logística de medicamentos.", descEn: "Hospital pharmacy — experience with physicians, prescriptions, multidisciplinary teams, care flows and medication logistics.", impacts: ["Comunicação técnica com profissionais da saúde", "Logística de medicamentos e rastreabilidade em ambiente hospitalar", "Contato direto com prescrições e equipe multiprofissional"], impactsEn: ["Technical communication with healthcare professionals", "Medication logistics and traceability in hospital environment", "Direct contact with prescriptions and multidisciplinary team"] },
  ],
  education: [
    { course: "Pós-graduação em Engenharia de IA", courseEn: "Postgraduate in AI Engineering", status: "Em andamento", statusEn: "In progress" },
    { course: "GEAR/Google — IA e Agentes Inteligentes", courseEn: "GEAR/Google — AI and Intelligent Agents", status: "Concluído", statusEn: "Completed" },
    { course: "MBA em Gestão Empresarial", courseEn: "MBA in Business Management", status: "Concluído", statusEn: "Completed" },
    { course: "MBA em Gestão Estratégica", courseEn: "MBA in Strategic Management", status: "Concluído", statusEn: "Completed" },
    { course: "Farmácia — UNIFRAN", courseEn: "Pharmacy — UNIFRAN", status: "Concluído", statusEn: "Completed" },
  ],
} as const;

/* ─── Blog ─── */

export const blog = {
  pageTitle: "Blog",
  pageTitleEn: "Blog",
  tag: "Conteúdo profissional",
  tagEn: "Professional content",
  subtitle: "Farmácia clínica, tecnologia aplicada à saúde, gestão farmacêutica, compliance regulatório e automação de processos. Conteúdo direto, baseado em experiência real de mais de uma década na operação.",
  subtitleEn: "Clinical pharmacy, health technology, pharmaceutical management, regulatory compliance and process automation. Straightforward content based on over a decade of real operational experience.",
  articlesLabel: "Artigos",
  articlesLabelEn: "Articles",
  articlesTitle: "Últimas publicações",
  articlesTitleEn: "Latest publications",
  footerNote: "Mais artigos em breve. Acompanhe para conteúdo sobre farmácia, tecnologia e gestão.",
  footerNoteEn: "More articles coming soon. Follow for content on pharmacy, technology and management.",
  readMore: "Ler artigo",
  readMoreEn: "Read article",
  ctaTitle: "Receba os próximos artigos",
  ctaTitleEn: "Get the next articles",
  ctaDesc: "Conteúdo sobre farmácia clínica, compliance, IA aplicada à saúde e automação. Direto ao ponto, sem spam.",
  ctaDescEn: "Content on clinical pharmacy, compliance, AI in healthcare and automation. Straight to the point, no spam.",
  ctaButton: "Seguir no LinkedIn",
  ctaButtonEn: "Follow on LinkedIn",
  backLink: "← Voltar à página inicial",
  backLinkEn: "← Back to homepage",
  /* Section labels */
  sectionLabelCareer: "Trajetória",
  sectionLabelCareerEn: "Career",
  sectionLabelResults: "Resultados",
  sectionLabelResultsEn: "Results",
  sectionLabelSkills: "Atuação Profissional",
  sectionLabelSkillsEn: "Professional Expertise",
  sectionLabelManifesto: "Manifesto Profissional",
  sectionLabelManifestoEn: "Professional Manifesto",
  /* Manifesto */
  manifestoQuote: "\"A tecnologia acelera processos, mas o Judgment Layer humano é o que valida o compliance e a conversão no ponto de venda.\"",
  manifestoQuoteEn: "\"Technology accelerates processes, but the human Judgment Layer is what validates compliance and conversion at the point of sale.\"",
  manifestoDesc: "Minha abordagem une dados, tecnologia e experiência de campo na operação farmacêutica.",
  manifestoDescEn: "My approach combines data, technology and field experience in pharmaceutical operations.",
  /* Projetos section labels */
  projectChallenge: "Desafio",
  projectChallengeEn: "Challenge",
  projectResult: "Resultado",
  projectResultEn: "Result",
  projectView: "Ver projeto",
  projectViewEn: "View project",
  /* Skills description */
  skillsDesc: "Comunicação técnica, vendas consultivas, relacionamento profissional, treinamento e tecnologia.",
  skillsDescEn: "Technical communication, consultative sales, professional relationships, training and technology.",
  /* Trajetoria section */
  experienceLabel: "Experiência",
  experienceLabelEn: "Experience",
  educationLabel: "Formação",
  educationLabelEn: "Education",
  /* Newsletter section label */
  newsletterSectionLabel: "CONTEÚDO",
  newsletterSectionLabelEn: "CONTENT",
  /* Footer */
  footerPerfil: "Perfil Profissional",
  footerPerfilEn: "Professional Profile",
  footerLinkedinTitle: "LinkedIn",
  footerLinkedinTitleEn: "LinkedIn",
  footerLinkedinDesc: "Trajetória, formação e atualizações profissionais no setor farmacêutico.",
  footerLinkedinDescEn: "Career, education and professional updates in the pharmaceutical sector.",
  footerLinkedinCta: "Ver perfil no LinkedIn",
  footerLinkedinCtaEn: "View LinkedIn profile",
  footerMenu: "Menu",
  footerMenuEn: "Menu",
  footerContact: "Contato",
  footerContactEn: "Contact",
  footerWhatsappDesc: "Mensagem rápida",
  footerWhatsappDescEn: "Quick message",
  footerPhoneLabel: "Telefone",
  footerPhoneLabelEn: "Phone",
  footerEmailLabel: "E-mail",
  footerEmailLabelEn: "Email",
  footerLocationLabel: "Localização",
  footerLocationLabelEn: "Location",
  footerSite: "Site",
  footerSiteEn: "Site",
  footerCopyright: "Todos os direitos reservados.",
  footerCopyrightEn: "All rights reserved.",
  footerCreatedBy: "Criado por",
  footerCreatedByEn: "Created by",
  /* TrustBar */
  trustCredentials: "Credenciais verificáveis",
  trustCredentialsEn: "Verifiable credentials",
  /* Career */
  careerImpact: "Impactos",
  careerImpactEn: "Impacts",
  /* Section labels for provas entrega */
  provasEntregaLabel: "Provas de Entrega",
  provasEntregaLabelEn: "Proof of Delivery",
};

/* ═══════════════════════════════════════════
   AUTORIDADE — seções da home e páginas Atuação, Casos e Contato
   Só fatos informados pelo Thiago. Sem nome de empregador atual,
   sem métrica inventada, sem depoimento.
   ═══════════════════════════════════════════ */

const autoridadePt = {
  proofLabel: "Credenciais",
  atuacao: {
    label: "Atuação",
    title: "Três frentes em que uma farmácia ganha ou perde.",
    lead: "Conformidade, pessoas e operação. É onde o resultado da loja se decide antes de aparecer no indicador.",
    items: [
      {
        title: "Conformidade sanitária",
        desc: "Boas Práticas, controle especial e documentação técnica organizados para atravessar fiscalização e auditoria sem sobressalto.",
        tags: ["RDC 44/2009", "Portaria 344/98", "Auditoria interna"],
      },
      {
        title: "Pessoas e treinamento",
        desc: "Treinamento técnico e de atendimento com um protocolo comum: o paciente sai orientado e a loja vende melhor, sem empurrar.",
        tags: ["Atendimento consultivo", "Manuais", "Liderança"],
      },
      {
        title: "Operação e execução comercial",
        desc: "Rotina, escala, ruptura e mix lidos com dado. O que funciona vira padrão e passa a ser acompanhado por colaborador.",
        tags: ["Indicadores", "Mix e ruptura", "Pós-dispensação"],
      },
    ],
    more: "Ver atuação completa",
  },
  expertise: {
    label: "Especialidade",
    title: "Quatro competências, uma operação que funciona.",
    items: [
      { title: "Gestão de pessoas", desc: "Formação contínua da equipe, manual de atendimento e acompanhamento individual por indicador." },
      { title: "Gestão de projetos", desc: "Do diagnóstico ao padrão: programa de pós-dispensação, etiquetas para termolábeis e comparativo competitivo de 174 itens." },
      { title: "Execução", desc: "Processo que roda no pico do movimento, com painel diário e conformidade sanitária em dia." },
      { title: "Vendas consultivas", desc: "Atendimento com ética: o paciente sai orientado e a loja vende melhor. Leitura de preço, mix e ruptura." },
    ],
  },
  industry: {
    label: "Também para indústria e distribuição",
    title: "O ponto de venda, contado por quem está nele.",
    lead: "Para laboratórios, distribuidores e healthtechs que precisam que o portfólio seja entendido, lembrado e indicado no balcão.",
    items: [
      { title: "Treinamento de canal", desc: "Portfólio explicado para balconistas e farmacêuticos, com casos reais de balcão." },
      { title: "Suporte ao paciente", desc: "Fluxo de acompanhamento, mensagens e indicadores, a partir de um programa já operado em loja." },
      { title: "Leitura de PDV", desc: "Exposição, indicação, ruptura e objeções reais da equipe e do paciente." },
      { title: "Conteúdo técnico", desc: "Materiais, aulas e roteiros revisados com critério técnico e regulatório." },
    ],
  },
  cases: {
    label: "Casos",
    title: "Problemas reais de loja, resolvidos com método.",
    lead: "Situações do dia a dia de uma farmácia de varejo: o que encontrei, o que fiz e o que ficou como padrão.",
    labels: { found: "O que encontrei", action: "O que fiz", outcome: "O que ficou" },
    more: "Ver todos os casos",
    items: [
      {
        tag: "Adesão · Segurança do paciente",
        title: "Programa de acompanhamento pós-dispensação",
        found: "O contato com o paciente dependia de ficha de papel e da memória da equipe. Não havia registro de melhora, abandono ou reação adversa.",
        action: "Sistema digital com registro em até 40 segundos no balcão, mensagens por motivo (serviço farmacêutico, MIP, psicotrópicos, agonistas de GLP-1) e pendências que passam sozinhas para o dia seguinte.",
        outcome: "Operação dimensionada para 2.000 acompanhamentos por mês, com painel diário de execução por colaborador.",
      },
      {
        tag: "Dispensação · Conservação",
        title: "Orientação padronizada para suspensões e termolábeis",
        found: "Suspensões antibióticas e produtos refrigerados saíam do balcão sem orientação escrita de preparo, horários e estabilidade após aberto.",
        action: "Etiquetas para 9 suspensões antibióticas e 13 produtos refrigerados, incluindo agonistas de GLP-1, com prazo após o primeiro uso, cartão de horários e alerta de excipientes.",
        outcome: "Orientação por escrito no ato da dispensação, igual para toda a equipe.",
      },
      {
        tag: "Inteligência de PDV",
        title: "Leitura competitiva de preço e mix",
        found: "Concorrência local com tabloide agressivo e nenhuma leitura objetiva de onde a loja perdia na comparação.",
        action: "Comparativo de 174 itens de tabloide, 113 com equivalente direto, ranqueados pela diferença de preço e por categoria.",
        outcome: "Lista priorizada para ajuste de mix, estoque e comunicação de loja.",
      },
      {
        tag: "Gestão de equipe",
        title: "Formação e gestão da equipe de loja",
        found: "Atendimento rápido demais perde o paciente; lento demais derruba a satisfação. Faltava um protocolo comum entre os dois extremos.",
        action: "Manual de atendimento consultivo com exemplos por categoria, pontos cegos do balcão e tempo de atendimento, mais painel de equipe com indicadores e escala.",
        outcome: "Material aplicado na rotina, com acompanhamento individual por indicador.",
      },
    ],
  },
  faq: {
    label: "Perguntas frequentes",
    title: "Em poucas palavras.",
    items: [
      {
        q: "Quem é Thiago Piola?",
        a: "Thiago Biasoli Garcia Piola é farmacêutico (CRF/SP 58.519) em Franca/SP, com 12 anos de varejo farmacêutico e início na farmácia hospitalar, no Hospital Unimed (2008–2011). É formado em Farmácia pela UNIFRAN e tem MBAs em Gestão Empresarial e em Gestão Estratégica.",
      },
      {
        q: "Em que áreas ele atua?",
        a: "Gestão de pessoas e treinamento de equipes, gestão de projetos operacionais, conformidade sanitária (RDC 44/2009 e Portaria 344/98), vendas consultivas e leitura de indicadores de loja.",
      },
      {
        q: "Como verificar o registro profissional?",
        a: "O registro CRF/SP 58.519 pode ser consultado no site do Conselho Regional de Farmácia do Estado de São Paulo (crfsp.org.br).",
      },
      {
        q: "Como falar com ele?",
        a: "Pelo WhatsApp (16) 99233-3344, pelo e-mail contato@thiagopiola.com.br ou pelo LinkedIn.",
      },
    ],
  },
  cta: {
    title: "Uma conversa de 15 minutos diz mais que um currículo.",
    button: "Conversar no WhatsApp",
    msg: "Olá, Thiago! Vi seu site e gostaria de conversar.",
    secondary: "Currículo completo",
  },
  pages: {
    atuacao: {
      label: "Atuação",
      title: "Onde eu gero resultado.",
      lead: "Para drogarias e redes que precisam de equipe preparada, operação em conformidade e processo que funcione no pico do movimento.",
    },
    casos: {
      label: "Casos",
      title: "Problemas reais de loja, resolvidos com método.",
      lead: "Quatro situações do dia a dia de uma farmácia de varejo: o que encontrei, o que fiz e o que ficou como padrão.",
    },
    contato: {
      label: "Contato",
      title: "Vamos conversar.",
      lead: "Escolha o assunto e a conversa já começa no WhatsApp. Respondo pessoalmente.",
    },
  },
  contact: {
    intentsTitle: "Sobre o que vamos falar?",
    intents: [
      { label: "Vaga ou oportunidade", msg: "Olá, Thiago! Gostaria de conversar sobre uma vaga ou oportunidade profissional." },
      { label: "Treinamento de equipe", msg: "Olá, Thiago! Gostaria de conversar sobre treinamento para a equipe da minha farmácia." },
      { label: "Indústria e distribuição", msg: "Olá, Thiago! Gostaria de conversar sobre um projeto com a indústria ou distribuição." },
    ],
    direct: "Direto",
    whatsapp: "WhatsApp",
    email: "E-mail",
    linkedin: "LinkedIn",
    cv: "Currículo completo",
    formTitle: "Prefere que eu chame você?",
    formLead: "Deixe nome, e-mail e WhatsApp. Respondo pessoalmente.",
    socialsTitle: "Redes",
    notice: "Por favor, não envie exames, receitas ou outros dados de saúde por aqui.",
  },
  next: "Próxima página",
};

export type Autoridade = typeof autoridadePt;

const autoridadeEn: Autoridade = {
  proofLabel: "Credentials",
  atuacao: {
    label: "Expertise",
    title: "Three fronts where a pharmacy wins or loses.",
    lead: "Compliance, people and operations. That is where store results are decided before they show up in the numbers.",
    items: [
      { title: "Health compliance", desc: "Good Practices, controlled substances and technical documentation organized to get through inspections and audits without surprises.", tags: ["RDC 44/2009", "Ordinance 344/98", "Internal audit"] },
      { title: "People and training", desc: "Technical and service training with one shared protocol: patients leave well informed and the store sells better, without pushing.", tags: ["Consultative service", "Manuals", "Leadership"] },
      { title: "Operations and commercial execution", desc: "Routine, scheduling, stock-outs and mix read with data. What works becomes standard and is tracked per team member.", tags: ["KPIs", "Mix and stock-outs", "Follow-up"] },
    ],
    more: "See full expertise",
  },
  expertise: {
    label: "Expertise",
    title: "Four skills, one operation that works.",
    items: [
      { title: "People management", desc: "Ongoing team training, a service manual and individual follow-up by KPI." },
      { title: "Project management", desc: "From diagnosis to standard: post-dispensing program, cold-chain labels and a 174-item competitive comparison." },
      { title: "Execution", desc: "Processes that run at peak hours, with a daily panel and health compliance in order." },
      { title: "Consultative sales", desc: "Ethical service: patients leave well informed and the store sells better. Price, mix and stock-out reading." },
    ],
  },
  industry: {
    label: "Also for industry and distribution",
    title: "The point of sale, told by someone inside it.",
    lead: "For labs, distributors and healthtechs that need their portfolio understood, remembered and recommended at the counter.",
    items: [
      { title: "Channel training", desc: "Portfolio explained to clerks and pharmacists, with real counter cases." },
      { title: "Patient support", desc: "Follow-up flow, messages and KPIs, based on a program already run in-store." },
      { title: "POS reading", desc: "Display, recommendation, stock-outs and real objections from team and patients." },
      { title: "Technical content", desc: "Materials, classes and scripts reviewed with technical and regulatory criteria." },
    ],
  },
  cases: {
    label: "Cases",
    title: "Real store problems, solved with method.",
    lead: "Everyday situations in a retail pharmacy: what I found, what I did and what became standard.",
    labels: { found: "What I found", action: "What I did", outcome: "What stayed" },
    more: "See all cases",
    items: [
      { tag: "Adherence · Patient safety", title: "Post-dispensing follow-up program", found: "Patient contact depended on paper forms and the team's memory. There was no record of improvement, dropout or adverse reactions.", action: "Digital system with check-in in under 40 seconds at the counter, messages by reason (pharmacy service, OTC, psychotropics, GLP-1 agonists) and pending items that roll to the next day automatically.", outcome: "Operation sized for 2,000 follow-ups per month, with a daily execution panel per team member." },
      { tag: "Dispensing · Storage", title: "Standard guidance for suspensions and cold-chain products", found: "Antibiotic suspensions and refrigerated products left the counter without written guidance on preparation, schedule and stability after opening.", action: "Labels for 9 antibiotic suspensions and 13 refrigerated products, including GLP-1 agonists, with in-use shelf life, a dosing card and excipient alerts.", outcome: "Written guidance at the moment of dispensing, the same for the whole team." },
      { tag: "Point-of-sale intelligence", title: "Competitive price and mix reading", found: "Local competitors with aggressive flyers and no objective view of where the store was losing.", action: "Comparison of 174 flyer items, 113 with a direct equivalent, ranked by price gap and by category.", outcome: "A prioritized list to adjust mix, stock and in-store communication." },
      { tag: "Team management", title: "Store team training and management", found: "Service that is too fast loses the patient; too slow hurts satisfaction. There was no shared protocol between the two.", action: "Consultative service manual with examples by category, counter blind spots and service time, plus a team panel with KPIs and schedule.", outcome: "Material used in daily routine, with individual follow-up by KPI." },
    ],
  },
  faq: {
    label: "FAQ",
    title: "In a few words.",
    items: [
      { q: "Who is Thiago Piola?", a: "Thiago Biasoli Garcia Piola is a pharmacist (CRF/SP 58.519) in Franca, Brazil, with 12 years in pharmaceutical retail, starting in hospital pharmacy at Hospital Unimed (2008–2011). He holds a Pharmacy degree from UNIFRAN and MBAs in Business Management and Strategic Management." },
      { q: "What are his areas of expertise?", a: "People management and team training, operational project management, health compliance (RDC 44/2009 and Ordinance 344/98), consultative sales and store KPI reading." },
      { q: "How can his registration be verified?", a: "The CRF/SP 58.519 registration can be checked on the São Paulo Regional Pharmacy Council website (crfsp.org.br)." },
      { q: "How to get in touch?", a: "Via WhatsApp +55 16 99233-3344, email contato@thiagopiola.com.br or LinkedIn." },
    ],
  },
  cta: {
    title: "A 15-minute conversation says more than a résumé.",
    button: "Chat on WhatsApp",
    msg: "Hi Thiago! I saw your website and would like to talk.",
    secondary: "Full résumé",
  },
  pages: {
    atuacao: { label: "Expertise", title: "Where I create results.", lead: "For drugstores and chains that need a prepared team, compliant operations and processes that work at peak hours." },
    casos: { label: "Cases", title: "Real store problems, solved with method.", lead: "Four everyday situations in a retail pharmacy: what I found, what I did and what became standard." },
    contato: { label: "Contact", title: "Let's talk.", lead: "Pick a topic and the conversation starts on WhatsApp. I reply personally." },
  },
  contact: {
    intentsTitle: "What shall we talk about?",
    intents: [
      { label: "Role or opportunity", msg: "Hi Thiago! I'd like to talk about a role or professional opportunity." },
      { label: "Team training", msg: "Hi Thiago! I'd like to talk about training for my pharmacy team." },
      { label: "Industry and distribution", msg: "Hi Thiago! I'd like to talk about an industry or distribution project." },
    ],
    direct: "Direct",
    whatsapp: "WhatsApp",
    email: "Email",
    linkedin: "LinkedIn",
    cv: "Full résumé",
    formTitle: "Prefer that I reach out?",
    formLead: "Leave your name, email and WhatsApp. I reply personally.",
    socialsTitle: "Social",
    notice: "Please don't send exams, prescriptions or other health data here.",
  },
  next: "Next page",
};

export const autoridade = { pt: autoridadePt, en: autoridadeEn };

/** Link de WhatsApp com mensagem pronta. */
export const waLink = (text: string) => `https://wa.me/5516992333344?text=${encodeURIComponent(text)}`;
