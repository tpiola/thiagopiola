# thiagopiola.com.br

Portfólio profissional de **Thiago Piola** — farmacêutico (CRF/SP 58.519), 12 anos de varejo farmacêutico em Franca/SP, com atuação técnico-comercial em saúde e projetos em vendas, treinamento e tecnologia aplicada.

Site em produção: [www.thiagopiola.com.br](https://www.thiagopiola.com.br)

## Sobre o projeto

Site pessoal em Next.js (App Router) que apresenta trajetória, competências e projetos de Thiago Piola. Todo o conteúdo público fica centralizado em [`lib/content.ts`](lib/content.ts) — textos, links e itens de trajetória têm ali sua fonte única.

Princípios de conteúdo deste repositório:

- Copy factual e verificável: credenciais, trajetória e competências reais.
- Nenhum cliente, resultado ou credencial inventado; demonstrações são identificadas como demonstrações.
- Sem claims de neurociência, PNL ou persuasão subconsciente.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16 (App Router) + React 19 |
| Linguagem | TypeScript |
| Estilos | Tailwind CSS v4 |
| Animação | Framer Motion + Lenis |
| Ícones | Lucide React |
| Deploy | Vercel (integração Git) |

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:3000
```

Validação antes de publicar:

```bash
npm run validate   # lint + typecheck + build
```

## Estrutura

```
app/           # rotas, layout, página principal, estilos globais e API (/api/lead, /api/health)
components/    # seções do site (Hero, LeadForm, trajetória, projetos, newsletter)
lib/           # conteúdo centralizado (content.ts), utilitários e máscara de telefone BR
public/        # favicon e assets estáticos
scripts/       # snippets auxiliares (não integrados ao site)
```

## Formulário de contato

A seção `#contato` envia para `POST /api/lead`, que valida nome, e-mail, WhatsApp e consentimento LGPD no servidor e repassa o lead a um webhook (Make).

Configuração necessária no projeto Vercel (ambiente de produção):

- `MAKE_LEAD_WEBHOOK_URL` — URL do webhook que recebe os leads (server-only).

Sem essa variável, a rota responde `503` de forma explícita e o formulário orienta o contato pelo WhatsApp. Nenhum lead é registrado localmente.

## Fluxo de publicação

1. Alterações entram por branch + pull request neste repositório.
2. Merge na `main`.
3. A Vercel faz o deploy de produção automaticamente.

Detalhes da integração em [VERCEL.md](./VERCEL.md).

## Licença

MIT — ver [LICENSE](./LICENSE).
