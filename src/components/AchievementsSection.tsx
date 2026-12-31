import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Images } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

// Full optimized WebP photos
import devops2026Full from "@/assets/optimized/award-devops-security-2026.webp";
import trophyFull from "@/assets/optimized/award-cybersec-trophy.webp";
import stageFull from "@/assets/optimized/award-cybersec-stage.webp";
import ceremonyFull from "@/assets/optimized/award-cybersec-ceremony.webp";
import dell1Full from "@/assets/optimized/dell-tech-world-2025-1.webp";
import dell2Full from "@/assets/optimized/dell-tech-world-2025-2.webp";
import appdevTrophyFull from "@/assets/optimized/award-appdevsec-trophy.webp";
import appdevStage1Full from "@/assets/optimized/award-appdevsec-stage-1.webp";
import appdevStage2Full from "@/assets/optimized/award-appdevsec-stage-2.webp";
import cyberMgmtTrophyFull from "@/assets/optimized/award-cybersec-mgmt-trophy.webp";
import cyberMgmtStage1Full from "@/assets/optimized/award-cybersec-mgmt-stage-1.webp";
import cyberMgmtStage2Full from "@/assets/optimized/award-cybersec-mgmt-stage-2.webp";
import cyberMgmtStage3Full from "@/assets/optimized/award-cybersec-mgmt-stage-3.webp";
import nexus7Y1Full from "@/assets/optimized/award-nexus-7years-1.webp";
import nexus7Y2Full from "@/assets/optimized/award-nexus-7years-2.webp";
import bestTech1Full from "@/assets/optimized/award-best-tech-impl-2024-1.webp";
import bestTech2Full from "@/assets/optimized/award-best-tech-impl-2024-2.webp";
import bestTech3Full from "@/assets/optimized/award-best-tech-impl-2024-3.webp";
import bestTech4Full from "@/assets/optimized/award-best-tech-impl-2024-4.webp";
import nexusCertFull from "@/assets/optimized/award-nexus-certificate.webp";
import nexusPres1Full from "@/assets/optimized/award-nexus-presentation-1.webp";
import nexusPres2Full from "@/assets/optimized/award-nexus-presentation-2.webp";
import upgradCertFull from "@/assets/optimized/award-upgrad-certificate.webp";
import upgradCeremonyFull from "@/assets/optimized/award-upgrad-ceremony.webp";
import quanticTrophyFull from "@/assets/optimized/award-quantic-trophy.webp";
import quanticStageFull from "@/assets/optimized/award-quantic-stage.webp";
import quanticGroup1Full from "@/assets/optimized/award-quantic-group-1.webp";
import quanticGroup2Full from "@/assets/optimized/award-quantic-group-2.webp";

