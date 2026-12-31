import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface KpiItem {
  target: number;
  suffix: string;
  label: string;
}

const kpis: KpiItem[] = [
  { target: 22, suffix: "+", label: "Years of Experience" },
  { target: 20, suffix: "+", label: "Properties Scaled" },
  { target: 98, suffix: "%", label: "Cloud Compute" },
  { target: 100, suffix: "%", label: "SSO Deployment" },
];

const CountUp = ({ target, suffix, active }: { target: number; suffix: string; active: boolean }) => {
  const shouldReduceMotion = useReducedMotion();
  const [value, setValue] = useState(shouldReduceMotion ? target : 0);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setValue(target);
      return;
    }
    if (!active || animatedRef.current) return;
    animatedRef.current = true;

    const duration = 900;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    const rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, shouldReduceMotion]);

  return (
    <span className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
};

const ExecutiveKPIs = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -32px 0px" });

  return (
    <section
      aria-label="Key career metrics"
      className="bg-section-alt border-y border-border px-4 sm:px-6 lg:px-8"
    >
      <div ref={ref} className="container-exec">
        <dl className="grid grid-cols-2 lg:grid-cols-4 divide-border">
          {kpis.map((item, idx) => (
            <div
              key={item.label}
              className={[
                "py-7 sm:py-9 lg:py-10 flex flex-col justify-center",
                idx % 2 === 1 ? "pl-5 sm:pl-8 border-l" : "pr-5 sm:pr-8",
                idx >= 2 ? "border-t lg:border-t-0" : "",
                idx === 2 ? "lg:border-l lg:pl-8" : "",
                idx === 0 ? "lg:pl-0" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <dt className="order-2 text-xs sm:text-sm text-muted-foreground mt-1.5 font-normal">
                {item.label}
              </dt>
              <dd className="order-1 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-foreground leading-none">
                <CountUp target={item.target} suffix={item.suffix} active={inView} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default ExecutiveKPIs;
