"use client";

import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between px-6 md:px-12 lg:px-20 pt-12 pb-10 grid-bg overflow-hidden">
      {/* Noise overlay */}
      <div className="absolute inset-0 noise-bg pointer-events-none" />

      {/* Accent glow */}
      <div className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] rounded-full bg-[var(--accent)] opacity-[0.04] blur-[120px] pointer-events-none" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between opacity-0 animate-fade-up delay-1">
        <span className="font-mono text-xs text-[var(--muted)] tracking-[0.2em] uppercase">
          SE/Portfolio
        </span>
        <div className="flex items-center gap-6">
          <a
            href="mailto:samuel@nebustudio.com"
            className="font-mono text-xs text-[var(--muted)] hover:text-[var(--accent)] transition-colors duration-200 tracking-widest uppercase"
          >
            Contact
          </a>
          <a
            href="#projects"
            className="font-mono text-xs text-[var(--muted)] hover:text-[var(--accent)] transition-colors duration-200 tracking-widest uppercase"
          >
            Work
          </a>
          <a
            href="https://nebustudio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-[var(--muted)] font-mono text-xs px-4 py-2 transition-all duration-200 tracking-widest uppercase"
          >
            Nebu Studio ↗
          </a>
        </div>
      </nav>

      {/* Main content */}
      <div className="relative z-10 flex flex-col justify-center flex-1 py-16">
        {/* Status pill */}
        <div className="opacity-0 animate-fade-up delay-2 mb-8 inline-flex items-center gap-2 w-fit">
          <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
          <span className="font-mono text-xs text-[var(--accent)] tracking-[0.15em] uppercase">
            Open to IT / Tech Internship roles
          </span>
        </div>

        {/* Name */}
        <h1 className="opacity-0 animate-fade-up delay-2 font-mono font-bold text-[clamp(3rem,9vw,8rem)] leading-[0.92] tracking-tight text-[var(--text)] mb-0">
          Samuel
          <br />
          <span className="text-[var(--accent)]">Estrada</span>
          <span className="cursor-blink text-[var(--accent)]">_</span>
        </h1>

        {/* Title */}
        <div className="opacity-0 animate-fade-up delay-3 mt-6 flex flex-wrap items-center gap-3">
          <span className="font-sans text-sm font-light text-[var(--muted)] tracking-widest uppercase border border-[var(--border)] px-3 py-1">
            Web Developer
          </span>
          <span className="text-[var(--border)]">×</span>
          <span className="font-sans text-sm font-light text-[var(--muted)] tracking-widest uppercase border border-[var(--border)] px-3 py-1">
            IT Support
          </span>
          <span className="text-[var(--border)]">×</span>
          <span className="font-sans text-sm font-light text-[var(--muted)] tracking-widest uppercase border border-[var(--border)] px-3 py-1">
            AI Integration
          </span>
        </div>

        {/* Statement */}
        <p className="opacity-0 animate-fade-up delay-4 mt-10 max-w-xl font-sans font-light text-base leading-relaxed text-[#888882]">
          I ship production software and solve operational problems.
          Founded{" "}
          <span className="text-[var(--text)] font-medium">Nebu Studio</span>{" "}
          — 5 live sites, $5K revenue, 2 months. Built{" "}
          <span className="text-[var(--text)] font-medium">AskTETR</span>
          , an AI tutor adopted by{" "}
          <span className="text-[var(--accent)] font-semibold">91 of 160</span>{" "}
          students. Currently studying Management & Technology at{" "}
          <span className="text-[var(--text)] font-medium">TETR College</span>.
        </p>

        {/* CTA row */}
        <div className="opacity-0 animate-fade-up delay-5 mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 bg-[var(--accent)] text-[#0A0A0A] font-mono font-bold text-sm px-6 py-3 hover:bg-white transition-colors duration-200 tracking-widest uppercase"
          >
            View Work
            <ArrowDownRight size={16} className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href="mailto:samuel@nebustudio.com"
            className="inline-flex items-center gap-2 border border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[#333] font-mono text-sm px-6 py-3 transition-all duration-200 tracking-widest uppercase"
          >
            <Mail size={14} />
            Email Me
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 opacity-0 animate-fade-up delay-5 flex items-end justify-between">
        <div className="flex items-center gap-5">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            <Linkedin size={16} />
          </a>
        </div>
        <div className="font-mono text-xs text-[var(--muted)] tracking-widest">
          Python · TypeScript · HTML · CSS · JS
        </div>
      </div>

      {/* Scrolling tech ticker */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-[var(--border)] overflow-hidden py-2 bg-[var(--bg)]">
        <div className="marquee-track flex gap-12 whitespace-nowrap w-max">
          {[
            "Next.js", "TypeScript", "Python", "AI Integration",
            "Web Development", "Backend Infrastructure", "IT Support",
            "Tailwind CSS", "REST APIs", "Vercel", "Cross-cultural Ops",
            "Next.js", "TypeScript", "Python", "AI Integration",
            "Web Development", "Backend Infrastructure", "IT Support",
            "Tailwind CSS", "REST APIs", "Vercel", "Cross-cultural Ops",
          ].map((tech, i) => (
            <span key={i} className="font-mono text-[10px] text-[var(--muted)] tracking-[0.2em] uppercase">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
