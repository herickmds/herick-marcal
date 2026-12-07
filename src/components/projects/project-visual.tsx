import type { Project } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Diagrama esquemático das camadas do projeto, da interface à infraestrutura.
 * Usado enquanto não houver screenshots reais; não simula uma captura de tela.
 */
export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  const layers = project.architecture.layers;
  return (
    <figure className={cn("rounded-lg bg-graphite-950 p-4 ring-1 ring-graphite-800 sm:p-5", className)}>
      <ol className="flex flex-col items-center gap-1.5">
        {layers.map((layer, index) => (
          <li
            key={layer.name}
            className={cn(
              "w-full rounded px-3 py-2 text-center text-[13px] font-medium",
              index === 0 ? "bg-emerald-400 text-ink" : "bg-graphite-850 text-graphite-200 ring-1 ring-inset ring-graphite-700",
            )}
            style={{ width: `${100 - index * 6}%` }}
          >
            {layer.name}
          </li>
        ))}
      </ol>
      <figcaption className="sr-only">Diagrama das camadas de {project.name}</figcaption>
    </figure>
  );
}
