import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export function CtaSection({
  title = "Tem um projeto, uma oportunidade ou precisa de apoio no desenvolvimento de software? Vamos conversar.",
  buttonLabel = "Entrar em contato",
}: {
  title?: string;
  buttonLabel?: string;
}) {
  return (
    <section aria-labelledby="cta-titulo" className="bg-emerald-400 text-ink">
      <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <h2 id="cta-titulo" className="max-w-3xl text-3xl font-medium leading-[1.08] text-balance sm:text-[2.75rem]">
          {title}
        </h2>
        <ButtonLink href="/contact" variant="dark" className="justify-self-start">
          {buttonLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </Container>
    </section>
  );
}
