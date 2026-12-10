import { contactSchema, type ContactInput } from "@/lib/contact";

/**
 * Contact form endpoint. Delivery is configured through environment variables:
 *   RESEND_API_KEY + CONTACT_TO_EMAIL (+ optional CONTACT_FROM_EMAIL)  → email via Resend
 *   CONTACT_WEBHOOK_URL                                               → Slack / Discord / Zapier webhook
 * With neither configured the route answers 503 and the form tells the visitor to email directly.
 * It never reports success unless a provider accepted the message.
 */

const hits = new Map<string, number[]>();
function rateLimited(ip: string, limit = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > limit;
}

async function sendResend(d: ContactInput) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return null;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: d.email,
      subject: `[Portfolio] ${d.subject}`,
      text: `From: ${d.name} <${d.email}>\n\n${d.message}`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  return res.ok;
}

async function sendWebhook(d: ContactInput) {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return null;
  const text = `New portfolio message from ${d.name} <${d.email}>\nSubject: ${d.subject}\n\n${d.message}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // `text` for Slack, `content` for Discord, raw fields for Zapier and friends.
    body: JSON.stringify({ text, content: text.slice(0, 2000), name: d.name, email: d.email, subject: d.subject, message: d.message }),
    signal: AbortSignal.timeout(10_000),
  });
  return res.ok;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return Response.json({ error: "Please fix the highlighted fields.", fieldErrors }, { status: 422 });
  }

  // Honeypot tripped: accept silently, send nothing.
  if (parsed.data.website) return Response.json({ ok: true });

  try {
    const results = await Promise.all([sendResend(parsed.data), sendWebhook(parsed.data)]);
    const configured = results.filter((r) => r !== null);
    if (!configured.length) {
      return Response.json({ error: "not_configured" }, { status: 503 });
    }
    if (!configured.some(Boolean)) {
      return Response.json({ error: "delivery_failed" }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }
}
