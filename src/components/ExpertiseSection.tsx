import { useState, useRef } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Compass,
  ShieldCheck,
  RefreshCw,
  Cloud,
  Sparkles,
  Headset,
  Scale,
  LifeBuoy,
  Briefcase,
  Users,
  ChevronDown,
} from "lucide-react";

interface ExpertiseDomain {
  id: string;
  title: string;
  icon: typeof Compass;
  description: string;
  focus: string;
}

const domains: ExpertiseDomain[] = [
  {
    id: "strategy",
    title: "Enterprise IT Strategy",
    icon: Compass,
    description:
      "Multi-year IT roadmaps, architecture modernization, and executive technology alignment supporting business growth.",
    focus: "CXO Advisory · Steering Committees · Portfolio Scaling",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Risk Management",
    icon: ShieldCheck,
    description:
      "End-to-end CISO defense covering Zero Trust architecture, SOC/NOC operations, SIEM, EDR, Zscaler, and Red/Blue Team VAPT.",
    focus: "Zero Trust · SIEM & EDR · Threat Defense",
  },
  {
    id: "transformation",
    title: "Digital Transformation",
    icon: RefreshCw,
    description:
      "Modernizing SAP ERP, Salesforce (SFDC), omnichannel retail ecosystems, M&A IT integration, and 100% SSO adoption.",
    focus: "SAP · Salesforce · M&A Integration · 100% SSO",
  },
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    icon: Cloud,
    description:
      "Hybrid cloud architecture (98% SaaS/PaaS/IaaS), AWS, Linux/Ubuntu, VMware vSphere, SD-WAN, MPLS, and Cloudflare edge security.",
    focus: "AWS · Linux · VMware · Cloudflare · Hybrid Identity",
  },
  {
    id: "ai",
    title: "AI & Emerging Technologies",
    icon: Sparkles,
    description:
      "Practical enterprise adoption of AI/ML integrations, retail and real estate IoT ecosystems, and modern data analytics roadmaps.",
    focus: "AI/ML Integration · Retail/Real Estate IoT · Analytics",
  },
  {
    id: "itsm",
    title: "IT Service Management",
    icon: Headset,
    description:
      "Structured ITIL service operations, ManageEngine ServiceDesk Plus, incident/problem/change workflows, and 10,000+ asset lifecycles.",
    focus: "ITIL Operations · ServiceDesk Plus · ITAM (10,000+ Assets)",
  },
  {
    id: "governance",
    title: "IT Governance & Compliance",
    icon: Scale,
    description:
      "Regulatory readiness and audit excellence across ITGC, SEBI, CERT-In, DPDP Act 2023, and REIT ERM benchmark scoring (3.2).",
    focus: "ITGC · DPDP Act 2023 · SEBI & CERT-In · ERM 3.2",
  },
  {
    id: "continuity",
    title: "Business Continuity",
    icon: LifeBuoy,
    description:
      "3-Tier data center architecture (DC, DR & NDR), active-active high availability, backup operations, and zero-data-loss migrations.",
    focus: "3-Tier DC/DR/NDR · Active-Active HA · BCP-DR",
  },
  {
    id: "vendor",
    title: "Vendor & Budget Management",
    icon: Briefcase,
    description:
      "Accountability for ₹250M annual IT budgets, SOW/RFI/RFP governance, and contract negotiations with IBM, Dell, and Accenture.",
    focus: "₹250M Budget · RFP/SOW · Multi-Vendor Delivery",
  },
  {
    id: "leadership",
    title: "Technology Leadership",
    icon: Users,
    description:
      "Building resilient, cross-functional IT teams spanning multi-site retail, real estate, and global consulting delivery models.",
    focus: "Cross-Functional Teams · SLA Governance · Mentoring",
  },
];

const ExpertiseSection = () => {
  const [openMobileId, setOpenMobileId] = useState<string | null>("strategy");
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const visible = inView || shouldReduceMotion;

  return (
    <section
      id="expertise"
      className="section-padding bg-background border-b border-border"
    >
      <div ref={ref} className="container-exec">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={visible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.4 }}
          className="mb-10 max-w-2xl"
        >
          <p className="text-sm font-medium text-accent mb-2.5">Capabilities</p>
          <h2 className="section-heading font-display font-semibold text-foreground mb-3">
            Leadership &amp; Expertise
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Core executive domains spanning strategy, security governance, enterprise platforms, and resilient multi-site operations.
          </p>
        </motion.div>

        {/* Desktop / Tablet Clean 2-3 Column Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0 border-t border-border">
          {domains.map((domain) => {
            const Icon = domain.icon;
            return (
              <div
                key={domain.id}
                className="py-7 border-b border-border group transition-colors duration-150"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <Icon
                    size={18}
                    strokeWidth={1.65}
                    className="text-accent shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {domain.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-2.5">
                  {domain.description}
                </p>
                <p className="text-xs text-muted-foreground/85 font-medium">
                  {domain.focus}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mobile Compact Accordion */}
        <div className="md:hidden divide-y divide-border border-y border-border">
          {domains.map((domain) => {
            const Icon = domain.icon;
            const isOpen = openMobileId === domain.id;
            const panelId = `expertise-panel-${domain.id}`;

            return (
              <div key={domain.id}>
                <button
                  type="button"
                  onClick={() => setOpenMobileId(isOpen ? null : domain.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full min-h-[52px] py-3.5 flex items-center justify-between gap-3 text-left"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon size={17} strokeWidth={1.65} className="text-accent shrink-0" aria-hidden="true" />
                    <span className="font-display text-[15px] font-medium text-foreground truncate">
                      {domain.title}
                    </span>
                  </span>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.75}
                    className={`text-muted-foreground shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4 pl-7 pr-2 space-y-2">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {domain.description}
                        </p>
                        <p className="text-xs font-medium text-accent">{domain.focus}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Languages footer note */}
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Languages:</span>
          <span>English (Professional)</span>
          <span className="text-border" aria-hidden="true">·</span>
          <span>Hindi (Native / Full Professional)</span>
          <span className="text-border" aria-hidden="true">·</span>
          <span>Marathi (Professional)</span>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
