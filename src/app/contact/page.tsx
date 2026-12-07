import { Section } from "@/components/ui/section";
import { ContactChannels } from "@/components/contact/contact-channels";
import { ContactForm } from "@/components/contact/contact-form";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contato",
  description:
    "Fale com Herick Marçal sobre contratação PJ, oportunidades profissionais, desenvolvimento de projetos ou consultoria. E-mail, WhatsApp, LinkedIn e formulário.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Section
     
      title="Vamos conversar"
      description="Contratação PJ, oportunidade profissional ou um projeto para tirar do papel: envie uma mensagem pelo canal que preferir."
      headingLevel="h1"
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="mb-4 text-sm text-graphite-400">Canais diretos</h2>
          <ContactChannels source="contact-page" />
        </div>
        <div className="rounded-xl border border-graphite-800 bg-graphite-900/50 p-5 sm:p-8">
          <h2 className="mb-6 text-lg font-semibold text-white">Enviar mensagem</h2>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
