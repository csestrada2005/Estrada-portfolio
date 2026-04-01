"use client";

import { useEffect, useRef, useState } from "react";

interface StatProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel?: string;
}

function AnimatedStat({ value, suffix = "", prefix = "", label, sublabel }: StatProps) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 1400;
          const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(step);
            else setDisplay(value);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="group border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-300 p-8 flex flex-col gap-2 relative overflow-hidden">
      {/* Hover glow */}
      <div className="absolute inset-0 bg-[var(--accent-dim)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative z-10">
        <div className="font-mono font-bold text-[clamp(2.5rem,5vw,4rem)] leading-none text-[var(--accent)]">
          {prefix}{display.toLocaleString()}{suffix}
        </div>
        <div className="mt-3 font-sans text-sm font-medium text-[var(--text)] tracking-wide">
          {label}
        </div>
        {sublabel && (
          <div className="mt-1 font-mono text-xs text-[var(--muted)]">
            {sublabel}
          </div>
        )}
      </div>
      <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-[var(--accent)] transition-all duration-500" />
    </div>
  );
}

export default function Metrics() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-20 border-t border-[var(--border)]">
      <div className="mb-10 flex items-center gap-4">
        <span className="font-mono text-xs text-[var(--muted)] tracking-[0.25em] uppercase">
          02 / Impact
        </span>
        <div className="flex-1 h-px bg-[var(--border)]" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--border)]">
        <div className="bg-[var(--bg)]">
          <AnimatedStat
            value={5000}
            prefix="$"
            suffix=""
            label="Revenue Generated"
            sublabel="Nebu Studio · first 2 months"
          />
        </div>
        <div className="bg-[var(--bg)]">
          <AnimatedStat
            value={5}
            label="Production Sites Shipped"
            sublabel="Sold, built & delivered end-to-end"
          />
        </div>
        <div className="bg-[var(--bg)]">
          <AnimatedStat
            value={91}
            suffix="/160"
            label="AskTETR Users"
            sublabel="56% adoption in target cohort"
          />
        </div>
        <div className="bg-[var(--bg)]">
          <AnimatedStat
            value={2252}
            label="AI Messages Today"
            sublabel="AskTETR · live usage"
          />
        </div>
      </div>

      {/* Context bar */}
      <div className="mt-6 p-4 border border-[var(--border)] bg-[var(--surface)] flex flex-wrap gap-6 items-center">
        <span className="font-mono text-[10px] text-[var(--muted)] tracking-[0.2em] uppercase">Across all projects:</span>
        {[
          { label: "Stack", value: "TypeScript · Python · HTML · CSS · JS" },
          { label: "Infra", value: "Vercel · Backend APIs" },
          { label: "Timeline", value: "Feb 2026 – Present" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-[var(--accent)] tracking-widest uppercase">{item.label}:</span>
            <span className="font-sans text-xs text-[var(--muted)]">{item.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
