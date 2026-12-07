import type { SkillGroup } from "@/types";

/** Tecnologias em destaque na Home (seção 5.2). */
export const highlightedSkills: SkillGroup[] = [
  { id: "backend", label: "Backend", items: ["Node.js", "Java", "C#", "Python"] },
  { id: "frontend", label: "Frontend", items: ["React", "TypeScript", "Next.js"] },
];

/** Competências completas, conforme o currículo. */
export const skillGroups: SkillGroup[] = [
  {
    id: "linguagens",
    label: "Linguagens",
    items: ["C#", "Java", "JavaScript", "TypeScript", "Python"],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      ".NET Core / ASP.NET Core",
      "Spring Boot",
      "Quarkus",
      "Node.js",
      "Nest.js",
      "Django",
      "FastAPI",
      "Flask",
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: ["React", "Next.js", "Redux", "Styled Components", "Kendo UI"],
  },
  {
    id: "dados",
    label: "Dados e persistência",
    items: [
      "PostgreSQL",
      "MySQL",
      "Oracle",
      "SQL Server",
      "MongoDB",
      "Entity Framework Core",
      "NHibernate",
      "Hibernate / JPA",
      "TypeORM",
      "Prisma",
    ],
  },
  {
    id: "arquitetura",
    label: "Arquitetura e integração",
    items: [
      "APIs REST",
      "GraphQL",
      "Microsserviços",
      "Apache Kafka",
      "DDD",
      "CQRS",
      "Event Sourcing",
      "OAuth2 / JWT",
      "Camunda BPM",
    ],
  },
  {
    id: "devops",
    label: "DevOps e CI/CD",
    items: ["Docker", "Kubernetes", "Jenkins", "Azure DevOps", "Git", "GitHub", "Bitbucket"],
  },
  {
    id: "qualidade",
    label: "Testes e qualidade",
    items: ["Jest", "React Testing Library", "xUnit", "Moq", "JUnit", "Mockito", "FluentValidation"],
  },
];

export const methodologies: string[] = [
  "Scrum",
  "Kanban",
  "Clean Code",
  "Princípios SOLID",
  "Programação orientada a objetos",
  "Code review",
  "Testes automatizados",
  "CI/CD",
];

export const focusAreas: { title: string; description: string }[] = [
  {
    title: "Backend e APIs",
    description: "APIs REST e GraphQL, microsserviços, autenticação e regras de negócio.",
  },
  {
    title: "Integrações e mensageria",
    description: "Integração entre sistemas, bancos legados e mensageria assíncrona com Kafka.",
  },
  {
    title: "Frontend",
    description: "Interfaces em React e Next.js, componentes reutilizáveis e design system.",
  },
  {
    title: "Arquitetura",
    description: "DDD, CQRS e Event Sourcing aplicados a sistemas críticos.",
  },
  {
    title: "Liderança técnica",
    description: "Code reviews, mentoria de desenvolvedores e definição de padrões de código.",
  },
];
