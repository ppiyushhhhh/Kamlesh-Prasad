import { useState, useRef } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Building2, ChevronDown } from "lucide-react";

import runwalLogo from "@/assets/optimized/logos/runwal-realty.webp";
import nexusLogo from "@/assets/optimized/logos/nexus-malls.webp";
import avenueLogo from "@/assets/optimized/logos/avenue-ecommerce.webp";
import accentureLogo from "@/assets/optimized/logos/accenture.webp";
import ibmLogo from "@/assets/optimized/logos/ibm.webp";
import sitelLogo from "@/assets/optimized/logos/sitel.webp";

const companyLogos: Record<string, string> = {
  "Runwal Realty": runwalLogo,
  "Nexus Malls": nexusLogo,
  "Avenue E-Commerce Limited": avenueLogo,
  "Accenture Consulting Services": accentureLogo,
  "IBM India Pvt Ltd": ibmLogo,
  "Sitel India Pvt Ltd": sitelLogo,
};

interface Role {
  title: string;
  duration: string;
  location: string;
  highlights: string[];
}

interface Company {
  id: string;
  name: string;
  period: string;
  tenure: string;
  primaryRole: string;
  location: string;
  summary: string;
  outcomes: string;
  roles: Role[];
}

const experienceData: Company[] = [
  {
    id: "runwal-realty",
    name: "Runwal Realty",
    period: "May 2026 – Present",
    tenure: "Current",
    primaryRole: "Chief Information Officer",
    location: "Mumbai, India",
    summary:
      "Leading enterprise IT strategy, digital transformation, SAP & Salesforce modernization, and Zero Trust cybersecurity governance across real estate and retail operations.",
    outcomes: "Enterprise CIO · SAP & Salesforce · AI/ML & IoT · Zero Trust",
    roles: [
      {
        title: "Chief Information Officer",
        duration: "Aug 2026 – Present",
        location: "Mumbai, Maharashtra, India",
        highlights: [
          "Direct enterprise information technology strategy, digital transformation, and cybersecurity governance across Runwal Realty.",
          "Drive AI/ML integration, IoT for retail and real estate, and enterprise cloud modernization.",
          "Oversee core enterprise platforms including SAP, Salesforce (SFDC), omnichannel retail, and high-availability infrastructure.",
          "Head the Information Security & Cyber Security practice, enforcing a Zero Trust posture and regulatory compliance.",
        ],
      },
      {
        title: "Chief Technology Officer",
        duration: "May 2026 – Aug 2026",
        location: "Mumbai, Maharashtra, India",
        highlights: [
          "Directed technology architecture, infrastructure modernization, and enterprise cloud systems for Runwal Realty.",
          "Led IT infrastructure, cybersecurity, and enterprise systems to ensure scalable, secure, and resilient technology operations.",
          "Aligned technology execution with business priorities, modernizing sales, service, and customer engagement platforms.",
        ],
      },
    ],
  },
  {
    id: "nexus-malls",
    name: "Nexus Malls",
    period: "Dec 2017 – May 2026",
    tenure: "8+ yrs",
    primaryRole: "General Manager – IT & Cyber Security",
    location: "Mumbai, India",
    summary:
      "Scaled Pan-India retail REIT IT operations from 2 to 20+ mega properties with zero data loss, governed a ₹250M annual IT budget, and established the CISO practice.",
    outcomes: "2 to 20+ Malls · ₹250M Budget · 98% Cloud · 100% SSO · REIT ERM 3.2",
    roles: [
      {
        title: "General Manager – Information Technology & Cyber Security",
        duration: "Dec 2017 – May 2026",
        location: "Mumbai, India",
        highlights: [
          "Directed Pan-India IT operations, ITSM workflows, and asset management (ITAM) across 20+ properties.",
          "Managed enterprise ServiceDesk operations, establishing strict SLA governance and incident response standards.",
          "Led IT Security Practice across SOC, NOC, ITSM, ITAM, and BCP-DR business continuity frameworks.",
          "Accountable for ₹250M annual IT budget, driving continuous quality improvements and cost efficiencies.",
          "Partnered with M&A leadership to execute seamless knowledge transfer and digital capability integrations.",
          "Structured SOWs, RFIs/RFPs, and IT services contracts in close coordination with commercial teams.",
        ],
      },
      {
        title: "Key Strategic Milestones",
        duration: "Leadership Impact",
        location: "Pan-India",
        highlights: [
          "Scaled IT operations from 2 malls to 20+ properties with seamless data migration and zero data loss.",
          "Established and directed the CISO practice for the entire organization.",
          "Executed 4 comprehensive VAPT cycles with Red and Blue Teams across mobile and omnichannel platforms.",
          "Implemented 100% SSO (Single Sign-On) across all enterprise applications and deployed SIEM, EDR, and Zscaler.",
          "Completed post-listing ERM audit, achieving a risk score of 3.2 (benchmark within REIT).",
          "Supported Nexus One platform deployment across 13 malls, onboarding 400,000+ customers.",
          "Transformed Nexus into a 98% Cloud Compute organization across SaaS, PaaS, and IaaS.",
          "Engineered DPDP Act 2023 compliance readiness framework.",
        ],
      },
    ],
  },
  {
    id: "avenue-ecommerce",
    name: "Avenue E-Commerce Limited",
    period: "2015 – 2017",
    tenure: "3 yrs",
    primaryRole: "Manager – IT Infrastructure / Start-Up Lead",
    location: "Mumbai, India",
    summary:
      "Architected a 3-Tier DC/DR/NDR data center foundation, deployed 1,100 VMs with MPLS networking, and launched 60 stores with zero downtime.",
    outcomes: "3-Tier DC/DR/NDR · 1,100 VMs · 60 Stores Live · Zero Downtime",
    roles: [
      {
        title: "Manager – IT Infrastructure / Start-Up Lead",
        duration: "2015 – 2017",
        location: "Mumbai, India",
        highlights: [
          "Designed and executed 3-Tier data center architecture (DC, DR and NDR).",
          "Led deployment of firewalls, 1,100 VMs with MPLS network, taking 60 stores live with zero downtime.",
          "Configured GSLB, SLB (Radware), LLB, and Telco Active-Active HA (SD-WAN).",
          "Delivered 2-year IT roadmap with 1 fulfillment center and 100-store scale capacity.",
          "Established initial SOC and performed inaugural VAPT with zero critical gaps.",
        ],
      },
    ],
  },
  {
    id: "accenture",
    name: "Accenture Consulting Services",
    period: "2014 – 2015",
    tenure: "1 yr",
    primaryRole: "Consulting – IT Infrastructure",
    location: "Mumbai, India",
    summary:
      "Led infrastructure consulting for Raymond Limited across 13 portfolio companies, overseeing data migration, server consolidation, and 10,000+ IT assets.",
    outcomes: "Raymond Limited · 13 Companies · 10,000+ Assets Managed",
    roles: [
      {
        title: "Consulting – IT Infrastructure",
        duration: "2014 – 2015",
        location: "Mumbai, India",
        highlights: [
          "Led enterprise consulting assignments in India for Raymond Limited (Thane).",
          "Managed data migration, server consolidation, and SharePoint applications across 13 portfolio companies.",
          "Directed PAN-India IT operations for stores, retail outlets, warehouses, and manufacturing plants.",
          "Managed life-cycle and security of 10,000+ enterprise IT assets.",
        ],
      },
    ],
  },
  {
    id: "ibm",
    name: "IBM India Pvt Ltd",
    period: "2007 – 2014",
    tenure: "7 yrs",
    primaryRole: "Server Support & IT Infrastructure Delivery Lead",
    location: "India & Zambia",
    summary:
      "Delivered multi-OS enterprise infrastructure across AIX, UNIX, VMware, and Windows for Telco and BFSI clients; previously managed US technical support at IBM Daksh.",
    outcomes: "AIX / UNIX / VMware · West India Delivery Lead · India & Africa",
    roles: [
      {
        title: "Server Support Delivery Lead & IT Infrastructure Lead",
        duration: "2008 – 2014",
        location: "Mumbai, India & Zambia, Africa",
        highlights: [
          "Delivered enterprise infrastructure across AIX, HP UNIX, VMware, Windows, and RHEL environments.",
          "Managed backup operations using IBM Tivoli and HP Data Protector for Telco, BFSI, Sales, and FMCG sectors.",
          "Served as West India Accounts server support and infrastructure delivery lead.",
        ],
      },
      {
        title: "Assistant Manager Operations (IBM Daksh)",
        duration: "2007 – 2008",
        location: "Pune, India",
        highlights: [
          "Led HP 6J Technical Support operations for US enterprise clients.",
          "Managed call volume, CSAT benchmarks, and AHT metrics across operational teams.",
        ],
      },
    ],
  },
  {
    id: "sitel",
    name: "Sitel India Pvt Ltd",
    period: "2003 – 2007",
    tenure: "4 yrs",
    primaryRole: "Team Manager",
    location: "Mumbai & Hyderabad",
    summary:
      "Managed business outsourcing and technical support operations for AOL, Earthlink, and Dell Tech Support with disciplined SLA and quality governance.",
    outcomes: "Dell Tech Support · AOL & Earthlink · Quality SLAs",
    roles: [
      {
        title: "Team Manager",
        duration: "2003 – 2007",
        location: "Mumbai & Hyderabad, India",
        highlights: [
          "Managed business outsourcing operations for AOL, Earthlink, and Dell Tech Support.",
          "Led team governance, quality management frameworks, and support SLAs.",
        ],
      },
    ],
  },
];

