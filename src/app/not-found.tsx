import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="text-sm text-emerald-400">404</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">Página não encontrada</h1>
      <p className="mt-3 text-graphite-300">O endereço acessado não existe ou foi movido.</p>
      <ButtonLink href="/" className="mt-8">
        Voltar ao início
      </ButtonLink>
    </Container>
  );
}
