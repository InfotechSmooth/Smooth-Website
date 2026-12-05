import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { officeInfo } from "@/lib/data";

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

// Enquiries are delivered to info@smoothinfotech.com (officeInfo.email).
//
// IMPORTANT: Resend's shared testing sender (onboarding@resend.dev) can only
// deliver to the email address of the Resend ACCOUNT itself, so it cannot reach
// info@smoothinfotech.com. To deliver there, verify the sending domain in the
// Resend dashboard and set, in the server environment:
//   RESEND_FROM    e.g. "Smooth Infotech <leads@notifications.smoothinfotech.com>"
// Optional, for testing only: LEAD_NOTIFY_TO overrides the recipient. Leave it
// UNSET in production so enquiries always go to info@smoothinfotech.com.
const FROM_ADDRESS =
  process.env.RESEND_FROM?.trim() || "SmartPayroll Website <onboarding@resend.dev>";
const NOTIFY_TO = process.env.LEAD_NOTIFY_TO?.trim() || officeInfo.email;

type ContactPayload = {
  name: string;
  company?: string;
  email: string;
  phone: string;
  product?: string;
  employees?: string;
  message?: string;
  // Honeypot field — a real visitor never sees or fills this (hidden via
  // CSS in the form). If it arrives non-empty, the submission is a bot.
  website?: string;
};

// --- Validation ---------------------------------------------------------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accepts digits with optional spaces/dashes/parens/leading "+", 7-15 digits.
const PHONE_RE = /^[+]?[\d\s\-().]{7,20}$/;
const MAX_LEN = {
  name: 100,
  company: 150,
  email: 150,
  phone: 20,
  product: 100,
  employees: 20,
  message: 2000,
} as const;

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function validate(body: ContactPayload): string | null {
  const name = clean(body.name);
  const email = clean(body.email);
  const phone = clean(body.phone);

  if (!name || name.length > MAX_LEN.name) return "Please enter a valid name.";
  if (!email || email.length > MAX_LEN.email || !EMAIL_RE.test(email)) {
    return "Please enter a valid email address.";
  }
  if (!phone || phone.length > MAX_LEN.phone || !PHONE_RE.test(phone)) {
    return "Please enter a valid phone number.";
  }
  if (body.company && clean(body.company).length > MAX_LEN.company) return "Company name is too long.";
  if (body.product && clean(body.product).length > MAX_LEN.product) return "Invalid product selection.";
  if (body.employees && clean(body.employees).length > MAX_LEN.employees) return "Invalid selection.";
  if (body.message && clean(body.message).length > MAX_LEN.message) return "Message is too long.";
  return null;
}

// --- Minimal best-effort rate limiting -----------------------------------
// In-memory, per-server-instance. This is a basic deterrent against casual
// abuse / accidental double-submits, not a substitute for a shared store
// (e.g. Upstash/Redis) if the app ever scales to multiple instances or the
// hosting platform runs this as short-lived serverless functions (in which
// case this in-memory map resets per invocation and provides no
// protection — flagged in the audit report).
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  timestamps.push(now);
  hits.set(ip, timestamps);
  return timestamps.length > RATE_LIMIT_MAX;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildEmailHtml(body: ContactPayload) {
  const rows: [string, string | undefined][] = [
    ["Name", body.name],
    ["Company", body.company],
    ["Email", body.email],
    ["Phone", body.phone],
    ["Product interested in", body.product],
    ["Number of employees", body.employees],
  ];

  const rowsHtml = rows
    .filter(([, value]) => Boolean(value))
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px;font-weight:600;color:#0B1220;">${escapeHtml(
          label
        )}</td><td style="padding:6px 12px;color:#334155;">${escapeHtml(String(value))}</td></tr>`
    )
    .join("");

  const messageHtml = body.message
    ? `<p style="margin-top:16px;white-space:pre-wrap;color:#334155;">${escapeHtml(body.message)}</p>`
    : "";

  return `
    <div style="font-family:sans-serif;max-width:600px;">
      <h2 style="color:#0B1220;">New demo request from smoothinfotech.com</h2>
      <table style="border-collapse:collapse;width:100%;">${rowsHtml}</table>
      ${messageHtml}
    </div>
  `;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  // A JSON body of `null` (or any non-object) would otherwise throw below and surface as a 500.
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: real users never populate this hidden field.
  if (clean(body.website)) {
    // Pretend success so bots don't learn to look for a different signal.
    return NextResponse.json({ ok: true, emailSent: false });
  }

  const validationError = validate(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const sanitized: ContactPayload = {
    name: clean(body.name),
    company: clean(body.company) || undefined,
    email: clean(body.email),
    phone: clean(body.phone),
    product: clean(body.product) || undefined,
    employees: clean(body.employees) || undefined,
    message: clean(body.message) || undefined,
  };

  // No Resend API key configured. In local development this is normal, so the
  // form reports success. In production it means enquiries would be lost, so
  // say so instead of showing a false "thanks". Never log the visitor's details.
  if (!resend) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Contact form submitted but RESEND_API_KEY is not set; no email sent (development).");
      return NextResponse.json({ ok: true, emailSent: false });
    }
    console.error("Contact form submitted but RESEND_API_KEY is not set; enquiry could not be delivered.");
    return NextResponse.json(
      { error: "We couldn't send your request right now. Please try again or call us directly." },
      { status: 502 }
    );
  }

  try {
    // The Resend SDK reports API failures (invalid key, unverified sender or
    // domain, rejected recipient) by RETURNING { error } rather than throwing,
    // so both outcomes must be checked or failures look like successes.
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: NOTIFY_TO,
      replyTo: sanitized.email,
      subject: `New demo request: ${sanitized.name}${sanitized.company ? ` (${sanitized.company})` : ""}`,
      html: buildEmailHtml(sanitized),
    });
    if (error) {
      console.error(`Contact form email rejected by Resend (${error.name ?? "unknown"}, status ${error.statusCode ?? "n/a"})`);
      return NextResponse.json(
        { error: "We couldn't send your request right now. Please try again or call us directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, emailSent: true });
  } catch {
    // Network/SDK failure. The error object is not logged because it can echo
    // request details (including the visitor's information).
    console.error("Contact form email send failed (network or SDK error).");
    return NextResponse.json(
      { error: "We couldn't send your request right now. Please try again or call us directly." },
      { status: 502 }
    );
  }
}
