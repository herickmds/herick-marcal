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
      "Plataforma multiusuário de gestão com autenticação, controle de acesso por perfis, regras de negócio e dashboard operacional.",
    goal: "Demonstrar desenvolvimento Full Stack de ponta a ponta, do modelo de dados à interface.",
    status: "em-desenvolvimento",
    authorial: true,
    stack: ["Node.js", "TypeScript", "React", "PostgreSQL"],
    features: [
      "Autenticação",
      "Autorização por perfis",
      "Gestão de usuários",
      "CRUD de entidades de negócio",
      "Regras de negócio",
      "Dashboard",
      "API REST",
      "Persistência em PostgreSQL",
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
      "Aplicação web com backend em Node.js e TypeScript organizado por módulos de domínio, frontend em React e banco PostgreSQL. As regras de negócio ficam isoladas da camada HTTP para facilitar testes.",
    architecture: {
      description: "Monólito modular com separação clara entre domínio, aplicação e infraestrutura.",
      layers: [
        { name: "Interface", detail: "React + TypeScript, rotas protegidas por perfil" },
        { name: "API", detail: "REST em Node.js, validação de entrada e autenticação por token" },
        { name: "Domínio", detail: "Casos de uso e regras de negócio independentes de framework" },
        { name: "Dados", detail: "PostgreSQL com migrações versionadas" },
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
    status: "em-desenvolvimento",
    authorial: true,
    stack: ["Node.js", "TypeScript", "Redis", "PostgreSQL"],
    features: [
      "Consumo de APIs externas",
      "Recebimento de webhooks",
      "Filas",
      "Processamento assíncrono",
      "Logs estruturados",
      "Tratamento de erros",
      "Reprocessamento",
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
      "Serviço em Node.js e TypeScript que valida e enfileira eventos no Redis, processa com workers independentes e persiste o histórico de execução no PostgreSQL.",
    architecture: {
      description: "Arquitetura orientada a eventos com filas e workers desacoplados da entrada.",
      layers: [
        { name: "Entrada", detail: "Endpoints de webhook com validação de assinatura" },
        { name: "Fila", detail: "Redis com tentativas, backoff e fila de falhas" },
        { name: "Workers", detail: "Processadores por tipo de integração" },
        { name: "Histórico", detail: "PostgreSQL com status, logs e payloads de cada evento" },
      ],
    },
    decisions: [
      {
        title: "Idempotência por chave de evento",
        description: "Evita efeitos duplicados quando um mesmo evento é entregue ou reprocessado mais de uma vez.",
      },
      {
        title: "Fila de falhas separada",
        description: "Eventos que esgotam as tentativas ficam isolados para análise e reprocessamento manual.",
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
