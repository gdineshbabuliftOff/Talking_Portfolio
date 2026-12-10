"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { contactSchema, type ContactField } from "@/lib/contact";

type Values = Record<ContactField, string> & { website: string };
type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string; mailto?: boolean };

const initial: Values = { name: "", email: "", subject: "", message: "", website: "" };

const fields: { id: ContactField; label: string; type?: string; autoComplete?: string; textarea?: boolean; half?: boolean }[] = [
  { id: "name", label: "Your name", autoComplete: "name", half: true },
  { id: "email", label: "Email address", type: "email", autoComplete: "email", half: true },
  { id: "subject", label: "Subject" },
  { id: "message", label: "Message", textarea: true },
];

function validate(values: Values) {
  const parsed = contactSchema.safeParse(values);
  const errors: Partial<Record<ContactField, string>> = {};
  if (!parsed.success) for (const i of parsed.error.issues) errors[i.path[0] as ContactField] ??= i.message;
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(initial);
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [serverErrors, setServerErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const errors = { ...validate(values), ...serverErrors };
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject || "Hello Dinesh")}&body=${encodeURIComponent(values.message)}`;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    setServerErrors({});
    const current = validate(values);
    if (Object.keys(current).length) {
      document.getElementById(`cf-${Object.keys(current)[0]}`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus({ kind: "sent" });
        setValues(initial);
        setTouched({});
        return;
      }
      if (res.status === 422 && json.fieldErrors) {
        setServerErrors(json.fieldErrors);
        setStatus({ kind: "idle" });
        return;
      }
      if (res.status === 503) {
        setStatus({ kind: "error", message: "The form isn't connected to an inbox yet.", mailto: true });
        return;
      }
      setStatus({ kind: "error", message: json.error && json.error !== "delivery_failed" ? json.error : "Your message couldn't be delivered.", mailto: true });
    } catch {
      setStatus({ kind: "error", message: "Network error — your message wasn't sent.", mailto: true });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="panel flex flex-col items-start gap-4 p-8" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-cyan/15 text-cyan">
          <Check className="size-6" aria-hidden="true" />
        </span>
        <p className="text-2xl display">Message received.</p>
        <p className="text-mist">Thanks for reaching out — I&apos;ll reply to your email soon.</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="chip mt-2 text-snow hover:border-cyan">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="panel relative grid gap-5 p-6 sm:grid-cols-2 md:p-8" aria-describedby="cf-status">
      {fields.map((f) => {
        const err = touched[f.id] ? errors[f.id] : undefined;
        const common = {
          id: `cf-${f.id}`,
          name: f.id,
          value: values[f.id],
          autoComplete: f.autoComplete,
          "aria-invalid": Boolean(err),
          "aria-describedby": err ? `cf-${f.id}-err` : undefined,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            setValues((v) => ({ ...v, [f.id]: e.target.value }));
            setServerErrors((s) => ({ ...s, [f.id]: undefined }));
          },
          onBlur: () => setTouched((t) => ({ ...t, [f.id]: true })),
          className: `peer w-full rounded-xl border bg-void/60 px-4 pb-3 pt-6 text-snow outline-none transition-colors focus:border-cyan ${
            err ? "border-[#FF7A90]" : "border-line"
          }`,
          placeholder: " ",
        };
        return (
          <div key={f.id} className={`relative ${f.half ? "" : "sm:col-span-2"}`}>
            {f.textarea ? <textarea rows={6} {...common} /> : <input type={f.type ?? "text"} {...common} />}
            <label
              htmlFor={`cf-${f.id}`}
              className="pointer-events-none absolute left-4 top-2 font-mono text-[0.62rem] uppercase tracking-[0.15em] text-dim transition-colors peer-focus:text-cyan"
            >
              {f.label}
            </label>
            {err ? (
              <p id={`cf-${f.id}-err`} className="mt-1.5 text-xs text-[#FF9AAC]">
                {err}
              </p>
            ) : null}
          </div>
        );
      })}

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))} />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <div id="cf-status" role="status" aria-live="polite" className="text-sm">
          {status.kind === "error" ? (
            <p className="text-[#FF9AAC]">
              {status.message}{" "}
              {status.mailto ? (
                <a href={mailto} className="text-snow underline underline-offset-4 hover:text-cyan">
                  Email me directly instead
                </a>
              ) : null}
            </p>
          ) : (
            <p className="text-dim">I usually reply within a couple of days.</p>
          )}
        </div>
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="group inline-flex items-center justify-center gap-3 rounded-full bg-snow px-7 py-4 text-sm font-medium text-void transition-colors hover:bg-cyan disabled:opacity-60"
        >
          {status.kind === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
          {status.kind === "sending" ? "Sending…" : "Send message"}
          {status.kind !== "sending" ? <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /> : null}
        </button>
      </div>
    </form>
  );
}
