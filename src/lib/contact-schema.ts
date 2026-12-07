import { z } from "zod";
import { opportunityTypes } from "@/data/services";
import type { LeadCategory, OpportunityType } from "@/types";

const opportunityValues = opportunityTypes.map((type) => type.value) as [OpportunityType, ...OpportunityType[]];

/** Tempo mínimo (ms) entre abrir o formulário e enviar. Envios mais rápidos são tratados como spam. */
export const MIN_FILL_TIME_MS = 3000;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(100, "Nome muito longo."),
  email: z.string().trim().email("Informe um e-mail válido.").max(160, "E-mail muito longo."),
  company: z.string().trim().max(120, "Nome da empresa muito longo.").optional().default(""),
  opportunity: z.enum(opportunityValues, { message: "Selecione o tipo de oportunidade." }),
  message: z
    .string()
    .trim()
    .min(20, "Escreva uma mensagem com pelo menos 20 caracteres.")
    .max(4000, "Mensagem muito longa (máximo de 4000 caracteres)."),
  /** Campo isca: deve permanecer vazio (verificado em `isLikelySpam`, não aqui, para o robô não perceber). */
  website: z.string().max(500).optional().default(""),
  /** Momento em que o formulário foi exibido (epoch ms). */
  startedAt: z.number().int().positive(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export function isLikelySpam(data: Pick<ContactData, "website" | "startedAt">, now = Date.now()) {
  if (data.website && data.website.length > 0) return true;
  return now - data.startedAt < MIN_FILL_TIME_MS;
}

export function leadCategoryOf(opportunity: OpportunityType): LeadCategory {
  return opportunityTypes.find((type) => type.value === opportunity)?.category ?? "outro";
}

export function opportunityLabelOf(opportunity: OpportunityType): string {
  return opportunityTypes.find((type) => type.value === opportunity)?.label ?? opportunity;
}
