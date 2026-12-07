import { contactSchema, isLikelySpam, leadCategoryOf, opportunityLabelOf, type ContactData } from "@/lib/contact-schema";

/**
 * Endpoint serverless do formulário de contato.
 * Não armazena mensagens: apenas valida e encaminha por e-mail via Resend (https://resend.com).
 *
 * Variáveis de ambiente:
 * - RESEND_API_KEY       (obrigatória para envio)
 * - CONTACT_TO_EMAIL     (destinatário; padrão: e-mail do perfil)
 * - CONTACT_FROM_EMAIL   (remetente verificado no Resend)
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Requisição inválida." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Verifique os campos do formulário." }, { status: 422 });
  }

  // Robôs recebem resposta de sucesso para não aprenderem a contornar a verificação.
  if (isLikelySpam(parsed.data)) {
    return Response.json({ message: "Mensagem enviada. Retorno em breve." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY não configurada.");
    return Response.json(
      { error: "O envio pelo formulário está temporariamente indisponível." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(buildEmail(parsed.data)),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("[contact] Falha no provedor de e-mail:", response.status);
      return Response.json({ error: "Não foi possível enviar sua mensagem agora." }, { status: 502 });
    }
  } catch (error) {
    console.error("[contact] Erro ao enviar e-mail:", error instanceof Error ? error.message : error);
    return Response.json({ error: "Não foi possível enviar sua mensagem agora." }, { status: 502 });
  }

  return Response.json({ message: "Obrigado pelo contato! Responderei pelo e-mail informado em breve." });
}

function buildEmail(data: ContactData) {
  const to = process.env.CONTACT_TO_EMAIL || "herick.marcalsantos@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Portfólio <onboarding@resend.dev>";
  const category = leadCategoryOf(data.opportunity);
  const opportunity = opportunityLabelOf(data.opportunity);

  const text = [
    `Nome: ${data.name}`,
    `E-mail: ${data.email}`,
    `Empresa: ${data.company || "—"}`,
    `Tipo de oportunidade: ${opportunity}`,
    `Categoria: ${category}`,
    "",
    data.message,
  ].join("\n");

  return {
    from,
    to: [to],
    reply_to: data.email,
    subject: `[Portfólio · ${category}] ${opportunity} — ${data.name}`,
    text,
  };
}
