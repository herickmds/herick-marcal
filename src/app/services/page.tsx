import {
  Bot,
  Braces,
  Check,
  Compass,
  Layers,
  LayoutTemplate,
  RefreshCw,
  Rocket,
  Server,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { engagementModels, services } from "@/data/services";
import type { ServiceIcon } from "@/types";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Serviços",
  description:
    "Desenvolvimento Full Stack, backend, frontend, APIs, integrações, automação, MVPs e consultoria técnica. Alocação PJ, projeto fechado ou contrato recorrente.",
  path: "/services",
});

const icons: Record<ServiceIcon, LucideIcon> = {
  layers: Layers,
  server: Server,
  layout: LayoutTemplate,
  braces: Braces,
  workflow: Workflow,
  bot: Bot,
  refresh: RefreshCw,
  rocket: Rocket,
  compass: Compass,
};

export default function ServicesPage() {
  return (
    <>
      <Section
       
        title="Como posso ajudar"
        description="Do primeiro MVP à evolução de sistemas em produção, atuo em todas as etapas do desenvolvimento de software."
        headingLevel="h1"
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <li key={service.id}>
                <Reveal delay={(index % 3) * 0.06} className="h-full">
                  <div className="h-full rounded-xl border border-graphite-800 bg-graphite-900/50 p-6 transition-colors hover:border-graphite-600">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-graphite-800 text-emerald-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 font-semibold text-white">{service.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-graphite-300">{service.description}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section
        id="modalidades"
       
        title="Modalidades de contratação"
        description="Valores definidos conforme escopo e modalidade, após uma conversa inicial."
        className="border-t border-graphite-900"
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {engagementModels.map((model) => (
            <li key={model.id} className="rounded-xl border border-graphite-800 bg-graphite-900/50 p-6">
              <h3 className="text-lg font-semibold text-white">{model.title}</h3>
              <p className="mt-2 text-sm text-graphite-300">{model.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-graphite-300">
                {model.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <CtaSection
        title="Conte o que você precisa e encontramos juntos o melhor formato de trabalho."
        buttonLabel="Solicitar uma conversa"
      />
    </>
  );
}
