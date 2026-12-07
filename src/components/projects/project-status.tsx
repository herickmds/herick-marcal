import type { ProjectStatus } from "@/types";
import { cn } from "@/lib/utils";

const labels: Record<ProjectStatus, string> = {
  "em-desenvolvimento": "Em desenvolvimento",
  publicado: "Publicado",
};

export function ProjectStatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const published = status === "publicado";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[13px]",
        published ? "border-emerald-500/40 text-emerald-300" : "border-amber-400/30 text-amber-200",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", published ? "bg-emerald-400" : "bg-amber-300")} />
      {labels[status]}
    </span>
  );
}
