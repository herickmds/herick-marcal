import type { Project } from "@/types";

/**
 * Projetos autorais e demonstrativos.
 * `results` só deve receber resultados reais e verificáveis após a publicação de cada projeto.
 * Adicione `demoUrl`, `repoUrl` e `screenshots` quando existirem.
 */
export const projects: Project[] = [
  {
    slug: "saas-empresarial",
    name: "SaaS Empresarial",
    category: "Full Stack",
    summary:
      "Gestor B2B: clientes, produtos e pedidos com fluxo de aprovação, controle de acesso por perfis, auditoria, dashboard e API REST.",
    goal: "Demonstrar desenvolvimento Full Stack de ponta a ponta, do modelo de dados à interface.",
    status: "publicado",
    demoUrl: "https://saas-empresarial.vercel.app",
    repoUrl: "https://github.com/herickmds/saas-empresarial",
    authorial: true,
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Drizzle ORM", "Tailwind CSS", "Vitest"],
    features: [
      "Autenticação com sessão e token Bearer",
      "Perfis administrador, gestor e operador",
      "Gestão de usuários",
      "Cadastro de clientes (CNPJ validado) e produtos",
      "Pedidos: rascunho, aprovação, faturamento e cancelamento",
      "Limite de crédito, reserva de estoque e bloqueio de autoaprovação",
      "Histórico de auditoria por pedido",
      "Dashboard com faturamento mensal",
      "API REST documentada",
    ],
    problem:
      "Pequenas e médias empresas costumam controlar operações em planilhas e ferramentas desconectadas, sem controle de acesso nem visão consolidada dos dados.",
    objectives: [
      "Centralizar cadastros e operações em uma aplicação web segura.",
      "Controlar o que cada perfil de usuário pode ver e alterar.",
      "Oferecer indicadores operacionais em um dashboard.",
      "Expor uma API REST documentada para integrações futuras.",
    ],
    solution:
      "Aplicação Next.js em TypeScript com regras de negócio em funções puras e casos de uso que verificam permissões e gravam auditoria. As telas (server actions) e a API REST chamam os mesmos casos de uso, e o banco PostgreSQL tem migrações versionadas. Os testes rodam contra um PostgreSQL real em memória.",
    architecture: {
      description: "Monólito modular com separação clara entre domínio, aplicação e infraestrutura.",
      layers: [
        { name: "Interface", detail: "Next.js e React com server actions; telas adaptadas ao perfil" },
        { name: "API", detail: "REST em /api/v1, validação com zod, token JWT e erros padronizados" },
        { name: "Aplicação", detail: "Casos de uso com permissões, transações e auditoria" },
        { name: "Domínio", detail: "Regras puras: máquina de estados do pedido, crédito, estoque e CNPJ" },
        { name: "Dados", detail: "PostgreSQL (Neon) com Drizzle ORM e migrações versionadas" },
      ],
    },
    decisions: [
      {
        title: "Monólito modular",
        description:
          "Menos custo operacional que microsserviços no início, mantendo fronteiras de módulo que permitem extrair serviços depois.",
      },
      {
        title: "Autorização baseada em perfis",
        description: "Permissões verificadas no backend em cada caso de uso, não apenas na interface.",
      },
      {
        title: "Concorrência na aprovação",
        description:
          "A aprovação bloqueia as linhas de estoque com SELECT FOR UPDATE dentro de uma transação, para dois pedidos simultâneos não venderem o mesmo saldo.",
      },
      {
        title: "Testes com PostgreSQL real",
        description: "Os testes de integração usam PGlite em memória, então cobrem SQL, transações e restrições de verdade, sem mocks do banco.",
      },
    ],
    results: [],
    screenshots: [],
  },
  {
    slug: "plataforma-de-integracoes",
    name: "Plataforma de Integrações",
    category: "Backend",
    summary:
      "Hub que recebe webhooks e consome APIs externas, processa eventos em filas de forma assíncrona e permite reprocessar falhas com rastreabilidade.",
    goal: "Demonstrar backend e integração entre sistemas com processamento assíncrono e resiliência.",
    status: "publicado",
    demoUrl: "https://plataforma-integracoes.vercel.app",
    repoUrl: "https://github.com/herickmds/plataforma-integracoes",
    authorial: true,
    stack: ["Next.js", "TypeScript", "Redis (Upstash)", "PostgreSQL", "Drizzle ORM", "Vitest"],
    features: [
      "Webhooks com assinatura HMAC",
      "Consumo da API externa ViaCEP",
      "Fila no Redis",
      "Retentativas com backoff exponencial",
      "Fila de falhas e reprocessamento manual",
      "Histórico e logs estruturados por evento",
      "Painel com cenários de demonstração",
    ],
    problem:
      "Integrações síncronas entre sistemas falham silenciosamente, perdem eventos em picos de carga e dificultam saber o que aconteceu com cada requisição.",
    objectives: [
      "Receber eventos rapidamente e processá-los fora do ciclo da requisição.",
      "Garantir novas tentativas automáticas com backoff.",
      "Registrar o histórico de cada evento para auditoria.",
      "Permitir reprocessar manualmente eventos com falha.",
    ],
    solution:
      "Aplicação em Next.js e TypeScript que valida a assinatura, grava o evento no PostgreSQL, enfileira no Redis e processa depois de responder à origem, em funções serverless.",
    architecture: {
      description: "Arquitetura orientada a eventos: a resposta ao webhook não espera o processamento.",
      layers: [
        { name: "Entrada", detail: "Endpoints de webhook com validação de assinatura" },
        { name: "Fila", detail: "Redis com itens prontos, agendados e em andamento" },
        { name: "Processamento", detail: "Um tratador por origem, executado após a resposta e acionado também pelo painel" },
        { name: "Histórico", detail: "PostgreSQL com status, logs e payloads de cada evento" },
      ],
    },
    decisions: [
      {
        title: "Processamento sem servidor dedicado",
        description:
          "Na hospedagem serverless não há worker permanente: a fila é drenada após cada webhook e enquanto o painel acompanha eventos pendentes.",
      },
      {
        title: "Idempotência por chave de evento",
        description: "Evita efeitos duplicados quando um mesmo evento é entregue ou reprocessado mais de uma vez.",
      },
      {
        title: "Falhas isoladas para análise",
        description: "Erros permanentes ou tentativas esgotadas marcam o evento como falho no banco, com o motivo, até o reprocessamento manual.",
      },
    ],
    results: [],
    screenshots: [],
  },
  {
    slug: "automacao-inteligente",
    name: "Automação Inteligente de Documentos",
    category: "IA aplicada",
    summary:
      "Aplicação que recebe documentos, extrai informações com um LLM, valida os dados extraídos e mantém histórico com exportação.",
    goal: "Demonstrar a aplicação de IA em processos empresariais com validação e rastreabilidade.",
    status: "em-desenvolvimento",
    authorial: true,
    stack: ["Python", "FastAPI", "React", "PostgreSQL"],
    features: [
      "Upload de documentos",
      "Extração de informações",
      "Integração com LLM",
      "Validação dos dados",
      "Processamento",
      "Histórico",
      "Exportação",
    ],
    problem:
      "Equipes gastam horas digitando dados de documentos em sistemas, com retrabalho e erros de transcrição.",
    objectives: [
      "Extrair campos estruturados de documentos enviados pelo usuário.",
      "Validar os dados extraídos antes de aceitá-los.",
      "Permitir revisão humana e correção.",
      "Exportar os resultados em formatos de uso comum.",
    ],
    solution:
      "API em Python com FastAPI que orquestra o processamento: leitura do documento, extração estruturada com LLM, validação por esquema e persistência. Interface em React para envio, revisão e exportação.",
    architecture: {
      description: "Pipeline de processamento com etapas independentes e validação por esquema.",
      layers: [
        { name: "Interface", detail: "React para upload, revisão e exportação" },
        { name: "API", detail: "FastAPI com processamento em segundo plano" },
        { name: "Extração", detail: "LLM com saída estruturada e validação por esquema" },
        { name: "Dados", detail: "PostgreSQL com histórico de processamento" },
      ],
    },
    decisions: [
      {
        title: "Saída estruturada validada",
        description: "A resposta do modelo é validada contra um esquema; dados inválidos vão para revisão em vez de serem aceitos.",
      },
      {
        title: "Revisão humana no fluxo",
        description: "O usuário confirma ou corrige os campos antes da exportação.",
      },
    ],
    results: [],
    screenshots: [],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
