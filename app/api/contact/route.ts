import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { officeInfo, products } from "@/lib/data";
import { employeeRanges, smartQuoteInterest, allProductsInterest } from "@/lib/contact-options";
import { webDevelopmentInterest, webProjectTypes } from "@/lib/web-development";

export const runtime = "nodejs";

// Enquiries are sent through the company's Hiox mailbox over SMTP and delivered
// to info@smoothinfotech.com (officeInfo.email). Set these in the server
// environment (never in the code or GitHub):
//   SMTP_HOST   e.g. mail.smoothinfotech.com
//   SMTP_PORT   465 (SSL)
//   SMTP_USER   info@smoothinfotech.com
//   SMTP_PASS   the mailbox password
// Optional: SMTP_FROM (defaults to SMTP_USER), LEAD_NOTIFY_TO (testing only;
// leave unset so enquiries always go to info@smoothinfotech.com).
const SMTP_HOST = process.env.SMTP_HOST?.trim();
const SMTP_PORT = Number(process.env.SMTP_PORT?.trim() || 465);
const SMTP_USER = process.env.SMTP_USER?.trim();
const SMTP_PASS = process.env.SMTP_PASS;
const FROM_ADDRESS = process.env.SMTP_FROM?.trim() || SMTP_USER || "";
const NOTIFY_TO = process.env.LEAD_NOTIFY_TO?.trim() || officeInfo.email;
const smtpConfigured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS);

const transporter = smtpConfigured
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    })
  : null;

type ContactPayload = {
  name: string;
  company?: string;
  email: string;
  phone: string;
  product?: string;
  employees?: string;
  projectType?: string;
  message?: string;
  // Honeypot field — a real visitor never sees or fills this (hidden via
  // CSS in the form). If it arrives non-empty, the submission is a bot.
  website?: string;
};

// --- Validation ---------------------------------------------------------
// The form submits short JSON strings, never arbitrary file uploads or email headers.
const EMAIL_RE = /^[A-Za-z0-9!#$%&'*+\/=?^_`{|}~.-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;
const PHONE_RE = /^\+?[0-9 ().-]+$/;
const SINGLE_LINE_CONTROL_RE = /[\x00-\x1F\x7F-\x9F]/;
// Permit line breaks and tabs in the enquiry text, but no other controls.
const MESSAGE_CONTROL_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/;
const MAX_LEN = {
  name: 100,
  company: 150,
  email: 150,
  phone: 20,
  product: 100,
  employees: 20,
  projectType: 100,
  message: 2000,
  website: 200,
} as const;
const productOptions = new Set<string>([
  ...products.map(product => product.name),
  smartQuoteInterest,
  allProductsInterest,
  webDevelopmentInterest,
]);

type ValidationResult = { data: ContactPayload } | { error: string };
function validate(body: Record<string, unknown>): ValidationResult {
  const fields: Record<string, string> = {};
  for (const key of Object.keys(body)) {
    if (!Object.prototype.hasOwnProperty.call(MAX_LEN, key)) {
      return { error: "Unexpected form field." };
    }
    const raw = body[key];
    if (typeof raw !== "string" || raw.length > MAX_LEN[key as keyof typeof MAX_LEN]) {
      return { error: "Invalid or oversized form field." };
    }
    const controls = key === "message" ? MESSAGE_CONTROL_RE : SINGLE_LINE_CONTROL_RE;
    if (controls.test(raw)) return { error: "Invalid characters in form field." };
    fields[key] = raw.trim();
  }
  const { name = "", email = "", phone = "", company, product, employees, projectType, message } = fields;
  if (!name) return { error: "Please enter a valid name." };
  const local = email.split("@")[0];
  if (!EMAIL_RE.test(email) || local.length > 64 || local.startsWith(".") ||
      local.endsWith(".") || local.includes("..")) {
    return { error: "Please enter a valid email address." };
  }
  const digitCount = phone.replace(/[^0-9]/g, "").length;
  if (!PHONE_RE.test(phone) || digitCount < 7 || digitCount > 15) {
    return { error: "Please enter a valid phone number with 7–15 digits." };
  }
  if (product && !productOptions.has(product)) return { error: "Invalid product selection." };
  if (employees && !employeeRanges.some(range => range === employees)) {
    return { error: "Invalid employee-count selection." };
  }
  if (projectType && !webProjectTypes.some(type => type === projectType)) {
    return { error: "Invalid project type." };
  }
  if (product === webDevelopmentInterest) {
    if (!projectType) return { error: "Please select a valid website or application project type." };
    if (!message) return { error: "Please describe your project requirements." };
  } else if (projectType) {
    return { error: "Please select the appropriate service for the project type." };
  }
  return {
    data: {
      name, email, phone, company: company || undefined, product: product || undefined,
      employees: product === webDevelopmentInterest ? undefined : employees || undefined,
      projectType: product === webDevelopmentInterest ? projectType : undefined,
      message: message || undefined,
    },
  };
}

// Bound the actual streamed body, not only the client-supplied Content-Length.
const MAX_BODY_BYTES = 16 * 1024;
async function readForm(request: NextRequest): Promise<Record<string, unknown> | NextResponse> {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return NextResponse.json({ error: "Expected a JSON form submission." }, { status: 415 });
  }
  const tooLarge = () => NextResponse.json({ error: "Request is too large." }, { status: 413 });
  const length = request.headers.get("content-length");
  if (length !== null && (!/^\d+$/.test(length) || Number(length) > MAX_BODY_BYTES)) return tooLarge();
  if (!request.body) return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel().catch(() => {});
        return tooLarge();
      }
      chunks.push(value);
    }
    const bytes = Buffer.concat(chunks, size);
    const parsed: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("Not a form object");
    }
    return parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  } finally {
    reader.releaseLock();
  }
}

