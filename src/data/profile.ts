import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Herick Marçal",
  fullName: "Herick Marçal dos Santos",
  title: "Full Stack Software Engineer",
  tagline:
    "Transformo necessidades de negócio em soluções de software, desde a arquitetura até a implementação e evolução do produto.",
  yearsOfExperience: 6,
  location: "Brasil — Remoto",
  summary: [
    "Sou desenvolvedor Full Stack com mais de 6 anos de experiência construindo sistemas empresariais em produção. Atuo de ponta a ponta: modelagem do domínio, APIs, integrações, banco de dados e interfaces.",
    "Trabalho com os ecossistemas Java (Spring Boot, Quarkus), C# (.NET Core), Node.js (Nest.js) e Python, e com React, Next.js e TypeScript no frontend. Tenho experiência com arquitetura orientada a domínio (DDD), CQRS, microsserviços e mensageria com Apache Kafka.",
    "Hoje, como desenvolvedor sênior, também conduzo code reviews e oriento desenvolvedores, com foco em código limpo, testes automatizados e entregas previsíveis.",
  ],
  photo: {
    src: "/images/herick-marcal.jpg",
    alt: "Fotografia de Herick Marçal, sorrindo, de óculos e blazer escuro, em frente aos monitores do seu ambiente de trabalho",
  },
  resumePath: "/resume.pdf",
  contact: {
    email: "herick.marcalsantos@gmail.com",
    whatsappDisplay: "+55 28 99987-1397",
    whatsappUrl: "https://wa.me/5528999871397",
    linkedinUrl: "https://www.linkedin.com/in/herick-marcal",
    githubUrl: "https://github.com/herickmds",
    githubUser: "herickmds",
  },
  education: [
    {
      course: "Técnico em Informática",
      institution: "IFES — Campus Cachoeiro de Itapemirim",
      detail: "Ensino médio integrado ao curso técnico",
    },
  ],
};
