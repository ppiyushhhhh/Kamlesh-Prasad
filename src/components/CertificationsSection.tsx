import { useState, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Award, GraduationCap, ShieldCheck } from "lucide-react";

import mitLogo from "@/assets/optimized/logos/mit-logo.webp";
import smuLogo from "@/assets/optimized/logos/smu-logo.webp";

type TabId = "executive" | "certifications" | "academic";

interface CredentialEntry {
  title: string;
  issuer: string;
  year: string;
  detail: string;
  logo?: string;
  icon: typeof Award;
}

const tabs: { id: TabId; label: string; items: CredentialEntry[] }[] = [
  {
    id: "executive",
    label: "Executive Education",
    items: [
      {
        title: "Post Graduate Certificate in Cyber Security",
        issuer: "MIT xPRO, USA",
        year: "2024",
        detail: "Executive cybersecurity strategy, threat defense, and enterprise systems resilience.",
        logo: mitLogo,
        icon: ShieldCheck,
      },
      {
        title: "Leadership Excellence & Development (LEAD) Program",
        issuer: "upGrad Enterprise",
        year: "2024",
        detail: "Executive leadership mastery, strategic transformation, and cross-functional team orchestration.",
        icon: Award,
      },
    ],
  },
  {
    id: "certifications",
    label: "Professional Certifications",
    items: [
      {
        title: "ITIL Intermediate – Service Operations",
        issuer: "AXELOS / ITIL",
        year: "Verified",
        detail: "Operational lifecycle governance, service desk workflows, incident/problem management, and SLA compliance.",
        icon: ShieldCheck,
      },
      {
        title: "ITIL V3 Foundation",
        issuer: "AXELOS / ITIL",
        year: "Verified",
        detail: "Enterprise IT service management framework and continual service improvement alignment.",
        icon: ShieldCheck,
      },
      {
        title: "VMware vSphere 6.5 Foundations",
        issuer: "VMware",
        year: "Verified",
        detail: "Data center virtualization, vCenter administration, ESXi compute optimization, and HA/DRS clusters.",
        icon: Award,
      },
      {
        title: "MCITP Enterprise (Microsoft Windows Server)",
        issuer: "Microsoft",
        year: "Verified",
        detail: "Enterprise Windows Server architecture, Active Directory Domain Services, and identity governance.",
        icon: Award,
      },
      {
        title: "Microsoft Exchange Certified",
        issuer: "Microsoft",
        year: "Verified",
        detail: "Corporate messaging infrastructure, high-availability clustering, transport security, and compliance.",
        icon: Award,
      },
    ],
  },
  {
    id: "academic",
    label: "Academic Qualifications",
    items: [
      {
        title: "MBA – Systems",
        issuer: "Sikkim Manipal (Open) University, India",
        year: "2014",
        detail: "Information systems management, enterprise IT strategy, and operations leadership.",
        logo: smuLogo,
        icon: GraduationCap,
      },
      {
        title: "BSc – Graduate",
        issuer: "Madhya Pradesh Bhoj (Open) University, India",
        year: "Graduate",
        detail: "Foundational sciences and quantitative studies.",
        icon: GraduationCap,
      },
    ],
  },
];

const CertificationsSection = () => {
  const [activeTab, setActiveTab] = useState<TabId>("executive");
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const visible = inView || shouldReduceMotion;

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveTab(tabs[(idx + 1) % tabs.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab(tabs[(idx - 1 + tabs.length) % tabs.length].id);
    }
  };

  return (
    <section
      id="certifications"
      className="section-padding bg-section-alt border-b border-border relative"
    >
      {/* Preserve #education anchor target */}
      <span id="education" className="absolute -top-20" aria-hidden="true" />

      <div ref={ref} className="container-exec">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={visible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <p className="text-sm font-medium text-accent mb-2.5">Qualifications</p>
          <h2 className="section-heading font-display font-semibold text-foreground mb-2">
            Credentials &amp; Education
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Executive programs, industry certifications, and academic degrees underpinning 22+ years of enterprise leadership.
          </p>
        </motion.div>

        {/* Accessible Tabs */}
        <div
          role="tablist"
          aria-label="Credentials and education categories"
          className="flex flex-wrap gap-1 border-b border-border mb-2"
        >
          {tabs.map((tab, idx) => {
            const selected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`relative min-h-[44px] px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  selected
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                {selected && (
                  <span
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-accent"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Panel */}
        <div
          id={`panel-${currentTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${currentTab.id}`}
          className="divide-y divide-border border-b border-border"
        >
          {currentTab.items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0">
                  {item.logo ? (
                    <div className="w-11 h-11 rounded-lg border border-border bg-white p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                      <img
                        src={item.logo}
                        alt={`${item.issuer} logo`}
                        width={36}
                        height={36}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-11 h-11 rounded-lg border border-border bg-card flex items-center justify-center shrink-0 text-accent">
                      <Icon size={18} strokeWidth={1.65} aria-hidden="true" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-foreground leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-foreground/80 mt-0.5">
                      {item.issuer}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed max-w-[64ch]">
                      {item.detail}
                    </p>
                  </div>
                </div>

                <span className="text-xs sm:text-sm font-medium text-accent sm:text-right shrink-0 pl-[60px] sm:pl-0 whitespace-nowrap">
                  {item.year}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
