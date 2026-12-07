"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { opportunityTypes } from "@/data/services";
import { profile } from "@/data/profile";
import { contactSchema, leadCategoryOf } from "@/lib/contact-schema";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { OpportunityType } from "@/types";

type FieldName = "name" | "email" | "company" | "opportunity" | "message";
type Status = "idle" | "sending" | "success" | "error";

const fieldClass =
  "w-full rounded-md border border-graphite-700 bg-graphite-950 px-3.5 py-2.5 text-sm text-white placeholder:text-graphite-400 transition-colors focus:border-emerald-500 focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-emerald-500/30 aria-[invalid=true]:border-red-400";

export function ContactForm() {
  // Momento em que o formulário foi exibido; usado como verificação antispam no servidor.
  // Lido após a montagem (não durante a pré-renderização estática).
  const startedAtRef = useRef(0);
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      opportunity: String(data.get("opportunity") ?? "") as OpportunityType,
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
      startedAt: startedAtRef.current || Date.now(),
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<FieldName, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as FieldName;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      const firstInvalid = form.querySelector<HTMLElement>(`[name="${Object.keys(fieldErrors)[0]}"]`);
      firstInvalid?.focus();
      return;
    }

    setErrors({});
    setStatus("sending");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => ({}))) as { message?: string; error?: string };

      if (!response.ok) {
        setStatus("error");
        setServerMessage(body.error ?? "Não foi possível enviar sua mensagem agora.");
        return;
      }

      trackEvent("contact_form_submit", {
        category: leadCategoryOf(parsed.data.opportunity),
        opportunity: parsed.data.opportunity,
      });
      setStatus("success");
      setServerMessage(body.message ?? "Mensagem enviada. Retorno em breve.");
      form.reset();
    } catch {
      setStatus("error");
      setServerMessage("Falha de conexão. Verifique sua internet e tente novamente.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-6">
        <CheckCircle2 className="h-6 w-6 text-emerald-400" aria-hidden="true" />
        <h3 className="mt-3 text-lg font-semibold text-white">Mensagem enviada</h3>
        <p className="mt-2 text-sm text-graphite-300">{serverMessage}</p>
        <Button variant="secondary" size="sm" className="mt-5" onClick={() => setStatus("idle")}>
          Enviar outra mensagem
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-5" aria-describedby="form-status">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nome" error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={100} className={fieldClass} {...ariaFor("name", errors.name)} />
        </Field>
        <Field id="email" label="E-mail" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={160} className={fieldClass} {...ariaFor("email", errors.email)} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="company" label="Empresa" optional error={errors.company}>
          <input id="company" name="company" type="text" autoComplete="organization" maxLength={120} className={fieldClass} {...ariaFor("company", errors.company)} />
        </Field>
        <Field id="opportunity" label="Tipo de oportunidade" error={errors.opportunity}>
          <select id="opportunity" name="opportunity" required defaultValue="" className={cn(fieldClass, "appearance-none")} {...ariaFor("opportunity", errors.opportunity)}>
            <option value="" disabled>
              Selecione
            </option>
            {opportunityTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="message" label="Mensagem" error={errors.message}>
        <textarea id="message" name="message" rows={6} required maxLength={4000} className={cn(fieldClass, "resize-y")} placeholder="Conte brevemente sobre o projeto ou a oportunidade." {...ariaFor("message", errors.message)} />
      </Field>

      {/* Campo isca para robôs: invisível para pessoas e leitores de tela. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Não preencha este campo</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div id="form-status" aria-live="polite">
        {status === "error" && (
          <p className="flex items-start gap-2 rounded-md border border-red-400/40 bg-red-400/5 p-3 text-sm text-red-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {serverMessage} Se preferir, escreva para{" "}
              <a href={`mailto:${profile.contact.email}`} className="underline underline-offset-2 hover:text-white">
                {profile.contact.email}
              </a>
              .
            </span>
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-graphite-400">
          Seus dados são usados apenas para responder a esta mensagem e não são armazenados neste site.
        </p>
        <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Enviando…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" /> Enviar mensagem
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

function ariaFor(id: FieldName, error?: string) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-erro` : undefined,
  } as const;
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: FieldName;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-graphite-200">
        {label}
        {optional && <span className="ml-1 font-normal text-graphite-400">(opcional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-erro`} className="text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
