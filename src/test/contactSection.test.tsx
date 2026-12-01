import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ContactSection from "@/components/ContactSection";

class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe("ContactSection form validation and submission", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("shows an inline validation error for an invalid email address without submitting", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    render(<ContactSection />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: "Alex Mercer" } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: "invalid-email" } });
    fireEvent.change(screen.getByLabelText(/Subject \/ Topic/i), { target: { value: "Advisory" } });
    fireEvent.change(screen.getByLabelText(/Message Details/i), { target: { value: "Hello there." } });

    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));

    expect(await screen.findByText("Please enter a valid email address")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("submits valid input to /api/contact and clears the form on success", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, message: "Message sent successfully." }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<ContactSection />);

    const nameInput = screen.getByLabelText(/Full Name/i) as HTMLInputElement;
    const emailInput = screen.getByLabelText(/Email Address/i) as HTMLInputElement;
    const subjectInput = screen.getByLabelText(/Subject \/ Topic/i) as HTMLInputElement;
    const messageInput = screen.getByLabelText(/Message Details/i) as HTMLTextAreaElement;

    fireEvent.change(nameInput, { target: { value: "Alex Mercer" } });
    fireEvent.change(emailInput, { target: { value: "alex@example.com" } });
    fireEvent.change(subjectInput, { target: { value: "CISO Advisory" } });
    fireEvent.change(messageInput, { target: { value: "Looking forward to connecting." } });

    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));

    expect(await screen.findByText("Message Sent Successfully")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: "Alex Mercer",
          email: "alex@example.com",
          subject: "CISO Advisory",
          message: "Looking forward to connecting.",
        }),
      }),
    );

    await waitFor(() => {
      expect(nameInput.value).toBe("");
      expect(emailInput.value).toBe("");
      expect(subjectInput.value).toBe("");
      expect(messageInput.value).toBe("");
    });
  });

  it("preserves visitor input and shows a clickable mailto link when sending fails", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ success: false, error: "Unable to deliver message at this moment." }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<ContactSection />);

    const nameInput = screen.getByLabelText(/Full Name/i) as HTMLInputElement;
    const emailInput = screen.getByLabelText(/Email Address/i) as HTMLInputElement;
    const subjectInput = screen.getByLabelText(/Subject \/ Topic/i) as HTMLInputElement;
    const messageInput = screen.getByLabelText(/Message Details/i) as HTMLTextAreaElement;

    fireEvent.change(nameInput, { target: { value: "Alex Mercer" } });
    fireEvent.change(emailInput, { target: { value: "alex@example.com" } });
    fireEvent.change(subjectInput, { target: { value: "CISO Advisory" } });
    fireEvent.change(messageInput, { target: { value: "Keep this message if SMTP fails." } });

    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Unable to deliver message at this moment.");

    const fallbackLink = alert.querySelector('a[href="mailto:hello@kamleshprasad.com"]');
    expect(fallbackLink).not.toBeNull();
    expect(fallbackLink?.textContent).toBe("hello@kamleshprasad.com");

    expect(nameInput.value).toBe("Alex Mercer");
    expect(emailInput.value).toBe("alex@example.com");
    expect(subjectInput.value).toBe("CISO Advisory");
    expect(messageInput.value).toBe("Keep this message if SMTP fails.");
  });
});
