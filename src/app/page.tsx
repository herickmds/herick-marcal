import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { TechSummary } from "@/components/sections/tech-summary";
import { ExperienceSummary } from "@/components/sections/experience-summary";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { CtaSection } from "@/components/sections/cta-section";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | Desenvolvedor Full Stack PJ` },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechSummary />
      <ExperienceSummary />
      <FeaturedProjects />
      <CtaSection />
    </>
  );
}
