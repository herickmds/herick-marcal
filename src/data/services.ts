import type { EngagementModel, OpportunityType, LeadCategory, Service } from "@/types";

export const services: Service[] = [
  {
    id: "full-stack",
    title: "Desenvolvimento Full Stack",
    description: "Aplicações completas, do banco de dados à interface, com uma única responsabilidade técnica.",
    icon: "layers",
  },
  {
    id: "backend",
    title: "Desenvolvimento Backend",
    description: "Serviços em Node.js, Java, C# ou Python com regras de negócio bem isoladas e testadas.",
    icon: "server",
  },
  {
    id: "frontend",
    title: "Desenvolvimento Frontend",
    description: "Interfaces em React e Next.js acessíveis, responsivas e fáceis de manter.",
    icon: "layout",
  },
  {
    id: "apis",
    title: "Desenvolvimento de APIs",
    description: "APIs REST e GraphQL seguras, documentadas e preparadas para integrações.",
    icon: "braces",
  },
  {
    id: "integracoes",
    title: "Integração entre sistemas",
    description: "Conexão com APIs de terceiros, sistemas legados, webhooks e mensageria.",
    icon: "workflow",
  },
  {
    id: "automacao",
    title: "Automação de processos",
    description: "Automação de tarefas manuais e fluxos de negócio, inclusive com IA quando faz sentido.",
    icon: "bot",
  },
  {
    id: "evolucao",
    title: "Evolução de sistemas existentes",
    description: "Novas funcionalidades, refatoração e modernização de aplicações em produção.",
    icon: "refresh",
  },
  {
    id: "mvp",
    title: "MVPs e SaaS",
    description: "Do escopo mínimo à primeira versão publicada, com base pronta para crescer.",
    icon: "rocket",
  },
  {
    id: "consultoria",
    title: "Consultoria técnica",
    description: "Revisão de arquitetura, code review e orientação técnica para equipes.",
    icon: "compass",
  },
];

export const engagementModels: EngagementModel[] = [
  {
    id: "alocacao-pj",
    title: "Alocação PJ",
    description: "Atuação integrada à sua equipe de desenvolvimento.",
    points: ["Participação nas cerimônias do time", "Contrato PJ, preferencialmente remoto", "Dedicação parcial ou integral"],
  },
  {
    id: "projeto-fechado",
    title: "Projeto fechado",
    description: "Desenvolvimento com escopo, prazo e entregáveis definidos.",
    points: ["Levantamento e definição de escopo", "Entregas incrementais", "Código e documentação entregues ao cliente"],
  },
  {
    id: "contrato-recorrente",
    title: "Contrato recorrente",
    description: "Manutenção, suporte e evolução contínua de aplicações.",
    points: ["Correções e melhorias contínuas", "Atualização de dependências", "Evolução planejada do produto"],
  },
];

export const opportunityTypes: { value: OpportunityType; label: string; category: LeadCategory }[] = [
  { value: "contratacao-pj", label: "Contratação PJ", category: "comercial" },
  { value: "oportunidade-profissional", label: "Oportunidade profissional", category: "recrutamento" },
  { value: "desenvolvimento-projeto", label: "Desenvolvimento de projeto", category: "comercial" },
  { value: "manutencao-sistemas", label: "Manutenção de sistemas", category: "comercial" },
  { value: "consultoria", label: "Consultoria", category: "comercial" },
  { value: "outro", label: "Outro", category: "outro" },
];