// Responsive WebP thumbnails
import devops2026Thumb from "@/assets/optimized/thumbs/award-devops-security-2026.webp";
import trophyThumb from "@/assets/optimized/thumbs/award-cybersec-trophy.webp";
import stageThumb from "@/assets/optimized/thumbs/award-cybersec-stage.webp";
import ceremonyThumb from "@/assets/optimized/thumbs/award-cybersec-ceremony.webp";
import dell1Thumb from "@/assets/optimized/thumbs/dell-tech-world-2025-1.webp";
import dell2Thumb from "@/assets/optimized/thumbs/dell-tech-world-2025-2.webp";
import appdevTrophyThumb from "@/assets/optimized/thumbs/award-appdevsec-trophy.webp";
import appdevStage1Thumb from "@/assets/optimized/thumbs/award-appdevsec-stage-1.webp";
import appdevStage2Thumb from "@/assets/optimized/thumbs/award-appdevsec-stage-2.webp";
import cyberMgmtTrophyThumb from "@/assets/optimized/thumbs/award-cybersec-mgmt-trophy.webp";
import cyberMgmtStage1Thumb from "@/assets/optimized/thumbs/award-cybersec-mgmt-stage-1.webp";
import cyberMgmtStage2Thumb from "@/assets/optimized/thumbs/award-cybersec-mgmt-stage-2.webp";
import cyberMgmtStage3Thumb from "@/assets/optimized/thumbs/award-cybersec-mgmt-stage-3.webp";
import nexus7Y1Thumb from "@/assets/optimized/thumbs/award-nexus-7years-1.webp";
import nexus7Y2Thumb from "@/assets/optimized/thumbs/award-nexus-7years-2.webp";
import bestTech1Thumb from "@/assets/optimized/thumbs/award-best-tech-impl-2024-1.webp";
import bestTech2Thumb from "@/assets/optimized/thumbs/award-best-tech-impl-2024-2.webp";
import bestTech3Thumb from "@/assets/optimized/thumbs/award-best-tech-impl-2024-3.webp";
import bestTech4Thumb from "@/assets/optimized/thumbs/award-best-tech-impl-2024-4.webp";
import nexusCertThumb from "@/assets/optimized/thumbs/award-nexus-certificate.webp";
import nexusPres1Thumb from "@/assets/optimized/thumbs/award-nexus-presentation-1.webp";
import nexusPres2Thumb from "@/assets/optimized/thumbs/award-nexus-presentation-2.webp";
import upgradCertThumb from "@/assets/optimized/thumbs/award-upgrad-certificate.webp";
import upgradCeremonyThumb from "@/assets/optimized/thumbs/award-upgrad-ceremony.webp";
import quanticTrophyThumb from "@/assets/optimized/thumbs/award-quantic-trophy.webp";
import quanticStageThumb from "@/assets/optimized/thumbs/award-quantic-stage.webp";
import quanticGroup1Thumb from "@/assets/optimized/thumbs/award-quantic-group-1.webp";
import quanticGroup2Thumb from "@/assets/optimized/thumbs/award-quantic-group-2.webp";

interface AwardImage {
  src: string;
  thumb: string;
  alt: string;
}

interface AwardEntry {
  id: string;
  year: string;
  date: string;
  title: string;
  organization: string;
  description: string;
  featured?: boolean;
  images: AwardImage[];
}

