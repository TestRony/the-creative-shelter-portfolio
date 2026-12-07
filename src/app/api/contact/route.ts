import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  projectType?: string;
  budget?: string;
  message?: string;
  website?: string; // Honeypot field
}

// Simple per-instance rate limit bucket (IP -> timestamps)
const recentSubmissions = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (recentSubmissions.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    recentSubmissions.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  recentSubmissions.set(ip, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;

  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam check: silently reject bots without calling email providers
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, message: "Spam check triggered." },
      { status: 400 }
    );
  }

  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many messages sent briefly. Please wait a minute and try again.",
      },
      { status: 429 }
    );
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const projectType = (body.projectType || "General Inquiry").trim();
  const budget = (body.budget || "Not specified").trim();
  const message = (body.message || "").trim();

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, message: "Please enter your name (2–120 characters)." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email) || email.length > 180) {
    return NextResponse.json(
      { ok: false, message: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please write a message between 10 and 4,000 characters.",
      },
      { status: 400 }
    );
  }

  // Option A: Resend API (recommended)
  const resendKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL;
  const contactFromEmail =
    process.env.CONTACT_FROM_EMAIL || "The Creative Shelter <onboarding@resend.dev>";

  if (resendKey && contactToEmail) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: contactFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[The Creative Shelter] ${projectType} — ${name}`,
          text: [
            `New message from The Creative Shelter portfolio`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Project Type: ${projectType}`,
            `Budget: ${budget}`,
            ``,
            `Message:`,
            message,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend delivery error:", resendRes.status, errText);
        return NextResponse.json(
          {
            ok: false,
            message:
              "Email provider rejected the submission. Please verify your server email configuration or use the direct email link.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("Resend request failed:", err);
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to reach the email delivery service right now.",
        },
        { status: 502 }
      );
    }
  }

  // Option B: Custom Webhook URL (Formspree, Make, Zapier, n8n, etc.)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          projectType,
          budget,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "The configured contact webhook returned an error. Please use the email fallback.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message: "Could not reach the configured contact webhook.",
        },
        { status: 502 }
      );
    }
  }

  // Neither RESEND_API_KEY + CONTACT_TO_EMAIL nor CONTACT_WEBHOOK_URL is configured.
  // Never fake success!
  return NextResponse.json(
    {
      ok: false,
      code: "NOT_CONFIGURED",
      message:
        "No email delivery provider is configured yet (set RESEND_API_KEY + CONTACT_TO_EMAIL or CONTACT_WEBHOOK_URL in .env.local).",
    },
    { status: 503 }
  );
}
