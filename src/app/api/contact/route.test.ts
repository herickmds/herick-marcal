import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

function request(body: unknown) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const valid = () => ({
  name: "Maria Souza",
  email: "maria@empresa.com",
  company: "",
  opportunity: "oportunidade-profissional",
  message: "Temos uma vaga de engenheiro full stack remoto.",
  website: "",
  startedAt: Date.now() - 10_000,
});

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("retorna 400 para JSON inválido", async () => {
    expect((await POST(request("{"))).status).toBe(400);
  });

  it("retorna 422 para dados inválidos", async () => {
    expect((await POST(request({ ...valid(), email: "x" }))).status).toBe(422);
  });

  it("descarta spam silenciosamente sem chamar o provedor", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const response = await POST(request({ ...valid(), website: "spam" }));
    expect(response.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("retorna 503 quando o envio não está configurado", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await POST(request(valid()))).status).toBe(503);
  });

  it("encaminha a mensagem ao provedor de e-mail", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-key");
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(request(valid()));

    expect(response.status).toBe(200);
    const [, init] = fetchMock.mock.calls[0];
    const sent = JSON.parse(init.body);
    expect(sent.reply_to).toBe("maria@empresa.com");
    expect(sent.subject).toContain("recrutamento");
  });

  it("retorna 502 quando o provedor falha", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 500 })));
    expect((await POST(request(valid()))).status).toBe(502);
  });
});
