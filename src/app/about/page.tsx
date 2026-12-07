import { Download, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";
import { focusAreas, methodologies, skillGroups } from "@/data/skills";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag";
import { TrackedLink } from "@/components/ui/tracked-link";
import { buttonClasses } from "@/components/ui/button";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { CtaSection } from "@/components/sections/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sobre",
  description:
    "Trajetória de Herick Marçal: 6 anos desenvolvendo sistemas empresariais com Java, C#, Node.js, Python e React. Experiência, competências e formação.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Section title="Engenharia de software com foco no negócio" headingLevel="h1" className="pb-8 sm:pb-12">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-5 text-base leading-relaxed text-graphite-300 sm:text-lg">
            {profile.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <aside className="h-fit rounded-xl border border-graphite-800 bg-graphite-900/50 p-6">
            <dl className="grid gap-4 text-sm">
              <div>
                <dt className="text-sm text-graphite-400">Cargo atual</dt>
                <dd className="mt-1 text-white">{experiences[0].role}</dd>
              </div>
              <div>
                <dt className="text-sm text-graphite-400">Experiência</dt>
                <dd className="mt-1 text-white">{profile.yearsOfExperience} anos</dd>
              </div>
              <div>
                <dt className="text-sm text-graphite-400">Localização</dt>
                <dd className="mt-1 text-white">{profile.location}</dd>
              </div>
            </dl>
            <TrackedLink
              event="resume_download"
              eventProps={{ source: "about" }}
              href={profile.resumePath}
              download="Curriculo-Herick-Marcal.pdf"
              className={buttonClasses({ variant: "secondary", className: "mt-6 w-full" })}
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Baixar currículo (PDF)
            </TrackedLink>
          </aside>
        </div>
      </Section>

      <Section id="areas" title="Áreas de atuação" className="border-t border-graphite-900">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area) => (
            <li key={area.title} className="rounded-xl border border-graphite-800 bg-graphite-900/50 p-5">
              <h3 className="font-semibold text-white">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-graphite-300">{area.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experiencia" title="Experiência profissional" className="border-t border-graphite-900">
        <ExperienceTimeline items={experiences} detailed />
      </Section>

      <Section id="competencias" title="Competências técnicas" className="border-t border-graphite-900">
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <h3 className="text-sm text-graphite-400">{group.label}</h3>
              <TagList items={group.items} className="mt-3" />
            </div>
          ))}
        </div>
      </Section>

      <Section id="metodologias" title="Metodologias de trabalho" className="border-t border-graphite-900">
        <TagList items={methodologies} />
      </Section>

      <Section id="formacao" title="Formação" className="border-t border-graphite-900">
        <ul className="grid gap-4 sm:grid-cols-2">
          {profile.education.map((item) => (
            <li key={item.course} className="flex gap-4 rounded-xl border border-graphite-800 bg-graphite-900/50 p-5">
              <GraduationCap className="h-6 w-6 shrink-0 text-emerald-400" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-white">{item.course}</h3>
                <p className="text-sm text-graphite-300">{item.institution}</p>
                <p className="mt-1 text-xs text-graphite-400">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <CtaSection />
    </>
  );
}
