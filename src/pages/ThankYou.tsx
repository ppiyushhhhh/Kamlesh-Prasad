import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const ThankYou = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <Helmet>
        <title>Message Received | Kamlesh Prasad</title>
        <meta name="description" content="Thank you for contacting Kamlesh Prasad. Your message has been received." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <main className="bg-background text-foreground min-h-screen flex items-center justify-center px-4 sm:px-6 py-16">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md rounded-xl border border-border bg-card p-8 sm:p-10 text-center shadow-sm"
        >
          <div className="mx-auto mb-5 inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary text-accent">
            <CheckCircle2 size={24} strokeWidth={1.75} />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-3">
            Message Received
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-7">
            Thank you for reaching out. Your inquiry has been received by Kamlesh Prasad. Expect a response shortly.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <ArrowLeft size={16} strokeWidth={1.75} />
            <span>Return to Portfolio</span>
          </Link>
        </motion.div>
      </main>
    </>
  );
};

export default ThankYou;
