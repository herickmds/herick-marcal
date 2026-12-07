import type { Experience } from "@/types";

/** Experiências conforme o currículo do proprietário. Não adicionar dados não verificados. */
export const experiences: Experience[] = [
  {
    role: "Desenvolvedor de Software Sênior",
    company: "Stefanini IT Solutions",
    start: "Out 2024",
    end: "Atual",
    current: true,
    summary:
      "Definição de arquitetura, coordenação técnica de APIs e microsserviços e mentoria de desenvolvedores.",
    highlights: [
      "Arquiteturas orientadas a domínio (DDD) com CQRS e Event Sourcing em sistemas críticos.",
      "Microsserviços corporativos com Spring Boot e Quarkus, segurança com OAuth2 e Spring Security.",
      "APIs REST e GraphQL com Nest.js e TypeScript, integrações via TypeORM e Prisma.",
      "Mensageria distribuída com Apache Kafka entre microsserviços.",
      "Code reviews, mentoria de desenvolvedores pleno e júnior e definição de padrões de design system no frontend React.",
    ],
    stack: ["C#", ".NET Core", "Java", "Spring Boot", "Quarkus", "Nest.js", "React", "Kafka"],
  },
  {
    role: "Desenvolvedor de Software Pleno",
    company: "Stefanini IT Solutions",
    start: "Abr 2022",
    end: "Out 2024",
    summary: "Desenvolvimento Full Stack em múltiplos ecossistemas para aplicações corporativas.",
    highlights: [
      "Aplicações web em .NET Core com DDD, CQRS, FluentValidation e AutoFac.",
      "Microsserviços com Spring Boot e Quarkus, Hibernate/JPA e Apache Kafka.",
      "APIs REST e GraphQL com Nest.js, autenticação com JWT e OAuth2.",
      "Interfaces em React com Redux e Styled Components.",
      "Testes automatizados com xUnit, Moq, JUnit, Mockito, Jest e React Testing Library.",
    ],
    stack: ["C#", ".NET Core", "Java", "Spring Boot", "Nest.js", "React", "Oracle", "PostgreSQL"],
  },
  {
    role: "Desenvolvedor Full Stack — Web e Desktop",
    company: "Tecsystem — Soluções em Software",
    start: "Jul 2021",
    end: "Abr 2022",
    summary: "Aplicações web e desktop em .NET, com foco em processos internos.",
    highlights: [
      "Aplicações web em .NET Core e C# com Entity Framework Core e NHibernate.",
      "Interfaces com JavaScript, Kendo UI e Razor Pages.",
      "Modelagem e otimização de bancos SQL Server e Oracle (procedures, triggers e funções).",
    ],
    stack: ["C#", ".NET Core", "Razor Pages", "Kendo UI", "SQL Server", "Oracle"],
  },
  {
    role: "Desenvolvedor",
    company: "IQTmais — Instituto de Qualificação Técnica",
    start: "Nov 2019",
    end: "Jul 2021",
    summary: "Desenvolvimento e manutenção de aplicações web.",
    highlights: [
      "Aplicações web responsivas com JavaScript, React e Redux.",
      "Modelagem e manutenção de bancos MySQL e Oracle.",
    ],
    stack: ["JavaScript", "React", "Redux", "MySQL", "Oracle"],
  },
  {
    role: "Desenvolvedor Back-end Java",
    company: "Essencial Gestão Pública",
    start: "Jun 2019",
    end: "Dez 2019",
    summary: "APIs e automação de processos para a gestão pública.",
    highlights: [
      "APIs REST com Java, Spring Boot, Hibernate e JPA.",
      "Automação de processos de negócio com Camunda BPM e BPMN.",
    ],
    stack: ["Java", "Spring Boot", "Hibernate", "Camunda", "MySQL", "Oracle"],
  },
  {
    role: "Estagiário de TI",
    company: "FDCI",
    start: "Ago 2018",
    end: "Jun 2019",
    summary: "Apoio ao desenvolvimento web e suporte técnico.",
    highlights: [
      "Aplicações web com JavaScript, HTML5 e Bootstrap.",
      "Suporte técnico e consultas em bancos Oracle.",
    ],
    stack: ["JavaScript", "HTML5", "Bootstrap", "Oracle"],
  },
];
