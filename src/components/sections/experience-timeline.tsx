import type { Experience } from "@/types";
import { TagList } from "@/components/ui/tag";
import { cn } from "@/lib/utils";

/** Linha do tempo de experiências. `detailed` exibe destaques e stack de cada posição. */
export function ExperienceTimeline({ items, detailed = false }: { items: Experience[]; detailed?: boolean }) {
  return (
    <ol className="relative border-l border-graphite-800">
      {items.map((item) => (
        <li key={`${item.company}-${item.role}`} className="relative pb-10 pl-6 last:pb-0 sm:pl-8">
          <span
            aria-hidden="true"
            className={cn(
              "absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2",
              item.current ? "border-emerald-400 bg-emerald-400" : "border-graphite-600 bg-ink",
            )}
          />
          <p className="text-xs text-graphite-400">
            <time>{item.start}</time> — <time>{item.end}</time>
          </p>
          <h3 className="mt-1 text-base font-semibold text-white sm:text-lg">{item.role}</h3>
          <p className="text-sm text-emerald-400">{item.company}</p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-graphite-300">{item.summary}</p>
          {detailed && (
            <>
              <ul className="mt-3 max-w-2xl space-y-1.5 text-sm text-graphite-300">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span aria-hidden="true" className="text-emerald-500">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <TagList items={item.stack} className="mt-4" />
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
