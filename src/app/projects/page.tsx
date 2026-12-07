import { projects } from "@/data/projects";
import { Section } from "@/components/ui/section";
import { ProjectCard } from "@/components/projects/project-card";
import { CtaSection } from "@/components/sections/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Projetos",
  description:
    "Projetos autorais e demonstrativos de Herick Marçal: SaaS empresarial, plataforma de integrações e automação inteligente com IA.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <Section
       
        title="Projetos autorais e demonstrativos"
        description="Por confidencialidade, projetos de clientes e empregadores não são divulgados. Os projetos abaixo foram criados para demonstrar, de forma aberta, como desenvolvo soluções completas."
        headingLevel="h1"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} headingLevel="h2" />
          ))}
        </div>
      </Section>
      <CtaSection />
    </>
  );
}
