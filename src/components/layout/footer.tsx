import Link from "next/link";
import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { navLinks } from "@/components/navigation/nav-links";
import { Container } from "@/components/ui/section";
import { Logo } from "@/components/layout/logo";
import { TrackedLink } from "@/components/ui/tracked-link";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

export function Footer() {
  const { contact } = profile;
  return (
    <footer className="border-t border-graphite-800 bg-graphite-950">
      <Container className="grid gap-10 py-12 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-graphite-400">
            {profile.title}. {profile.location}. Disponível para contratos PJ e oportunidades remotas.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-sm text-graphite-400">Páginas</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-graphite-300 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm text-graphite-400">Contato</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <TrackedLink
                event="email_click"
                eventProps={{ source: "footer" }}
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 text-graphite-300 hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> E-mail
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                event="linkedin_click"
                eventProps={{ source: "footer" }}
                href={contact.linkedinUrl}
                external
                className="inline-flex items-center gap-2 text-graphite-300 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                event="github_click"
                eventProps={{ source: "footer" }}
                href={contact.githubUrl}
                external
                className="inline-flex items-center gap-2 text-graphite-300 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" /> GitHub
              </TrackedLink>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="border-t border-graphite-800 py-6">
        <p className="text-xs text-graphite-400">
          © {profile.name}. Feito com Next.js e TypeScript.
        </p>
      </Container>
    </footer>
  );
}
