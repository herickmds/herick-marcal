import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCard } from "@/components/projects/project-card";

export function FeaturedProjects() {
  return (
    <Section
      id="projetos"
     
      title="Projetos autorais"
      description="Projetos demonstrativos, desenvolvidos de forma autoral, que mostram como abordo problemas comuns de negócio."
      className="border-t border-graphite-900"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 3).map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.08} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
      <Link href="/projects" className="mt-8 inline-flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300">
        Ver todos os projetos <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </Section>
  );
}
