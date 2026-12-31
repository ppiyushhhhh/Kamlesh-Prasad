import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const responsibilities = [
  {
    title: "Business Transformation",
    description:
      "Aligning enterprise ERP, CRM, and omnichannel digital platforms with long-term commercial growth across retail and real estate.",
  },
  {
    title: "Enterprise Technology Strategy",
    description:
      "Defining multi-year IT roadmaps, hybrid cloud architectures, and ₹250M+ annual budget investments with measurable operational outcomes.",
  },
  {
    title: "Cybersecurity Governance",
    description:
      "Directing CISO programs, Zero Trust architecture, SIEM/EDR defense, VAPT cycles, and DPDP Act 2023 compliance readiness.",
  },
  {
    title: "Organizational Leadership",
    description:
      "Building cross-functional IT teams and managing strategic delivery partnerships with global enterprises including IBM, Dell, and Accenture.",
  },
];

const ProfileSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const visible = inView || shouldReduceMotion;

  return (
    <section
      id="profile"
      className="section-padding bg-background border-b border-border"
    >
      <div ref={ref} className="container-exec">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Executive Biography & Philosophy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={visible ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <p className="text-sm font-medium text-accent mb-2.5">About</p>
            <h2 className="section-heading font-display font-semibold text-foreground mb-6">
              Executive Profile
            </h2>

            <div className="space-y-4 text-muted-foreground body-lead max-w-[64ch]">
              <p>
                Kamlesh Prasad is a Chief Information Officer with deep enterprise experience spanning retail REIT operations, real estate transformation, global IT consulting (IBM and Accenture), and multi-region technical support services for India and the United States.
              </p>
              <p>
                Over the past decade, he has led large-scale platform modernizations, M&amp;A technology integrations, enterprise service management (ITSM/ITIL), and 10,000+ asset lifecycle programs — delivering complex migrations and nationwide launches with zero data loss and disciplined SLA governance.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-border max-w-[64ch]">
              <h3 className="text-base font-display font-semibold text-foreground mb-2">
                Leadership Philosophy
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Technology leadership succeeds when resilience, security, and business clarity move together. Partnering closely with CXOs, business unit heads, and engineering teams, he prioritizes dependable execution, measurable governance, and pragmatic innovation over complexity.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Key Leadership Responsibilities */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={visible ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0"
          >
            <h3 className="text-sm font-medium text-muted-foreground mb-4 lg:mt-10">
              Key Leadership Responsibilities
            </h3>
            <div className="divide-y divide-border border-y border-border">
              {responsibilities.map((item) => (
                <div key={item.title} className="py-5 first:pt-4 last:pb-4">
                  <h4 className="font-display text-base font-semibold text-foreground mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
