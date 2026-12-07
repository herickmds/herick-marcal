import type { Metadata } from "next";
import { profile } from "@/data/profile";
import type { Project } from "@/types";

export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://herickmarcal.dev").replace(/\/$/, ""),
  name: `${profile.name} — ${profile.title}`,
  shortName: profile.name,
  description:
    "Herick Marçal, Full Stack Software Engineer com 6 anos de experiência em Node.js, React, Java, C# e Python. Disponível para contratos PJ remotos.",
  locale: "pt_BR",
  keywords: [
    "Desenvolvedor Full Stack PJ",
    "Full Stack Software Engineer",
    "Desenvolvedor Node.js",
    "Desenvolvedor React",
    "Desenvolvedor de software",
    "Desenvolvimento de sistemas",
    "Software Engineer Brazil",
    "Desenvolvedor remoto",
  ],
};

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function buildMetadata({ title, description, path }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.fullName,
    jobTitle: profile.title,
    url: siteConfig.url,
    image: absoluteUrl(profile.photo.src),
    email: `mailto:${profile.contact.email}`,
    address: { "@type": "PostalAddress", addressCountry: "BR" },
    sameAs: [profile.contact.linkedinUrl, profile.contact.githubUrl],
    knowsAbout: ["Node.js", "React", "TypeScript", "Java", "C#", "Python", "APIs REST", "Microsserviços"],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "pt-BR",
  };
}

export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: absoluteUrl(`/projects/${project.slug}`),
    author: { "@type": "Person", name: profile.name, url: siteConfig.url },
    keywords: project.stack.join(", "),
    inLanguage: "pt-BR",
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
  };
}

/** Serializa JSON-LD com escape de "<" para evitar injeção de HTML. */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
