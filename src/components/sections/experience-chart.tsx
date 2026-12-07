import type { Experience } from "@/types";
import { cn } from "@/lib/utils";

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

/** Converte "Out 2024" em meses absolutos. "Atual" usa o mês do build (definido em next.config.ts). */
function toMonths(label: string): number {
  if (label === "Atual") {
    const [year, month] = (process.env.NEXT_PUBLIC_BUILD_MONTH ?? "2026-12").split("-").map(Number);
    return year * 12 + (month - 1);
  }
  const [month, year] = label.split(" ");
  return Number(year) * 12 + MESES.indexOf(month);
}

/** Trajetória desenhada em escala real de tempo: uma linha por cargo, barra do início ao fim. */
export function ExperienceChart({ items }: { items: Experience[] }) {
  const rows = items.map((item) => ({ item, from: toMonths(item.start), to: toMonths(item.end) + 1 }));
  const firstYear = Math.floor(Math.min(...rows.map((r) => r.from)) / 12);
  const lastYear = Math.ceil(Math.max(...rows.map((r) => r.to)) / 12);
  const start = firstYear * 12;
  const span = lastYear * 12 - start;
  const pct = (months: number) => `${((months - start) / span) * 100}%`;
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);

  return (
    <figure>
      <div className="grid gap-x-8 md:grid-cols-[17rem_minmax(0,1fr)]">
        <div aria-hidden="true" className="hidden md:block" />
        <div aria-hidden="true" className="relative mb-3 h-5 text-[13px] tabular-nums text-graphite-400">
          {years.map((year, i) => (
            <span
              key={year}
              className={cn(
                "absolute -translate-x-1/2",
                i % 2 === 1 && "hidden sm:inline",
                i === 0 && "translate-x-0",
                i === years.length - 1 && "-translate-x-full",
              )}
              style={{ left: pct(year * 12) }}
            >
              {year}
            </span>
          ))}
        </div>
      </div>

      <ol className="border-t border-graphite-800">
        {rows.map(({ item, from, to }) => (
          <li
            key={`${item.company}-${item.role}`}
            className="grid gap-x-8 gap-y-2 border-b border-graphite-800 py-4 md:grid-cols-[17rem_minmax(0,1fr)] md:items-center"
          >
            <div>
              <p className="text-[15px] font-medium leading-snug text-white">{item.role}</p>
              <p className="text-sm text-graphite-400">
                {item.company} · {item.start} – {item.end === "Atual" ? "atual" : item.end}
              </p>
            </div>
            <div aria-hidden="true" className="relative h-7">
              {years.map((year) => (
                <span key={year} className="absolute inset-y-0 w-px bg-graphite-800" style={{ left: pct(year * 12) }} />
              ))}
              <span
                className={cn(
                  "absolute inset-y-1 rounded-sm",
                  item.current ? "bg-emerald-400" : "bg-graphite-600",
                )}
                style={{ left: pct(from), width: `calc(${pct(to)} - ${pct(from)})` }}
              />
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-graphite-400">
        Cada barra vai do início ao fim do cargo, na mesma escala de tempo. Em verde, a posição atual.
      </figcaption>
    </figure>
  );
}
