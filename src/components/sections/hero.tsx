import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { TrackedLink } from "@/components/ui/tracked-link";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

export function Hero() {
  const current = experiences.find((item) => item.current) ?? experiences[0];
  const facts = [
    { value: `${profile.yearsOfExperience} anos`, label: "construindo software em produção" },
    { value: "Sênior", label: `${current.company}, desde ${current.start}` },
    { value: "Full Stack", label: "Java, C#, Node.js, Python e React" },
    { value: "Remoto", label: `${profile.location}, contratos PJ` },
  ];

  return (
    <section aria-labelledby="hero-titulo" className="relative isolate overflow-hidden">
      {/* Fotografia: banda no topo no celular, ocupa o lado direito no desktop */}
      <div className="relative h-[62svh] max-h-[560px] min-h-[340px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:max-h-none lg:w-[60%]">
        <Image
          src={profile.photo.src}
          alt={profile.photo.alt}
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover object-[50%_22%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink via-ink/20 to-transparent lg:hidden" />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-linear-to-r from-ink via-ink/35 to-transparent lg:block" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-40 bg-linear-to-t from-ink to-transparent lg:block" />
      </div>

      <Container className="relative -mt-28 lg:mt-0 lg:flex lg:min-h-[min(calc(100svh-4rem),780px)] lg:items-center">
        <div className="max-w-lg py-6 lg:py-24">
          <p className="inline-flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1 text-sm text-graphite-200 ring-1 ring-graphite-700 backdrop-blur">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
            Disponível para contratos PJ
          </p>

          <h1 id="hero-titulo" className="mt-5 text-6xl font-medium leading-[0.98] text-white sm:text-7xl lg:text-[5.5rem]">
            Herick
            <br />
            Marçal
          </h1>
          <p className="mt-5 font-display text-xl font-medium text-emerald-400 sm:text-2xl">{profile.title}</p>
          <p className="mt-4 text-lg leading-relaxed text-graphite-300 text-pretty">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/projects">
              Ver projetos <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Entrar em contato
            </ButtonLink>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1">
            <TrackedLink
              event="linkedin_click"
              eventProps={{ source: "hero" }}
              href={profile.contact.linkedinUrl}
              external
              className={buttonClasses({ variant: "ghost", className: "-ml-3" })}
            >
              <LinkedinIcon className="h-4 w-4" /> LinkedIn
            </TrackedLink>
            <TrackedLink
              event="github_click"
              eventProps={{ source: "hero" }}
              href={profile.contact.githubUrl}
              external
              className={buttonClasses({ variant: "ghost" })}
            >
              <GithubIcon className="h-4 w-4" /> GitHub
            </TrackedLink>
            <TrackedLink
              event="resume_download"
              eventProps={{ source: "hero" }}
              href={profile.resumePath}
              download="Curriculo-Herick-Marcal.pdf"
              className={buttonClasses({ variant: "ghost" })}
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Currículo
            </TrackedLink>
          </div>
        </div>
      </Container>

      <div className="relative border-y border-graphite-800 bg-ink">
        <Container>
          <dl className="grid grid-cols-2 gap-px bg-graphite-800 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.value} className="bg-ink py-6 pr-4 [&:nth-child(even)]:pl-5 lg:pl-6 lg:first:pl-0">
                <dt className="font-display text-2xl font-medium text-white sm:text-3xl">{fact.value}</dt>
                <dd className="mt-1 text-sm leading-snug text-graphite-400">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
