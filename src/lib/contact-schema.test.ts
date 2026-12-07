import { describe, expect, it } from "vitest";
import { contactSchema, isLikelySpam, leadCategoryOf, MIN_FILL_TIME_MS } from "./contact-schema";

const valid = {
  name: "Maria Souza",
  email: "maria@empresa.com",
  company: "Empresa X",
  opportunity: "contratacao-pj",
  message: "Gostaria de conversar sobre uma alocação PJ remota.",
  website: "",
  startedAt: 1_000,
};

describe("contactSchema", () => {
  it("aceita uma mensagem válida", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("aceita empresa vazia (campo opcional)", () => {
    expect(contactSchema.safeParse({ ...valid, company: "" }).success).toBe(true);
  });

  it.each([
    ["name", { name: "A" }],
    ["email", { email: "email-invalido" }],
    ["opportunity", { opportunity: "qualquer" }],
    ["message", { message: "curta" }],
  ])("rejeita %s inválido", (field, override) => {
    const result = contactSchema.safeParse({ ...valid, ...override });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path[0]).toBe(field);
  });
});

describe("isLikelySpam", () => {
  it("detecta o campo isca preenchido", () => {
    expect(isLikelySpam({ website: "http://spam", startedAt: 0 }, 60_000)).toBe(true);
  });

  it("detecta envio rápido demais", () => {
    expect(isLikelySpam({ website: "", startedAt: 0 }, MIN_FILL_TIME_MS - 1)).toBe(true);
  });

  it("aceita envio humano", () => {
    expect(isLikelySpam({ website: "", startedAt: 0 }, MIN_FILL_TIME_MS + 1)).toBe(false);
  });
});

describe("leadCategoryOf", () => {
  it("separa recrutamento de oportunidades comerciais", () => {
    expect(leadCategoryOf("oportunidade-profissional")).toBe("recrutamento");
    expect(leadCategoryOf("contratacao-pj")).toBe("comercial");
    expect(leadCategoryOf("outro")).toBe("outro");
  });
});
