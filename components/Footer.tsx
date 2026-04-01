"use client";

import { Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-6 md:px-12 lg:px-20 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left */}
        <div>
          <div className="font-mono text-xs text-[var(--muted)] tracking-[0.25em] uppercase mb-6">
            04 / Contact
          </div>
          <h2 className="font-mono font-bold text-[clamp(2rem,4vw,3.5rem)] text-[var(--text)] leading-tight mb-6">
            Let&apos;s work
            <br />
            <span className="text-[var(--accent)]">together.</span>
          </h2>
          <a
            href="mailto:samuel@nebustudio.com"
            className="group inline-flex items-center gap-3 bg-[var(--accent)] text-[#0A0A0A] font-mono font-bold text-sm px-7 py-4 hover:bg-white transition-colors duration-200 tracking-widest uppercase"
          >
            <Mail size={16} />
            samuel@nebustudio.com
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Right */}
        <div className="flex flex-col justify-between">
          <div className="space-y-4">
            <div className="font-mono text-xs text-[var(--muted)] tracking-[0.25em] uppercase mb-4">
              Quick Links
            </div>
            {[
              { label: "Nebu Studio", url: "https://nebustudio.com" },
              { label: "AskTETR", url: "https://asktetr.com" },
              { label: "TETR College", url: "https://tetr.edu" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b border-[var(--border)] pb-3 group hover:border-[var(--accent)] transition-colors duration-200"
              >
                <span className="font-sans text-sm text-[var(--muted)] group-hover:text-[var(--text)] transition-colors">
                  {link.label}
                </span>
                <ArrowUpRight size={12} className="text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors" />
              </a>
            ))}
          </div>

          <div className="mt-12 pt-6 border-t border-[var(--border)] flex items-center justify-between">
            <span className="font-mono text-[11px] text-[var(--muted)]">
              © 2026 Samuel Estrada
            </span>
            <span className="font-mono text-[11px] text-[var(--muted)]">
              Built with Next.js + Tailwind
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
