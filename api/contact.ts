import nodemailer from "nodemailer";
import { z } from "zod";

/**
 * Vercel serverless function: POST /api/contact
 * Reads SMTP credentials exclusively from server-side environment variables
 * (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS) and delivers messages to the
 * fixed portfolio recipient address.
 */

const RECIPIENT_EMAIL = "hello@kamleshprasad.com";
const GENERIC_ERROR = "Unable to deliver message at this moment. Please try again later.";
const SMTP_CONNECTION_TIMEOUT_MS = 10_000;
const SMTP_GREETING_TIMEOUT_MS = 10_000;
const SMTP_SOCKET_TIMEOUT_MS = 15_000;

export const contactSchema = z.object({
  name: z
    .string({ message: "Full name is required" })
    .trim()
    .min(1, { message: "Full name is required" })
    .max(100, { message: "Name must be less than 100 characters" }),
  email: z
    .string({ message: "Email address is required" })
    .trim()
    .min(1, { message: "Email address is required" })
    .email({ message: "Please enter a valid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  subject: z
    .string({ message: "Subject is required" })
    .trim()
    .min(1, { message: "Subject is required" })
    .max(200, { message: "Subject must be less than 200 characters" }),
  message: z
    .string({ message: "Message is required" })
    .trim()
    .min(1, { message: "Message is required" })
    .max(1000, { message: "Message must be less than 1000 characters" }),
});

export type ContactRequest = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
};

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  requireTLS: boolean;
  user: string;
  pass: string;
}

export function resolveSmtpConfig(): SmtpConfig | undefined {
  const host = process.env.SMTP_HOST?.trim();
  const rawPort = process.env.SMTP_PORT?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!host || !user || !pass) {
    return undefined;
  }

  const port = rawPort ? Number(rawPort) : 465;
  if (!Number.isInteger(port) || port <= 0) {
    return undefined;
  }

  // Port 465 uses implicit TLS; port 587 (and other non-465 ports) requires STARTTLS.
  const secure = port === 465;
  const requireTLS = port === 587 || !secure;

  return {
    host,
    port,
    secure,
    requireTLS,
    user,
    pass,
  };
}

function getSafeErrorCode(err: unknown): string {
  if (err && typeof err === "object" && "code" in err) {
    const rawCode = (err as { code?: unknown }).code;
    if (typeof rawCode === "string" && /^[A-Z0-9_]{2,32}$/.test(rawCode)) {
      return rawCode;
    }
  }
  return "UNKNOWN";
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function handleContact(
  body: ContactRequest,
): Promise<{ status: number; payload: Record<string, unknown> }> {
  const parsed = contactSchema.safeParse({
    name: body?.name,
    email: body?.email,
    subject: body?.subject,
    message: body?.message,
  });

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      status: 400,
      payload: {
        success: false,
        error: firstIssue?.message || "Invalid contact form submission.",
      },
    };
  }

  const smtpConfig = resolveSmtpConfig();
  if (!smtpConfig) {
    console.error("Contact endpoint failed: SMTP configuration missing or invalid.");
    return {
      status: 503,
      payload: {
        success: false,
        error: GENERIC_ERROR,
      },
    };
  }

  const { name, email, subject, message } = parsed.data;
  const safeName = sanitizeHeaderValue(name);
  const safeEmail = sanitizeHeaderValue(email);
  const safeSubject = sanitizeHeaderValue(subject);

  const transporter = nodemailer.createTransport({
    host: smtpConfig.host,
    port: smtpConfig.port,
    secure: smtpConfig.secure,
    requireTLS: smtpConfig.requireTLS,
    connectionTimeout: SMTP_CONNECTION_TIMEOUT_MS,
    greetingTimeout: SMTP_GREETING_TIMEOUT_MS,
    socketTimeout: SMTP_SOCKET_TIMEOUT_MS,
    auth: {
      user: smtpConfig.user,
      pass: smtpConfig.pass,
    },
  });

  try {
    await transporter.sendMail({
      from: smtpConfig.user,
      to: RECIPIENT_EMAIL,
      replyTo: safeEmail,
      subject: `[Portfolio Contact] ${safeSubject}`,
      text: [
        `Name: ${safeName}`,
        `Email: ${safeEmail}`,
        `Subject: ${safeSubject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #18181b;">
          <h2 style="margin-bottom: 16px;">New Portfolio Contact Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(safeSubject)}</p>
          <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `.trim(),
    });

    return {
      status: 200,
      payload: {
        success: true,
        message: "Message sent successfully.",
      },
    };
  } catch (err) {
    // Log only safe machine error codes (e.g., EAUTH, ETIMEDOUT) without credentials or host details.
    console.error(`Contact endpoint failed: ${getSafeErrorCode(err)}`);
    return {
      status: 502,
      payload: {
        success: false,
        error: GENERIC_ERROR,
      },
    };
  }
}

interface VercelLikeRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface VercelLikeResponse {
  status: (code: number) => VercelLikeResponse;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(req: VercelLikeRequest, res: VercelLikeResponse) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.status(405).json({ success: false, error: "Method not allowed" });
    return;
  }

  let body: ContactRequest = {};
  if (typeof req.body === "string") {
    try {
      const parsedBody = JSON.parse(req.body);
      if (parsedBody && typeof parsedBody === "object") {
        body = parsedBody as ContactRequest;
      }
    } catch {
      res.status(400).json({ success: false, error: "Invalid request payload." });
      return;
    }
  } else if (req.body && typeof req.body === "object") {
    body = req.body as ContactRequest;
  }

  const { status, payload } = await handleContact(body);
  res.status(status).json(payload);
}
