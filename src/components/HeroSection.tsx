import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText, Linkedin, X } from "lucide-react";
import kamleshPhoto from "@/assets/optimized/kamlesh-photo.webp";
import ResumeModal from "@/components/ResumeModal";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const HeroSection = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const enter = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="bg-background text-foreground pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="container-exec">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side: 55% Executive Introduction */}
          <div className="lg:col-span-7 min-w-0">
            <motion.p
              {...enter(0)}
              className="text-sm font-medium text-accent mb-3"
            >
              Chief Information Officer
            </motion.p>

            <motion.h1
              {...enter(0.05)}
              className="hero-headline font-display font-bold text-foreground mb-4"
            >
              Kamlesh Prasad
            </motion.h1>

            <motion.p
              {...enter(0.1)}
              className="text-lg sm:text-xl lg:text-2xl font-display font-medium text-foreground/90 leading-snug mb-4 max-w-2xl"
            >
              Enterprise Technology, Cybersecurity &amp; Digital Transformation
            </motion.p>

            <motion.p
              {...enter(0.14)}
              className="body-lead text-muted-foreground max-w-[60ch] mb-7"
            >
              Leading enterprise technology strategy, digital transformation and cybersecurity governance across real estate and retail, backed by over 22 years of industry experience.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              {...enter(0.18)}
              className="flex flex-wrap items-center gap-3 mb-7"
            >
              <a
                href="#experience"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity duration-150"
              >
                <span>View Experience</span>
                <ArrowRight size={16} strokeWidth={1.75} />
              </a>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-lg border border-border bg-card text-foreground text-sm font-medium hover:bg-secondary transition-colors duration-150"
              >
                <FileText size={16} strokeWidth={1.75} />
                <span>Executive Resume</span>
              </button>
            </motion.div>

            {/* Subtle Metadata & Links */}
            <motion.div
              {...enter(0.22)}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 border-t border-border text-sm text-muted-foreground"
            >
              <span>Runwal Realty · Mumbai, India</span>
              <span className="hidden sm:inline text-border" aria-hidden="true">|</span>
              <a
                href="https://www.linkedin.com/in/kamleshsprasad0512/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors duration-150 min-h-[32px]"
                aria-label="Kamlesh Prasad on LinkedIn"
              >
                <Linkedin size={15} strokeWidth={1.75} />
                <span>LinkedIn</span>
              </a>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-foreground transition-colors duration-150 min-h-[32px] inline-flex items-center"
              >
                Contact
              </a>
            </motion.div>
          </div>

          {/* Right Side: 45% Clean Editorial Portrait */}
          <motion.div
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 12 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] as const },
                })}
            className="lg:col-span-5 flex justify-start lg:justify-end min-w-0"
          >
            <button
              type="button"
              onClick={() => setPhotoOpen(true)}
              aria-label="View full executive portrait of Kamlesh Prasad"
              className="group block w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[400px] aspect-[4/5] overflow-hidden rounded-xl border border-border bg-secondary shadow-sm transition-shadow duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <img
                src={kamleshPhoto}
                alt="Kamlesh Prasad, Chief Information Officer"
                width={400}
                height={500}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </button>
          </motion.div>
        </div>
      </div>

      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />

      <Dialog open={photoOpen} onOpenChange={setPhotoOpen}>
        <DialogContent className="max-w-2xl w-[94vw] p-0 bg-card border-border overflow-hidden [&>button]:hidden rounded-xl">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
            <div>
              <DialogTitle className="text-sm font-display font-semibold text-foreground">
                Kamlesh Prasad
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                Chief Information Officer · Runwal Realty
              </DialogDescription>
            </div>
            <button
              type="button"
              onClick={() => setPhotoOpen(false)}
              aria-label="Close portrait preview"
              className="w-9 h-9 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <X size={18} strokeWidth={1.75} />
            </button>
          </div>
          <div className="p-4 sm:p-6 bg-secondary/40 flex items-center justify-center">
            <img
              src={kamleshPhoto}
              alt="Kamlesh Prasad, Chief Information Officer"
              className="max-h-[75dvh] w-auto max-w-full rounded-lg object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default HeroSection;