// --- Abuse protection ---------------------------------------------------
// The Vercel project must also have a path-specific rate-limiting rule
// (see MILESTONE-22.md). These bounded counters are per warm instance,
// not a distributed store; they limit memory and SMTP load even locally.
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const GLOBAL_REQUEST_LIMIT = 60;
const MAX_TRACKED_IPS = 256;
const MAX_CONCURRENT_MAILS = 5;
type Counter = { count: number; expires: number };
const hits = new Map<string, Counter>();
let overall: Counter = { count: 0, expires: 0 };
let nextCleanup = 0;
let activeMail = 0;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (now >= nextCleanup) {
    for (const [key, counter] of hits) if (counter.expires <= now) hits.delete(key);
    nextCleanup = now + RATE_LIMIT_WINDOW_MS;
  }
  if (overall.expires <= now) overall = { count: 0, expires: now + RATE_LIMIT_WINDOW_MS };
  if (overall.count >= GLOBAL_REQUEST_LIMIT) return true;
  overall.count++;
  let counter = hits.get(ip);
  if (!counter || counter.expires <= now) {
    if (!counter && hits.size >= MAX_TRACKED_IPS) return true;
    counter = { count: 0, expires: now + RATE_LIMIT_WINDOW_MS };
    hits.set(ip, counter);
  }
  if (counter.count >= RATE_LIMIT_MAX) return true;
  counter.count++;
  return false;
}

function tooManyRequests() {
  return NextResponse.json(
    { error: "Too many requests. Please try again in a minute." },
    { status: 429, headers: { "Retry-After": "60" } }
  );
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
    [body.product === webDevelopmentInterest ? "Service interested in" : "Product interested in", body.product],
    ["Project type", body.projectType],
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
      <h2 style="color:#0B1220;">${body.product === webDevelopmentInterest ? "New web development enquiry" : "New demo request"} from smoothinfotech.com</h2>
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

  if (isRateLimited(ip)) return tooManyRequests();

  const body = await readForm(request);
  if (body instanceof NextResponse) return body;

  // Honeypot: real visitors never populate this hidden field.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true, emailSent: false });
  }

  const validation = validate(body);
  if ("error" in validation) return NextResponse.json({ error: validation.error }, { status: 400 });
  const sanitized = validation.data;

  // SMTP not configured. In local development this is normal, so the form
  // reports success. In production it means enquiries would be lost, so say so
  // instead of showing a false "thanks". Never log the visitor's details.
  if (!transporter) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Contact form submitted but SMTP is not configured; no email sent (development).");
      return NextResponse.json({ ok: true, emailSent: false });
    }
    console.error("Contact form submitted but SMTP is not configured; enquiry could not be delivered.");
    return NextResponse.json(
      { error: "We couldn't send your request right now. Please try again or call us directly." },
      { status: 502 }
    );
  }

  if (activeMail >= MAX_CONCURRENT_MAILS) return tooManyRequests();
  activeMail++;
  try {
    const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");
    await transporter.sendMail({
      from: `"Smooth Infotech Website" <${FROM_ADDRESS}>`,
      to: NOTIFY_TO,
      replyTo: { name: "", address: sanitized.email },
      subject: oneLine(`${sanitized.product === webDevelopmentInterest ? "New web development enquiry" : "New demo request"}: ${sanitized.name}${sanitized.company ? ` (${sanitized.company})` : ""}`),
      html: buildEmailHtml(sanitized),
    });
    return NextResponse.json({ ok: true, emailSent: true });
  } catch (err) {
    // SMTP failure (login, network, rejected recipient). Only the error code is
    // logged; the error object can echo request details (the visitor's information).
    console.error(`Contact form email send failed (SMTP ${(err as { code?: string })?.code ?? "error"}).`);
    return NextResponse.json(
      { error: "We couldn't send your request right now. Please try again or call us directly." },
      { status: 502 }
    );
  } finally {
    activeMail--;
  }
}
