import { useState } from "react";
import { ArrowUp, FileText, Linkedin, Mail } from "lucide-react";
import ResumeModal from "@/components/ResumeModal";
import kpLogo from "@/assets/optimized/kamlesh-prasad-logo.webp";

const Footer = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-section-alt text-foreground border-t border-border px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="container-exec">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-border">
          {/* Identity */}
          <div className="flex items-center gap-3">
            <img
              src={kpLogo}
              alt="Kamlesh Prasad monogram"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="w-9 h-9 rounded-md border border-border object-contain bg-[#101112] p-0.5 shrink-0"
            />
            <div>
              <p className="font-display text-sm font-semibold text-foreground leading-tight">
                Kamlesh Prasad
              </p>
              <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                Chief Information Officer · Mumbai, India
              </p>
            </div>
          </div>

          {/* Direct Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <a
              href="https://www.linkedin.com/in/kamleshsprasad0512/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors min-h-[36px]"
            >
              <Linkedin size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:hello@kamleshprasad.com"
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors min-h-[36px]"
            >
              <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>hello@kamleshprasad.com</span>
            </a>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors min-h-[36px]"
            >
              <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors min-h-[36px]"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Kamlesh Prasad. All rights reserved.</p>
          <p>
            Developed by{" "}
            <a
              href="https://www.linkedin.com/in/ppiyushhhh"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground underline underline-offset-2 transition-colors"
            >
              Piyush Prasad
            </a>
          </p>
        </div>
      </div>

      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />
    </footer>
  );
};

export default Footer;
