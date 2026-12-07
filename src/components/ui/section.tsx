import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

interface SectionProps {
  id?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  headingLevel?: "h1" | "h2";
}

/** Seção padrão: título que diz o ponto da seção, descrição opcional e conteúdo. */
export function Section({ id, title, description, children, className, headingLevel = "h2" }: SectionProps) {
  const Heading = headingLevel;
  const headingId = id ? `${id}-titulo` : undefined;
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={cn("py-16 sm:py-24", className)}>
      <Container>
        {title && (
          <header className="mb-10 grid gap-4 sm:mb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
            <Heading
              id={headingId}
              className={cn(
                "font-medium leading-[1.05] text-white text-balance",
                headingLevel === "h1" ? "text-4xl sm:text-6xl" : "text-3xl sm:text-[2.75rem]",
              )}
            >
              {title}
            </Heading>
            {description && <p className="max-w-xl text-base leading-relaxed text-graphite-300 sm:text-lg">{description}</p>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
