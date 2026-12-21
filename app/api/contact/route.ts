import { NextRequest } from "next/server";

const ALLOWED_CATEGORIES = new Set([
  "Job Opportunity",
  "Internship",
  "Freelance",
  "Collaboration",
  "Technical Discussion",
  "Other",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s\-().]{6,19}$/;

// In-memory sliding-window rate limiter (5 requests per 15 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

interface ContactBody {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  category?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  elapsedMs?: unknown;
}

export async function POST(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return Response.json(
      {
        ok: false,
        error: "Too many inquiry attempts. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot spam check: silently succeed without dispatching email
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return Response.json({ ok: true, filtered: true }, { status: 200 });
  }

  // Minimum form fill time check against automated instant posts
  if (typeof body.elapsedMs === "number" && body.elapsedMs < 1500) {
    return Response.json(
      { ok: false, error: "Please take a moment before submitting the form." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return Response.json(
      { ok: false, error: "Please enter your full name (2–100 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return Response.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (phone.length > 0 && !PHONE_REGEX.test(phone)) {
    return Response.json(
      { ok: false, error: "Please enter a valid phone number or leave it blank." },
      { status: 400 }
    );
  }

  if (!ALLOWED_CATEGORIES.has(category)) {
    return Response.json(
      { ok: false, error: "Please select a valid inquiry category." },
      { status: 400 }
    );
  }

  if (subject.length < 3 || subject.length > 160) {
    return Response.json(
      { ok: false, error: "Please enter a subject (3–160 characters)." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return Response.json(
      { ok: false, error: "Please enter a message (10–4000 characters)." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!resendApiKey || !receiverEmail) {
    return Response.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        error:
          "Email delivery is not configured yet on the server. Add RESEND_API_KEY and CONTACT_RECEIVER_EMAIL in .env.local to enable live email notifications.",
      },
      { status: 503 }
    );
  }

  const cleanSubject = stripHeaderBreaks(`[${category}] ${subject}`);
  const safeHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #252525; max-width: 600px;">
      <h2 style="margin-bottom: 12px; font-size: 18px; border-bottom: 1px solid #E8E8E5; padding-bottom: 8px;">
        New Portfolio Inquiry — ${escapeHtml(category)}
      </h2>
      <p style="margin: 6px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 6px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin: 6px 0;"><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
      <p style="margin: 6px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <div style="margin-top: 16px; padding: 14px; background: #FAFAF8; border: 1px solid #E8E8E5; border-radius: 6px; white-space: pre-wrap;">
        ${escapeHtml(message)}
      </div>
    </div>
  `;

  const plainText = [
    `New Portfolio Inquiry (${category})`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Subject: ${subject}`,
    "",
    message,
  ].join("\n");

  try {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [receiverEmail],
        reply_to: email,
        subject: cleanSubject,
        html: safeHtml,
        text: plainText,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!emailResponse.ok) {
      return Response.json(
        {
          ok: false,
          error:
            "The email provider rejected the request. Please verify RESEND_API_KEY and sender domain settings.",
        },
        { status: 502 }
      );
    }

    return Response.json(
      {
        ok: true,
        message: "Thank you. Your inquiry has been delivered.",
      },
      { status: 200 }
    );
  } catch {
    return Response.json(
      {
        ok: false,
        error: "Network error while sending inquiry. Please try again shortly.",
      },
      { status: 502 }
    );
  }
}
