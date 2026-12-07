# Portfólio — Herick Marçal

Portfólio profissional de **Herick Marçal**, Full Stack Software Engineer.

Stack: Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide, Zod e Vercel Analytics.

## Rodando localmente

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # testes (Vitest)
npm run lint
npm run build
```

## Conteúdo

Todo o conteúdo fica em `src/data/` (perfil, experiências, competências, projetos e serviços), em estruturas tipadas (`src/types`). Para trocar por um CMS no futuro, basta substituir esses módulos.

- **Projetos**: em `src/data/projects.ts`, preencha `demoUrl`, `repoUrl`, `screenshots` e `results` (somente resultados reais) e altere `status` para `"publicado"`.
- **Currículo**: `public/resume.pdf`.
- **Foto**: `public/images/herick-marcal.png`.

## Formulário de contato

`POST /api/contact` valida com Zod, aplica antispam (campo isca e tempo mínimo de preenchimento) e encaminha por e-mail via [Resend](https://resend.com). Nenhuma mensagem é armazenada. Configure as variáveis de `.env.example` na Vercel.

## Analytics

Vercel Analytics (sem cookies). Eventos: `project_view`, `project_demo_click`, `whatsapp_click`, `email_click`, `linkedin_click`, `github_click`, `resume_download`, `contact_form_submit`. O envio do formulário leva a `category` (`recrutamento`, `comercial` ou `outro`). Ative o Analytics no painel do projeto na Vercel.

## Publicação

1. Criar o repositório no GitHub e importar na Vercel.
2. Definir as variáveis de ambiente (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`).
3. Verificar a disponibilidade de `herickmarcal.dev`, comprar e configurar o DNS na Vercel (HTTPS automático).
