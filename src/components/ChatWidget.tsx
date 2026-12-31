import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  Loader2,
  FileText,
  RotateCcw,
  Copy,
  Check,
  Mic,
  MicOff,
  Minus,
  ArrowUpRight,
} from "lucide-react";
import { getOfflineAnswer } from "../data/offlineAnswers";
import ResumeModal from "@/components/ResumeModal";

type Role = "user" | "assistant";

interface ChatMessage {
  role: Role;
  content: string;
  userQuery?: string;
  isStreaming?: boolean;
}

interface QuickLink {
  label: string;
  target?: string;
  action?: "resume";
}

const SUGGESTED_QUESTIONS = [
  "Who is Kamlesh Prasad?",
  "What is his current role & experience?",
  "Tell me about his Cyber Security leadership",
  "What awards has he won?",
  "What certifications does he hold?",
  "Generate 60-Second Executive Pitch",
];

const MAX_LENGTH = 1000;

interface SpeechRecognitionResultItem {
  transcript: string;
}
interface SpeechRecognitionResultList {
  [index: number]: { [index: number]: SpeechRecognitionResultItem };
  length: number;
}
interface SpeechRecognitionEventLike {
  results: SpeechRecognitionResultList;
}
interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}
type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionClass(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

function getRelevantLinks(content: string, userQuery?: string): QuickLink[] {
  const text = `${userQuery || ""} ${content}`.toLowerCase();
  const links: QuickLink[] = [];

  if (text.includes("experience") || text.includes("runwal") || text.includes("nexus") || text.includes("ibm")) {
    links.push({ label: "View Experience", target: "#experience" });
  }
  if (text.includes("award") || text.includes("recognition") || text.includes("guardian")) {
    links.push({ label: "View Recognition", target: "#achievements" });
  }
  if (text.includes("certification") || text.includes("education") || text.includes("mit") || text.includes("itil")) {
    links.push({ label: "View Credentials", target: "#certifications" });
  }
  if (text.includes("contact") || text.includes("email") || text.includes("phone") || text.includes("9004348595")) {
    links.push({ label: "Go to Contact", target: "#contact" });
  }
  if (text.includes("resume") || text.includes("cv")) {
    links.push({ label: "Open Resume", action: "resume" });
  }
  return links.slice(0, 2);
}

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    setSpeechSupported(Boolean(getSpeechRecognitionClass()));
  }, []);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
    }
  }, [open, listening]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
    };
  }, []);

  const toggleListening = () => {
    const SpeechClass = getSpeechRecognitionClass();
    if (!SpeechClass) return;

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    try {
      const recognition = new SpeechClass();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-US";
      recognition.onstart = () => {
        setListening(true);
        setError(null);
      };
      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        const transcript = Array.from({ length: event.results.length })
          .map((_, i) => event.results[i]?.[0]?.transcript || "")
          .join("");
        if (transcript) setInput(transcript);
      };
      recognition.onerror = () => {
        setError("Voice input unavailable. Please type your question.");
        setListening(false);
      };
      recognition.onend = () => setListening(false);
      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setError("Unable to start microphone. Please type your question.");
      setListening(false);
    }
  };

  const copyMessage = async (content: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleLink = (link: QuickLink) => {
    if (link.action === "resume") {
      setResumeOpen(true);
      return;
    }
    if (link.target) {
      const el = document.getElementById(link.target.replace("#", ""));
      if (el) {
        el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth", block: "start" });
        if (window.innerWidth < 640) setOpen(false);
      }
    }
  };

  const send = async (raw: string) => {
    const text = raw.trim();
    if (loading) return;
    if (!text) {
      setError("Please enter a question.");
      return;
    }
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
    }

    setError(null);
    const history = messages;
    const newMessages: ChatMessage[] = [
      ...history,
      { role: "user", content: text },
      { role: "assistant", content: "", userQuery: text, isStreaming: true },
    ];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const assistantIndex = newMessages.length - 1;

    const finalizeReply = (reply: string) => {
      setMessages((prev) => {
        const next = [...prev];
        if (next[assistantIndex]) {
          next[assistantIndex] = { ...next[assistantIndex], content: reply, isStreaming: false };
        }
        return next;
      });
    };

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream, application/json",
        },
        body: JSON.stringify({ message: text, history, stream: true }),
      });

      const contentType = res.headers.get("content-type") || "";

      if (res.ok && contentType.includes("text/event-stream") && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const dataStr = trimmed.slice(5).trim();
            if (dataStr === "[DONE]") break;
            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.error && !accumulated) {
                finalizeReply(getOfflineAnswer(text));
                return;
              }
              if (parsed.text) {
                accumulated += parsed.text;
                setMessages((prev) => {
                  const next = [...prev];
                  if (next[assistantIndex]) {
                    next[assistantIndex] = { ...next[assistantIndex], content: accumulated, isStreaming: true };
                  }
                  return next;
                });
              }
            } catch {
              // ignore split chunk
            }
          }
        }
        finalizeReply(accumulated || getOfflineAnswer(text));
      } else {
        const data = (await res.json().catch(() => null)) as { reply?: string } | null;
        finalizeReply(res.ok && data?.reply ? data.reply : getOfflineAnswer(text));
      }
    } catch {
      finalizeReply(getOfflineAnswer(text));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />

      {/* Minimal Floating Assistant Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={open ? "Close executive assistant" : "Open executive assistant"}
        style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
        className="fixed right-4 sm:right-6 z-40 w-12 h-12 rounded-full bg-primary text-primary-foreground border border-border shadow-md hover:opacity-90 transition-opacity duration-150 inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {open ? (
          <X size={20} strokeWidth={1.75} />
        ) : (
          <MessageSquare size={19} strokeWidth={1.75} />
        )}
      </button>

      {/* Executive Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="exec-chat-panel"
            role="dialog"
            aria-modal="false"
            aria-label="Kamlesh Prasad Executive Assistant"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ bottom: "calc(max(1.25rem, env(safe-area-inset-bottom)) + 3.75rem)" }}
            className="fixed right-4 sm:right-6 z-50 w-[min(calc(100vw-2rem),400px)] h-[min(560px,calc(100dvh-6.5rem))] flex flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xl"
          >
            {/* Compact Header */}
            <div className="px-4 py-3 border-b border-border bg-section-alt flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <h3 className="font-display text-sm font-semibold text-foreground leading-tight">
                  Executive Assistant
                </h3>
                <p className="text-xs text-muted-foreground truncate">
                  Ask about Kamlesh Prasad&apos;s profile
                </p>
              </div>
              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setError(null);
                    setInput("");
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear conversation"
                  title="Clear conversation"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  <RotateCcw size={14} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Minimize assistant"
                  title="Minimize"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  <Minus size={15} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    triggerRef.current?.focus({ preventScroll: true });
                  }}
                  aria-label="Close assistant"
                  title="Close"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  <X size={16} strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 text-sm leading-relaxed"
              aria-live="polite"
            >
              {messages.length === 0 && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-lg border border-border bg-section-alt">
                    <p className="font-medium text-foreground text-sm mb-1">Welcome</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Ask about Kamlesh Prasad&apos;s leadership roles, cybersecurity governance, transformation milestones, or request a 60-second executive summary.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-muted-foreground px-0.5">
                      Suggested questions
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {SUGGESTED_QUESTIONS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void send(q)}
                          className="text-left text-xs font-medium px-3 py-2.5 rounded-lg border border-border bg-background hover:bg-secondary text-foreground transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {messages.map((m, i) => {
                if (m.role === "user") {
                  return (
                    <div key={i} className="flex justify-end">
                      <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-lg bg-primary text-primary-foreground px-3.5 py-2 text-xs sm:text-[13px]">
                        {m.content}
                      </div>
                    </div>
                  );
                }

                const links = !m.isStreaming ? getRelevantLinks(m.content, m.userQuery) : [];
                return (
                  <div key={i} className="space-y-1.5">
                    <div className="max-w-[92%] whitespace-pre-wrap break-words rounded-lg border border-border bg-section-alt text-foreground px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed">
                      {m.content}
                      {m.isStreaming && (
                        <span className="inline-block w-1.5 h-3.5 bg-accent ml-1 align-middle" aria-hidden="true" />
                      )}

                      {links.length > 0 && (
                        <div className="mt-2.5 pt-2 border-t border-border flex flex-wrap gap-2">
                          {links.map((link) => (
                            <button
                              key={link.label}
                              type="button"
                              onClick={() => handleLink(link)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {!m.isStreaming && m.content && (
                      <button
                        type="button"
                        onClick={() => void copyMessage(m.content, i)}
                        className="inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors px-1"
                        aria-label="Copy response"
                      >
                        {copiedIdx === i ? (
                          <>
                            <Check size={11} className="text-accent" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={11} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}

              {loading && (!messages.length || !messages[messages.length - 1]?.content) && (
                <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-section-alt px-3 py-2 text-xs text-muted-foreground">
                  <Loader2 size={13} className="animate-spin" aria-hidden="true" />
                  <span>Thinking...</span>
                </div>
              )}

              {error && (
                <p role="alert" className="text-xs text-destructive px-1">
                  {error}
                </p>
              )}
            </div>

            {/* Composer */}
            <div className="p-3 border-t border-border bg-section-alt shrink-0 space-y-2">
              <div className="flex items-end gap-1.5 rounded-lg border border-border bg-background p-1.5 focus-within:border-accent transition-colors">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={MAX_LENGTH}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void send(input);
                    }
                  }}
                  placeholder="Ask a question..."
                  aria-label="Message Kamlesh Prasad assistant"
                  className="flex-1 min-h-[34px] max-h-24 resize-none border-0 bg-transparent px-2 py-1.5 text-xs sm:text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none"
                />

                {speechSupported && (
                  <button
                    type="button"
                    onClick={toggleListening}
                    disabled={loading}
                    aria-label={listening ? "Stop voice input" : "Start voice input"}
                    className={`w-8 h-8 rounded-md inline-flex items-center justify-center shrink-0 transition-colors ${
                      listening
                        ? "bg-destructive/15 text-destructive"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {listening ? <MicOff size={15} /> : <Mic size={15} />}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => void send(input)}
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="w-8 h-8 rounded-md bg-primary text-primary-foreground inline-flex items-center justify-center shrink-0 hover:opacity-90 disabled:opacity-40 transition-opacity"
                >
                  {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                </button>
              </div>

              <div className="flex items-center justify-between px-0.5 text-[11px] text-muted-foreground">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                >
                  <FileText size={12} aria-hidden="true" />
                  <span>Open Resume</span>
                </button>
                <span>Enter to send</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;
