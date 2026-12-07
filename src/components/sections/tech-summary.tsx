import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { highlightedSkills } from "@/data/skills";
import { Section } from "@/components/ui/section";

export function TechSummary() {
  return (
    <Section
      id="tecnologias"
      title="Backend e frontend, no ecossistema que o problema pede"
      description="Atuo em diferentes linguagens e ecossistemas, escolhendo a ferramenta adequada a cada problema."
    >
      <div className="grid gap-10 md:grid-cols-2 md:gap-12">
        {highlightedSkills.map((group) => (
          <div key={group.id}>
            <h3 className="border-b border-emerald-400/60 pb-3 text-lg font-medium text-emerald-400">{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item} className="border-b border-graphite-800 py-3 font-display text-2xl font-medium text-white sm:text-3xl">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link href="/about#competencias" className="mt-8 inline-flex items-center gap-1 text-[15px] font-medium text-emerald-400 hover:text-emerald-300">
        Ver todas as competências <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </Section>
  );
}
