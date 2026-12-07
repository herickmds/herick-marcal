import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { TagList } from "@/components/ui/tag";
import { ProjectVisual } from "@/components/projects/project-visual";
import { ProjectStatusBadge } from "@/components/projects/project-status";

export function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-graphite-800 bg-graphite-900/50 p-5 transition-colors hover:border-graphite-600">
      <ProjectVisual project={project} />

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-[13px] font-medium text-emerald-400">{project.category}</span>
        <ProjectStatusBadge status={project.status} />
      </div>

      <Heading className="mt-3 text-lg font-semibold text-white">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-xl">
          {project.name}
        </Link>
      </Heading>
      <p className="mt-2 text-sm leading-relaxed text-graphite-300">{project.summary}</p>

      <div className="mt-4">
        <ul aria-label="Principais funcionalidades" className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-graphite-400">
          {project.features.slice(0, 4).map((feature) => (
            <li key={feature} className="flex gap-1.5">
              <span aria-hidden="true" className="text-emerald-500">•</span>
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-5">
        <TagList items={project.stack} />
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-emerald-400 group-hover:text-emerald-300">
          Ver detalhes <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