const CompanyLogo = ({ name }: { name: string }) => {
  const [failed, setFailed] = useState(false);
  const src = companyLogos[name];

  if (!src || failed) {
    return (
      <div className="w-11 h-11 rounded-lg border border-border bg-secondary flex items-center justify-center shrink-0 text-muted-foreground">
        <Building2 size={18} strokeWidth={1.75} />
      </div>
    );
  }

  return (
    <div className="w-11 h-11 rounded-lg border border-border bg-white p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
      <img
        src={src}
        alt={`${name} logo`}
        width={34}
        height={34}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-contain"
        onError={() => setFailed(true)}
      />
    </div>
  );
};

const ExperienceSection = () => {
  const [expandedIds, setExpandedIds] = useState<string[]>(["runwal-realty"]);
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const visible = inView || shouldReduceMotion;

  const allExpanded = expandedIds.length === experienceData.length;

  const toggleCompany = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setExpandedIds(allExpanded ? ["runwal-realty"] : experienceData.map((c) => c.id));
  };

  return (
    <section
      id="experience"
      className="section-padding bg-section-alt border-b border-border"
    >
      <div ref={ref} className="container-exec">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={visible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <p className="text-sm font-medium text-accent mb-2.5">Career History</p>
            <h2 className="section-heading font-display font-semibold text-foreground">
              Professional Experience
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:bg-secondary transition-colors duration-150"
          >
            <span>{allExpanded ? "Collapse All" : "Expand All"}</span>
            <ChevronDown
              size={15}
              strokeWidth={1.75}
              className={`transition-transform duration-200 ${allExpanded ? "rotate-180" : ""}`}
            />
          </button>
        </motion.div>

        {/* Subtle Vertical Timeline */}
        <div className="relative pl-5 sm:pl-8">
          <div
            className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-px bg-border"
            aria-hidden="true"
          />

          <div className="divide-y divide-border border-y border-border">
            {experienceData.map((company, idx) => {
              const isExpanded = expandedIds.includes(company.id);
              const isCurrent = idx === 0;
              const panelId = `exp-panel-${company.id}`;

              return (
                <div key={company.id} className="relative py-5 sm:py-6">
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-5 sm:-left-8 top-[30px] w-[15px] h-[15px] rounded-full border-2 flex items-center justify-center ${
                      isCurrent
                        ? "border-accent bg-accent/20"
                        : "border-border bg-background"
                    }`}
                    aria-hidden="true"
                  >
                    {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
                  </span>

                  {/* Company Header Button */}
                  <button
                    type="button"
                    onClick={() => toggleCompany(company.id)}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    className="w-full text-left group flex flex-col md:flex-row md:items-start gap-3 md:gap-6 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex items-start gap-3.5 min-w-0 flex-1">
                      <CompanyLogo name={company.name} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                            {company.name}
                          </h3>
                          <span className="text-xs font-medium text-muted-foreground">
                            {company.tenure}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-foreground/85 mt-0.5">
                          {company.primaryRole}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 md:hidden">
                          {company.period} · {company.location}
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed mt-2 max-w-[68ch]">
                          {company.summary}
                        </p>
                        <p className="text-xs font-medium text-accent mt-2">
                          {company.outcomes}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 md:pt-1">
                      <div className="hidden md:block text-right">
                        <p className="text-sm font-medium text-foreground whitespace-nowrap">
                          {company.period}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {company.location}
                        </p>
                      </div>
                      <span
                        className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-border bg-card text-muted-foreground group-hover:text-foreground group-hover:bg-secondary transition-colors"
                        aria-hidden="true"
                      >
                        <ChevronDown
                          size={16}
                          strokeWidth={1.75}
                          className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                        />
                      </span>
                    </div>
                  </button>

                  {/* Expandable Roles & Responsibilities */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-label={`${company.name} responsibilities`}
                        initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 sm:pl-[58px] space-y-5">
                          {company.roles.map((role) => (
                            <div
                              key={role.title}
                              className="border-l border-border pl-4 sm:pl-5 space-y-2"
                            >
                              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                                <h4 className="font-display text-sm sm:text-[15px] font-semibold text-foreground">
                                  {role.title}
                                </h4>
                                <span className="text-xs text-muted-foreground whitespace-nowrap">
                                  {role.duration} · {role.location}
                                </span>
                              </div>
                              <ul className="space-y-1.5">
                                {role.highlights.map((highlight, hIdx) => (
                                  <li
                                    key={hIdx}
                                    className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2.5"
                                  >
                                    <span
                                      className="w-1 h-1 rounded-full bg-accent shrink-0 mt-[9px]"
                                      aria-hidden="true"
                                    />
                                    <span>{highlight}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
