import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Linkedin, MapPin, Phone, Loader2, Send, CheckCircle2, AlertCircle, RotateCcw } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Full name is required" })
    .max(100, { message: "Name must be less than 100 characters" }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Email address is required" })
    .email({ message: "Please enter a valid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  subject: z
    .string()
    .trim()
    .min(1, { message: "Subject is required" })
    .max(200, { message: "Subject must be less than 200 characters" }),
  message: z
    .string()
    .trim()
    .min(1, { message: "Message is required" })
    .max(1000, { message: "Message must be less than 1000 characters" }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const ContactSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const visible = inView || shouldReduceMotion;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
        }),
      });

      const result = await response.json().catch(() => null);

      if (response.ok && result?.success) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClasses =
    "h-11 bg-card border-border text-foreground placeholder:text-muted-foreground/70 rounded-lg focus-visible:ring-1 focus-visible:ring-accent focus-visible:border-accent transition-colors";

  return (
    <section
      id="contact"
      className="section-padding bg-background border-b border-border"
    >
      <div ref={ref} className="container-exec">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Invitation & Direct Channels */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={visible ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 min-w-0"
          >
            <p className="text-sm font-medium text-accent mb-2.5">Contact</p>
            <h2 className="section-heading font-display font-semibold text-foreground mb-4">
              Let&apos;s Connect
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-8 max-w-[46ch]">
              Available for executive leadership conversations, board advisory, enterprise IT modernization, and cybersecurity governance initiatives.
            </p>

            <div className="divide-y divide-border border-y border-border text-sm">
              <a
                href="mailto:hello@kamleshprasad.com"
                className="flex items-center gap-3.5 py-4 text-foreground hover:text-accent transition-colors min-h-[48px]"
              >
                <Mail size={17} strokeWidth={1.65} className="text-muted-foreground shrink-0" aria-hidden="true" />
                <span className="truncate">hello@kamleshprasad.com</span>
              </a>

              <a
                href="tel:+919004348595"
                className="flex items-center gap-3.5 py-4 text-foreground hover:text-accent transition-colors min-h-[48px]"
              >
                <Phone size={17} strokeWidth={1.65} className="text-muted-foreground shrink-0" aria-hidden="true" />
                <span>+91 9004348595</span>
              </a>

              <a
                href="https://www.linkedin.com/in/kamleshsprasad0512/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 py-4 text-foreground hover:text-accent transition-colors min-h-[48px]"
              >
                <Linkedin size={17} strokeWidth={1.65} className="text-muted-foreground shrink-0" aria-hidden="true" />
                <span className="truncate">linkedin.com/in/kamleshsprasad0512</span>
              </a>

              <div className="flex items-center gap-3.5 py-4 text-muted-foreground min-h-[48px]">
                <MapPin size={17} strokeWidth={1.65} className="shrink-0" aria-hidden="true" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Minimal Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={visible ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.08 }}
            className="lg:col-span-7 min-w-0"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5 p-5 sm:p-8 rounded-xl border border-border bg-section-alt"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-sm font-medium text-foreground">
                    Full Name <span className="text-accent">*</span>
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    className={inputClasses}
                    aria-invalid={errors.name ? "true" : "false"}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-xs text-destructive" role="alert">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email Address <span className="text-accent">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={inputClasses}
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-xs text-destructive" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="subject" className="text-sm font-medium text-foreground">
                  Subject / Topic <span className="text-accent">*</span>
                </Label>
                <Input
                  id="subject"
                  type="text"
                  autoComplete="off"
                  placeholder="Advisory, speaking, or leadership inquiry"
                  className={inputClasses}
                  aria-invalid={errors.subject ? "true" : "false"}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  {...register("subject")}
                />
                {errors.subject && (
                  <p id="subject-error" className="text-xs text-destructive" role="alert">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="message" className="text-sm font-medium text-foreground">
                  Message Details <span className="text-accent">*</span>
                </Label>
                <Textarea
                  id="message"
                  rows={5}
                  placeholder="Share context about your initiative or inquiry..."
                  className="bg-card border-border text-foreground placeholder:text-muted-foreground/70 rounded-lg focus-visible:ring-1 focus-visible:ring-accent focus-visible:border-accent transition-colors resize-y min-h-[120px]"
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  {...register("message")}
                />
                {errors.message && (
                  <p id="message-error" className="text-xs text-destructive" role="alert">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
                >
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Message Sent Successfully</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Thank you for reaching out. Your inquiry has been received.
                    </p>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs sm:text-sm text-foreground">
                      Unable to deliver message at this moment. Please email directly at{" "}
                      <a
                        href="mailto:hello@kamleshprasad.com"
                        className="underline font-medium hover:text-accent transition-colors"
                      >
                        hello@kamleshprasad.com
                      </a>
                      .
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="self-start shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-foreground underline hover:text-accent transition-colors"
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                </div>
              )}

              <div className="pt-1">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto min-h-[46px] px-7 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