const awardsData: AwardEntry[] = [
  {
    id: "devops-security-expert-2026",
    year: "2026",
    date: "May 2026",
    title: "DevOps Security Expert of the Year",
    organization: "DevOps 2.0 Confex & Awards 2026 (Mumbai)",
    description:
      "Recognized at ITC Maratha for leadership in building secure, scalable, and modern digital platforms at Nexus Select Malls.",
    featured: true,
    images: [
      {
        src: devops2026Full,
        thumb: devops2026Thumb,
        alt: "DevOps Security Expert of the Year — DevOps 2.0 Confex & Awards 2026",
      },
    ],
  },
  {
    id: "digital-retail-guardian",
    year: "2026",
    date: "April 2026",
    title: "Digital Retail Guardian Award",
    organization: "CyberSec India Expo & Awards 2026",
    description:
      "Awarded for excellence in safeguarding digital retail infrastructure and leadership in enterprise cybersecurity.",
    featured: true,
    images: [
      { src: trophyFull, thumb: trophyThumb, alt: "Digital Retail Guardian Award trophy" },
      { src: stageFull, thumb: stageThumb, alt: "On stage at CyberSec India Awards 2026" },
      { src: ceremonyFull, thumb: ceremonyThumb, alt: "Receiving the award at CyberSec India Expo 2026" },
    ],
  },
  {
    id: "best-tech-implementation-2024",
    year: "2024",
    date: "June 2024",
    title: "Best Technology Implementation of the Year",
    organization: "7th Edition CIO Conclave & Awards (UBS Forums)",
    description:
      "Recognized by the jury for high-scale enterprise technology execution and operational impact.",
    featured: true,
    images: [
      { src: bestTech1Full, thumb: bestTech1Thumb, alt: "Best Technology Implementation of the Year — CIO Conclave 2024" },
      { src: bestTech2Full, thumb: bestTech2Thumb, alt: "On stage at the 7th Edition CIO Conclave & Awards 2024" },
      { src: bestTech3Full, thumb: bestTech3Thumb, alt: "Receiving the Best Technology Implementation award" },
      { src: bestTech4Full, thumb: bestTech4Thumb, alt: "CIO Conclave & Awards 2024 ceremony" },
    ],
  },
  {
    id: "dell-tech-world-2025",
    year: "2025",
    date: "May 2025",
    title: "Dell Technologies World 2025 – Invited Delegate",
    organization: "Dell Technologies (The Venetian, Las Vegas)",
    description:
      "Invited to attend Dell Tech World 2025 in Las Vegas, engaging with global leaders on enterprise technology, AI, and infrastructure innovation.",
    images: [
      { src: dell1Full, thumb: dell1Thumb, alt: "Dell Technologies World 2025 at The Venetian Resort, Las Vegas" },
      { src: dell2Full, thumb: dell2Thumb, alt: "Attending Dell Tech World 2025" },
    ],
  },
  {
    id: "appdevsec-best-grc-strategy",
    year: "2025",
    date: "2025",
    title: "Best GRC Strategy for DevSecOps (Retail)",
    organization: "AppDevSec Show 2025 by Quantic",
    description:
      "Honored for embedding governance, risk, and compliance into modern security engineering practices across Nexus Select Malls.",
    images: [
      { src: appdevTrophyFull, thumb: appdevTrophyThumb, alt: "Best GRC Strategy for DevSecOps trophy — AppDevSec Show 2025" },
      { src: appdevStage1Full, thumb: appdevStage1Thumb, alt: "Receiving the Best GRC Strategy award on stage" },
      { src: appdevStage2Full, thumb: appdevStage2Thumb, alt: "Acceptance speech at AppDevSec Show 2025" },
    ],
  },
  {
    id: "best-cybersec-mgmt-initiative",
    year: "2025",
    date: "2025",
    title: "Best Cybersecurity Management Initiative",
    organization: "2nd Edition CyberSec Innovation Summit & Awards",
    description:
      "Honored for spearheading the enterprise Cybersecurity Management Initiative at Nexus Select Malls.",
    images: [
      { src: cyberMgmtTrophyFull, thumb: cyberMgmtTrophyThumb, alt: "Best Cybersecurity Management Initiative trophy — CyberSec Awards 2025" },
      { src: cyberMgmtStage2Full, thumb: cyberMgmtStage2Thumb, alt: "Receiving the Best Cybersecurity Management Initiative award on stage" },
      { src: cyberMgmtStage1Full, thumb: cyberMgmtStage1Thumb, alt: "On stage at the CyberSec Innovation Summit & Awards 2025" },
      { src: cyberMgmtStage3Full, thumb: cyberMgmtStage3Thumb, alt: "Award presentation at CyberSec Innovation Summit & Awards 2025" },
    ],
  },
  {
    id: "nexus-select-malls-7-years",
    year: "2025",
    date: "March 2025",
    title: "Nexus Select Malls – 7 Years Leadership Milestone",
    organization: "Nexus Select Malls",
    description:
      "Celebrating seven years of sustained leadership and operational excellence while scaling from 2 to 20+ malls.",
    images: [
      { src: nexus7Y1Full, thumb: nexus7Y1Thumb, alt: "Seven years completion recognition at Nexus Select Malls" },
      { src: nexus7Y2Full, thumb: nexus7Y2Thumb, alt: "Nexus Select Malls 7 years milestone celebration" },
    ],
  },
  {
    id: "nexus-one-heroes",
    year: "2024",
    date: "July 2024",
    title: "Nexus One Heroes Award",
    organization: "Nexus Malls Executive Committee",
    description:
      "Recognized for leadership and driving digital excellence across 13 properties and 400,000+ app users.",
    images: [
      { src: nexusCertFull, thumb: nexusCertThumb, alt: "Nexus One Heroes certificate" },
      { src: nexusPres1Full, thumb: nexusPres1Thumb, alt: "Receiving the Nexus One Heroes recognition" },
      { src: nexusPres2Full, thumb: nexusPres2Thumb, alt: "Nexus One Heroes recognition presentation" },
    ],
  },
  {
    id: "upgrad-leadership-excellence",
    year: "2024",
    date: "July 2024",
    title: "Lightspeed Learner – Leadership Excellence Program",
    organization: "upGrad Enterprise & Nexus Quest",
    description:
      "Certificate of Appreciation for rapid mastery in the Leadership Excellence and Development Program.",
    images: [
      { src: upgradCertFull, thumb: upgradCertThumb, alt: "upGrad Enterprise Certificate of Appreciation — Lightspeed Learner" },
      { src: upgradCeremonyFull, thumb: upgradCeremonyThumb, alt: "Receiving the Leadership Excellence and Development Program certificate" },
    ],
  },
  {
    id: "quantic-it-infra-leader",
    year: "2023",
    date: "2023",
    title: "IT Infrastructure Leader of the Year (Retail)",
    organization: "2nd Annual Cyber Security Excellence Awards (Quantic)",
    description:
      "Honored for outstanding leadership in securing and scaling enterprise IT infrastructure in the retail sector.",
    images: [
      { src: quanticTrophyFull, thumb: quanticTrophyThumb, alt: "IT Infrastructure Leader of the Year trophy — Quantic 2023" },
      { src: quanticStageFull, thumb: quanticStageThumb, alt: "Receiving IT Infrastructure Leader of the Year on stage" },
      { src: quanticGroup1Full, thumb: quanticGroup1Thumb, alt: "Award recipients group photo — Quantic 2023" },
      { src: quanticGroup2Full, thumb: quanticGroup2Thumb, alt: "Ceremony group photo — Quantic 2023" },
    ],
  },
];

