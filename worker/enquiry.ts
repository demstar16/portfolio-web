/**
 * Enquiry handler for POST /api/enquiry (called from worker/index.ts).
 *
 * Validates the enquiry form and emails it to you through Resend's HTTP API.
 * (Nodemailer needs raw SMTP sockets, which Cloudflare's runtime doesn't
 * support reliably, so this uses fetch instead.)
 *
 * Environment variables (Cloudflare dashboard, or .dev.vars locally):
 *   RESEND_API_KEY  required, secret (set in the Cloudflare dashboard)
 *   ENQUIRY_TO      required, set in wrangler.jsonc "vars"
 *   ENQUIRY_FROM    optional, defaults to Resend's shared test sender, which
 *                   can only deliver to your own Resend account email
 */

export interface Env {
  RESEND_API_KEY?: string;
  ENQUIRY_TO?: string;
  ENQUIRY_FROM?: string;
}

const PROJECT_TYPES: Record<string, string> = {
  website: "Website",
  "custom-build": "Custom app or tool",
  cloud: "Cloud / Power Platform",
  role: "A full-time role or contract",
  other: "Something else",
};

const json = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

/** Remove line breaks so user input can never inject extra email headers. */
const oneLine = (value: string): string => value.replace(/[\r\n]+/g, " ").trim();

export const handleEnquiry = async (request: Request, env: Env): Promise<Response> => {
  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const str = (key: string): string => (typeof data[key] === "string" ? (data[key] as string) : "");

  // Honeypot: real visitors never see or fill this field. Pretend success.
  if (str("company")) return json({ ok: true });

  const name = oneLine(str("name"));
  const email = oneLine(str("email"));
  const phone = oneLine(str("phone"));
  const type = str("type");
  const message = str("message").trim();

  const errors: Record<string, string> = {};
  if (name.length < 1 || name.length > 100) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200)
    errors.email = "Please enter a valid email address.";
  if (phone && !/^[0-9+()\-.\s]{6,30}$/.test(phone)) errors.phone = "Please enter a valid phone number.";
  if (!(type in PROJECT_TYPES)) errors.type = "Please choose what you're after.";
  if (message.length < 10 || message.length > 4000)
    errors.message = "Please add a little more detail (10 to 4000 characters).";

  if (Object.keys(errors).length > 0) return json({ error: "Please check the form.", errors }, 400);

  if (!env.RESEND_API_KEY || !env.ENQUIRY_TO) {
    console.error("Missing RESEND_API_KEY or ENQUIRY_TO");
    return json({ error: "The form isn't set up yet. Please email me directly." }, 500);
  }

  const projectType = PROJECT_TYPES[type];
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Looking for: ${projectType}`,
    "",
    "Brief:",
    message,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.ENQUIRY_FROM || "Website enquiries <onboarding@resend.dev>",
      to: [env.ENQUIRY_TO],
      reply_to: email,
      subject: `Portfolio enquiry: ${projectType} from ${name}`.slice(0, 200),
      text,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return json({ error: "Couldn't send your enquiry. Please email me directly." }, 502);
  }

  return json({ ok: true });
};
