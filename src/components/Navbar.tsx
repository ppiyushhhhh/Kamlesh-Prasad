import { useState, useEffect } from "react";
import { Menu, X, FileText, Sun, Moon, Share2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import ResumeModal from "@/components/ResumeModal";
import kpLogo from "@/assets/optimized/kamlesh-prasad-logo.webp";

const navLinks = [
  { label: "About", href: "#profile" },
  { label: "Experience", href: "#experience" },
  { label: "Expertise", href: "#expertise" },
  { label: "Recognition", href: "#achievements" },
  { label: "Credentials", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const shouldReduceMotion = useReducedMotion();
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return true;
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-76px 0px -55% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    try {
      localStorage.setItem("kp-theme", dark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", dark ? "#101112" : "#FFFFFF");
    }
  }, [dark]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;

    setMobileOpen(false);
    el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth", block: "start" });

    if (history.replaceState) {
      history.replaceState(null, "", `#${id}`);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: "Kamlesh Prasad — Chief Information Officer",
      text: "Executive portfolio of Kamlesh Prasad, Chief Information Officer with 22+ years of enterprise technology, cybersecurity, and digital transformation leadership.",
      url: window.location.origin || window.location.href,
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err: unknown) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      toast.success("Profile link copied to clipboard.");
    } catch {
      toast("Profile URL: " + shareData.url);
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
          scrolled || mobileOpen
            ? "bg-background/90 backdrop-blur-md border-border"
            : "bg-background/75 backdrop-blur-sm border-transparent"
        }`}
      >
        <div className="container-exec px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Logo & Identity */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
            }}
            className="flex items-center gap-3 min-w-0 shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Kamlesh Prasad home"
          >
            <img
              src={kpLogo}
              alt="Kamlesh Prasad monogram"
              width={36}
              height={36}
              loading="eager"
              decoding="async"
              className="w-8 h-8 md:w-9 md:h-9 rounded-md border border-border object-contain bg-[#101112] p-0.5 shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-display text-sm font-semibold tracking-tight text-foreground leading-tight truncate">
                Kamlesh Prasad
              </span>
              <span className="hidden sm:block text-xs text-muted-foreground leading-tight truncate">
                Chief Information Officer
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-accent rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="w-9 h-9 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-150"
              aria-label="Share executive profile"
              title="Share profile"
            >
              <Share2 size={16} strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              className="w-9 h-9 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-150"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              title={dark ? "Light mode" : "Dark mode"}
            >
              {dark ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
            </button>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="ml-1 inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-primary text-primary-foreground text-[13px] font-medium hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
            >
              <FileText size={14} strokeWidth={1.75} />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile / Tablet Compact Actions */}
          <div className="flex items-center gap-1 lg:hidden shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="w-10 h-10 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              aria-label="Share profile"
            >
              <Share2 size={17} strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              className="w-10 h-10 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? <Sun size={17} strokeWidth={1.75} /> : <Moon size={17} strokeWidth={1.75} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-border bg-secondary/60 text-foreground hover:bg-secondary transition-colors"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X size={19} strokeWidth={1.75} /> : <Menu size={19} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              key="nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={shouldReduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: "100%" }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[min(320px,86vw)] bg-background border-l border-border flex flex-col lg:hidden shadow-2xl"
              style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
            >
              <div className="h-16 px-5 border-b border-border flex items-center justify-between">
                <span className="font-display text-sm font-semibold text-foreground">Navigation</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X size={19} strokeWidth={1.75} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1" aria-label="Mobile links">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.replace("#", "");
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`flex items-center min-h-[46px] px-3.5 rounded-lg text-[15px] font-medium transition-colors ${
                        isActive
                          ? "bg-secondary text-foreground border-l-2 border-accent"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>

              <div className="p-4 border-t border-border space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setResumeOpen(true);
                  }}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <FileText size={16} strokeWidth={1.75} />
                  <span>Executive Resume</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />
    </>
  );
};

export default Navbar;
