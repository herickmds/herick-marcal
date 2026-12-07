import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Info } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { Container } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag";
import { TrackedLink } from "@/components/ui/tracked-link";
import { buttonClasses } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/brand-icons";
import { ProjectVisual } from "@/components/projects/project-visual";
import { ProjectStatusBadge } from "@/components/projects/project-status";
import { ProjectViewTracker } from "@/components/projects/project-view-tracker";
import { CtaSection } from "@/components/sections/cta-section";
import { buildMetadata, projectJsonLd, serializeJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({ title: project.name, description: project.summary, path: `/projects/${project.slug}` });
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-graphite-900 py-10">
      <h2 id={id} className="text-xl font-semibold text-white sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 text-graphite-300">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden="true" className="text-emerald-500">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const inProgress = project.status === "em-desenvolvimento";

  return (
    <>
      <ProjectViewTracker slug={project.slug} />
      <article>
        <Container className="max-w-4xl pb-8 pt-12 sm:pt-16">
          <Link href="/projects" className="inline-flex items-center gap-1 text-sm text-graphite-400 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todos os projetos
          </Link>

          {/* 1. Apresentação */}
          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-emerald-400">{project.category}</span>
              <ProjectStatusBadge status={project.status} />
              {project.authorial && (
                <span className="rounded-full border border-graphite-700 px-2.5 py-0.5 text-[13px] text-graphite-300">
                  Projeto autoral · demonstrativo
                </span>
              )}
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">{project.name}</h1>
            <p className="mt-5 text-lg leading-relaxed text-graphite-300">{project.summary}</p>
            <TagList items={project.stack} className="mt-6" />

            <div className="mt-8 flex flex-wrap gap-3">
              {project.demoUrl && (
                <TrackedLink
                  event="project_demo_click"
                  eventProps={{ project: project.slug, source: "project" }}
                  href={project.demoUrl}
                  external
                  className={buttonClasses()}
                >
                  Ver demonstração <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>
              )}
              {project.repoUrl && (
                <TrackedLink
                  event="github_click"
                  eventProps={{ project: project.slug, source: "project" }}
                  href={project.repoUrl}
                  external
                  className={buttonClasses({ variant: "secondary" })}
                >
                  <GithubIcon className="h-4 w-4" /> Código no GitHub
                </TrackedLink>
              )}
            </div>

            {inProgress && (
              <p className="mt-8 flex gap-3 rounded-lg border border-amber-400/25 bg-amber-400/5 p-4 text-sm text-amber-100">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                Este projeto está em desenvolvimento. Demonstração, código-fonte, screenshots e resultados serão
                publicados aqui assim que estiverem disponíveis.
              </p>
            )}
          </header>
        </Container>

        <Container className="max-w-4xl">
          <Block id="problema" title="Problema">
            <p className="leading-relaxed">{project.problem}</p>
          </Block>

          <Block id="objetivos" title="Objetivos">
            <BulletList items={project.objectives} />
          </Block>

          <Block id="solucao" title="Solução">
            <p className="leading-relaxed">{project.solution}</p>
          </Block>

          <Block id="arquitetura" title="Arquitetura">
            <p className="leading-relaxed">{project.architecture.description}</p>
            <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1.2fr]">
              <ProjectVisual project={project} />
              <dl className="grid content-start gap-3 text-sm">
                {project.architecture.layers.map((layer) => (
                  <div key={layer.name} className="rounded-lg border border-graphite-800 bg-graphite-900/50 p-3">
                    <dt className="text-xs text-emerald-400">{layer.name}</dt>
                    <dd className="mt-1 text-graphite-200">{layer.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Block>

          <Block id="tecnologias" title="Tecnologias">
            <TagList items={project.stack} />
          </Block>

          <Block id="funcionalidades" title="Funcionalidades">
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="rounded-md border border-graphite-800 bg-graphite-900/50 px-3 py-2 text-sm text-graphite-200">
                  {feature}
                </li>
              ))}
            </ul>
          </Block>

          <Block id="decisoes" title="Decisões técnicas">
            <dl className="grid gap-4">
              {project.decisions.map((decision) => (
                <div key={decision.title}>
                  <dt className="font-semibold text-white">{decision.title}</dt>
                  <dd className="mt-1 leading-relaxed">{decision.description}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block id="screenshots" title="Screenshots">
            {project.screenshots.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {project.screenshots.map((shot) => (
                  <Image
                    key={shot.src}
                    src={shot.src}
                    alt={shot.alt}
                    width={1280}
                    height={800}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="rounded-lg border border-graphite-800"
                  />
                ))}
              </div>
            ) : (
              <p className="text-sm text-graphite-400">Screenshots serão adicionadas após a publicação da primeira versão.</p>
            )}
          </Block>

          <Block id="resultados" title="Resultados">
            {project.results.length > 0 ? (
              <BulletList items={project.results} />
            ) : (
              <p className="text-sm text-graphite-400">
                Resultados verificáveis serão publicados quando o projeto estiver disponível para demonstração.
              </p>
            )}
          </Block>
        </Container>
      </article>

      <CtaSection title="Precisa de uma solução parecida para o seu negócio? Vamos conversar." />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectJsonLd(project)) }} />
    </>
  );
}
