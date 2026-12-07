"use client";

import { track } from "@vercel/analytics";
import type { LeadCategory } from "@/types";

/**
 * Eventos de conversão. Nenhum dado pessoal do visitante é enviado:
 * apenas o tipo do evento, a origem (página/seção) e a categoria da oportunidade.
 */
export type AnalyticsEvent =
  | "project_view"
  | "project_demo_click"
  | "whatsapp_click"
  | "email_click"
  | "linkedin_click"
  | "github_click"
  | "resume_download"
  | "contact_cta_click"
  | "contact_form_submit";

export interface AnalyticsProps {
  source?: string;
  project?: string;
  category?: LeadCategory;
  opportunity?: string;
}

export function trackEvent(event: AnalyticsEvent, props: AnalyticsProps = {}) {
  try {
    const clean = Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined)) as Record<
      string,
      string
    >;
    track(event, clean);
  } catch {
    // Analytics nunca deve quebrar a navegação.
  }
}
