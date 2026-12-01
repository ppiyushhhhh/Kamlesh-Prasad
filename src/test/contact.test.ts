import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const { mockSendMail, mockCreateTransport } = vi.hoisted(() => {
  const sendMail = vi.fn();
  const createTransport = vi.fn(() => ({ sendMail }));
  return { mockSendMail: sendMail, mockCreateTransport: createTransport };
});

vi.mock("nodemailer", () => ({
  default: {
    createTransport: mockCreateTransport,
  },
  createTransport: mockCreateTransport,
}));

import handler, { handleContact, resolveSmtpConfig } from "../../api/contact";

const ORIGINAL_ENV = { ...process.env };

function createMockRes() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let jsonBody: unknown = null;

  const res = {
    setHeader(name: string, value: string) {
      headers[name] = value;
    },
    status(code: number) {
      statusCode = code;
      return res;
    },
    json(data: unknown) {
      jsonBody = data;
    },
    getStatus: () => statusCode,
    getBody: () => jsonBody,
    getHeaders: () => headers,
  };

  return res;
}

describe("api/contact", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.SMTP_HOST = "smtp.zoho.test";
    process.env.SMTP_PORT = "465";
    process.env.SMTP_USER = "noreply@kamleshprasad.com";
    process.env.SMTP_PASS = "super-secret-smtp-pass";
  });

  afterEach(() => {
    process.env = { ...ORIGINAL_ENV };
    vi.restoreAllMocks();
  });

  it("sends contact email via port 465 secure SMTP with fixed recipient and Reply-To", async () => {
    mockSendMail.mockResolvedValueOnce({ messageId: "test-msg-id" });

    const res = await handleContact({
      name: "  Alex Mercer  ",
      email: "alex@example.com",
      subject: "CISO Advisory Inquiry",
      message: "Would like to discuss an enterprise security program.",
    });

    expect(res.status).toBe(200);
    expect(res.payload).toEqual({
      success: true,
      message: "Message sent successfully.",
    });

    expect(mockCreateTransport).toHaveBeenCalledTimes(1);
    expect(mockCreateTransport).toHaveBeenCalledWith({
      host: "smtp.zoho.test",
      port: 465,
      secure: true,
      auth: {
        user: "noreply@kamleshprasad.com",
        pass: "super-secret-smtp-pass",
      },
    });

    expect(mockSendMail).toHaveBeenCalledTimes(1);
    const mailArgs = mockSendMail.mock.calls[0][0];
    expect(mailArgs.from).toBe("noreply@kamleshprasad.com");
    expect(mailArgs.to).toBe("hello@kamleshprasad.com");
    expect(mailArgs.replyTo).toBe("alex@example.com");
    expect(mailArgs.subject).toContain("CISO Advisory Inquiry");
    expect(mailArgs.text).toContain("Alex Mercer");
    expect(mailArgs.text).toContain("alex@example.com");
  });

  it("handles HTTP POST through Vercel handler and rejects non-POST methods", async () => {
    mockSendMail.mockResolvedValueOnce({ messageId: "handler-msg-id" });

    const getRes = createMockRes();
    await handler({ method: "GET" }, getRes);
    expect(getRes.getStatus()).toBe(405);
    expect(getRes.getHeaders()["Cache-Control"]).toBe("no-store");

    const postRes = createMockRes();
    await handler(
      {
        method: "POST",
        body: JSON.stringify({
          name: "Priya Nair",
          email: "priya@example.com",
          subject: "Cloud Architecture",
          message: "Reaching out regarding enterprise cloud governance.",
        }),
      },
      postRes,
    );

    expect(postRes.getStatus()).toBe(200);
    expect(postRes.getBody()).toEqual({
      success: true,
      message: "Message sent successfully.",
    });
    expect(mockSendMail).toHaveBeenCalledTimes(1);
  });

  it("rejects invalid inputs using the form validation limits without calling sendMail", async () => {
    const emptyName = await handleContact({
      name: "   ",
      email: "alex@example.com",
      subject: "Topic",
      message: "Hello",
    });
    expect(emptyName.status).toBe(400);
    expect(emptyName.payload.success).toBe(false);

    const invalidEmail = await handleContact({
      name: "Alex",
      email: "not-an-email",
      subject: "Topic",
      message: "Hello",
    });
    expect(invalidEmail.status).toBe(400);
    expect(invalidEmail.payload.success).toBe(false);

    const longName = await handleContact({
      name: "a".repeat(101),
      email: "alex@example.com",
      subject: "Topic",
      message: "Hello",
    });
    expect(longName.status).toBe(400);

    const longSubject = await handleContact({
      name: "Alex",
      email: "alex@example.com",
      subject: "s".repeat(201),
      message: "Hello",
    });
    expect(longSubject.status).toBe(400);

    const longMessage = await handleContact({
      name: "Alex",
      email: "alex@example.com",
      subject: "Topic",
      message: "m".repeat(1001),
    });
    expect(longMessage.status).toBe(400);

    expect(mockSendMail).not.toHaveBeenCalled();
  });

  it("handles SMTP transport failure without leaking credentials in logs or responses", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    mockSendMail.mockRejectedValueOnce(
      new Error("535 Authentication failed for noreply@kamleshprasad.com at smtp.zoho.test with super-secret-smtp-pass"),
    );

    const res = await handleContact({
      name: "Alex Mercer",
      email: "alex@example.com",
      subject: "Infrastructure Review",
      message: "Testing error handling path.",
    });

    expect(res.status).toBe(502);
    expect(res.payload.success).toBe(false);

    const serializedResponse = JSON.stringify(res.payload);
    expect(serializedResponse).not.toContain("smtp.zoho.test");
    expect(serializedResponse).not.toContain("noreply@kamleshprasad.com");
    expect(serializedResponse).not.toContain("super-secret-smtp-pass");

    const serializedLogs = consoleSpy.mock.calls.flat().join(" ");
    expect(serializedLogs).not.toContain("smtp.zoho.test");
    expect(serializedLogs).not.toContain("noreply@kamleshprasad.com");
    expect(serializedLogs).not.toContain("super-secret-smtp-pass");
  });

  it("returns 503 when SMTP environment variables are incomplete", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    delete process.env.SMTP_PASS;

    expect(resolveSmtpConfig()).toBeUndefined();

    const res = await handleContact({
      name: "Alex Mercer",
      email: "alex@example.com",
      subject: "Infrastructure Review",
      message: "Testing missing env config.",
    });

    expect(res.status).toBe(503);
    expect(res.payload.success).toBe(false);
    expect(mockSendMail).not.toHaveBeenCalled();
  });
});
