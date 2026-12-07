import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { experiences } from "@/data/experience";
import { Section } from "@/components/ui/section";
import { ExperienceChart } from "@/components/sections/experience-chart";

export function ExperienceSummary() {
  return (
    <Section
      id="experiencia"
      title="Sistemas empresariais em produção"
      description="Consultoria de tecnologia, software house e gestão pública, atuando em backend, frontend, integrações e arquitetura."
    >
      <ExperienceChart items={experiences} />
      <Link href="/about#experiencia" className="mt-8 inline-flex items-center gap-1 text-[15px] font-medium text-emerald-400 hover:text-emerald-300">
        Ver o que fiz em cada posição <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </Section>
  );
}