type LightboxState = { awardId: string; imageIndex: number } | null;

const years = ["All", "2026", "2025", "2024", "2023"];

const AchievementsSection = () => {
  const [yearFilter, setYearFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const touchStartX = useRef<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const visible = inView || shouldReduceMotion;

  const filteredAwards =
    yearFilter === "All" ? awardsData : awardsData.filter((a) => a.year === yearFilter);

  const featuredAwards =
    yearFilter === "All" ? filteredAwards.filter((a) => a.featured) : [];
  const listAwards =
    yearFilter === "All"
      ? showAll
        ? filteredAwards.filter((a) => !a.featured)
        : filteredAwards.filter((a) => !a.featured).slice(0, 3)
      : filteredAwards;
  const hasHiddenMore =
    yearFilter === "All" && !showAll && filteredAwards.filter((a) => !a.featured).length > 3;

  const activeAward = lightbox ? awardsData.find((a) => a.id === lightbox.awardId) : null;
  const activeImages = activeAward?.images || [];

  const goPrev = () => {
    if (!lightbox || activeImages.length <= 1) return;
    setLightbox({
      ...lightbox,
      imageIndex: (lightbox.imageIndex - 1 + activeImages.length) % activeImages.length,
    });
  };

  const goNext = () => {
    if (!lightbox || activeImages.length <= 1) return;
    setLightbox({
      ...lightbox,
      imageIndex: (lightbox.imageIndex + 1) % activeImages.length,
    });
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) goPrev();
      else goNext();
    }
  };

  return (
    <section
      id="achievements"
      className="section-padding bg-background border-b border-border"
    >
      <div ref={ref} className="container-exec">
        {/* Header & Year Filter */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={visible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10"
        >
          <div>
            <p className="text-sm font-medium text-accent mb-2.5">Recognition</p>
            <h2 className="section-heading font-display font-semibold text-foreground mb-2">
              Awards &amp; Recognition
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
              Selected industry honors, global executive invitations, and leadership milestones (2023–2026).
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter awards by year"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-border bg-section-alt self-start md:self-auto"
          >
            {years.map((yr) => {
              const active = yearFilter === yr;
              return (
                <button
                  key={yr}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setYearFilter(yr)}
                  className={`min-h-[36px] px-3 rounded-md text-xs sm:text-sm font-medium transition-colors duration-150 ${
                    active
                      ? "bg-card text-foreground shadow-sm border border-border"
                      : "text-muted-foreground hover:text-foreground border border-transparent"
                  }`}
                >
                  {yr}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Featured 3 Editorial Gallery */}
        {featuredAwards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {featuredAwards.map((award) => (
              <article key={award.id} className="group flex flex-col min-w-0">
                <button
                  type="button"
                  onClick={() => setLightbox({ awardId: award.id, imageIndex: 0 })}
                  aria-label={`View gallery for ${award.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-secondary p-2 flex items-center justify-center mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <img
                    src={award.images[0].thumb}
                    alt={award.images[0].alt}
                    width={520}
                    height={390}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  {award.images.length > 1 && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-background/90 border border-border text-xs font-medium text-foreground">
                      <Images size={12} strokeWidth={1.75} aria-hidden="true" />
                      <span>{award.images.length}</span>
                    </span>
                  )}
                </button>

                <p className="text-xs font-medium text-accent mb-1">{award.date}</p>
                <h3 className="font-display text-base sm:text-lg font-semibold text-foreground leading-snug mb-1">
                  {award.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">{award.organization}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {award.description}
                </p>
              </article>
            ))}
          </div>
        )}

        {/* Compact Recognition Ledger */}
        {listAwards.length > 0 && (
          <div className="divide-y divide-border border-y border-border">
            {listAwards.map((award) => (
              <div
                key={award.id}
                className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => setLightbox({ awardId: award.id, imageIndex: 0 })}
                  aria-label={`Open photos for ${award.title}`}
                  className="w-full sm:w-28 aspect-[4/3] sm:aspect-[4/3] shrink-0 overflow-hidden rounded-lg border border-border bg-secondary p-1 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <img
                    src={award.images[0].thumb}
                    alt={award.images[0].alt}
                    width={160}
                    height={120}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain rounded"
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 mb-0.5">
                    <span className="text-xs font-medium text-accent">{award.year}</span>
                    <span className="text-xs text-muted-foreground">{award.organization}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-foreground leading-snug">
                    {award.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    {award.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightbox({ awardId: award.id, imageIndex: 0 })}
                  className="self-start sm:self-center shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg border border-border bg-card text-xs font-medium text-foreground hover:bg-secondary transition-colors whitespace-nowrap"
                >
                  <Images size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    View {award.images.length > 1 ? `${award.images.length} Photos` : "Photo"}
                  </span>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* View All / Show Fewer Toggle */}
        {yearFilter === "All" && (
          <div className="mt-7 flex justify-start">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:bg-secondary transition-colors"
            >
              {hasHiddenMore
                ? `View All Recognition (${awardsData.length})`
                : "Show Featured Only"}
            </button>
          </div>
        )}
      </div>

      {/* Accessible Lightbox Gallery */}
      <Dialog open={lightbox !== null} onOpenChange={(open) => !open && setLightbox(null)}>
        <DialogContent className="max-w-5xl w-[95vw] max-h-[92dvh] p-0 bg-card border-border overflow-hidden [&>button]:hidden rounded-xl flex flex-col gap-0">
          {activeAward && lightbox !== null && (
            <>
              <div className="px-5 py-3.5 border-b border-border flex items-center justify-between gap-4 shrink-0">
                <div className="min-w-0">
                  <DialogTitle className="text-sm sm:text-base font-display font-semibold text-foreground truncate">
                    {activeAward.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground truncate">
                    {activeAward.organization} · {activeAward.date}
                  </DialogDescription>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {lightbox.imageIndex + 1} / {activeImages.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label="Close gallery"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    <X size={18} strokeWidth={1.75} />
                  </button>
                </div>
              </div>

              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative flex-1 min-h-[280px] bg-secondary/40 flex items-center justify-center p-4 sm:p-6 overflow-hidden"
              >
                <img
                  src={activeImages[lightbox.imageIndex]?.src}
                  alt={activeImages[lightbox.imageIndex]?.alt || ""}
                  className="max-h-[68dvh] w-auto max-w-full object-contain rounded-lg select-none"
                />

                {activeImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous photograph"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-full bg-background/90 border border-border text-foreground hover:bg-background shadow-sm transition-colors"
                    >
                      <ChevronLeft size={20} strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next photograph"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-full bg-background/90 border border-border text-foreground hover:bg-background shadow-sm transition-colors"
                    >
                      <ChevronRight size={20} strokeWidth={1.75} />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-3 border-t border-border text-xs text-muted-foreground flex items-center justify-between gap-4 shrink-0">
                <span className="truncate">{activeImages[lightbox.imageIndex]?.alt}</span>
                {activeImages.length > 1 && (
                  <span className="hidden sm:inline shrink-0">Use arrow keys or swipe</span>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default AchievementsSection;
