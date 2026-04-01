"use client";

import ProjectCard from "./ProjectCard";

const PROJECTS = [
  {
    title: "RawPaw",
    description:
      "E-commerce platform with integrated CRM and AI-powered portion calculator for raw dog food (BARF diet). Subscription-based model with AI nutrition engine.",
    url: "https://rawpaw.store/",
    image: "/projects/rawpaw.png",
    tags: ["TypeScript", "E-Commerce", "AI Integration", "CRM", "CSS"],
    metrics: "Nebu Studio client · AI nutrition calculator live",
  },
  {
    title: "Grupo Centenario",
    description:
      "Dual-brand platform for a pawn shop and jewelry store. Includes an AI-powered collateral simulator that estimates loan values against gold and jewelry assets.",
    url: "https://grupo-centenario.mx/",
    image: "/projects/centenario.png",
    tags: ["TypeScript", "E-Commerce", "AI Simulator", "Multi-brand", "JS"],
    metrics: "Nebu Studio client · AI valuation tool",
  },
  {
    title: "Estudio Agastache",
    description:
      "Portfolio and landing page for a sustainable garden design studio in Puebla, MX. Editorial layout with full-screen photography and project case studies.",
    url: "https://estudioagastache.com/",
    image: "/projects/agastache.png",
    tags: ["TypeScript", "Portfolio", "Landing Page", "CSS Animations"],
    metrics: "Nebu Studio client · Puebla, México",
  },
  {
    title: "Papachoa",
    description:
      "Children's pajama e-commerce integrated with Shopify. Playful brand identity translated into a fully functional storefront with catalog management.",
    url: "https://papachoa.mx/",
    image: "/projects/papachoa.png",
    tags: ["Shopify", "E-Commerce", "TypeScript", "HTML", "CSS"],
    metrics: "Nebu Studio client · Shopify integration",
  },
  {
    title: "Nebu Studio",
    description:
      "Official agency site for Nebu Studio. Conversion-focused copy, service breakdown, and portfolio showcase. Built to rank on Google and drive strategy call bookings.",
    url: "https://nebustudio.com/",
    image: "/projects/nebustudio.png",
    tags: ["Next.js", "TypeScript", "SEO", "Tailwind CSS", "Vercel"],
    metrics: "5 clients · $5,000 USD revenue in 2 months",
  },
  {
    title: "AskTETR",
    description:
      "AI-powered virtual tutor that transforms lecture recordings into a searchable, conversational study tool. Built with Python for the TETR student community.",
    url: "https://asktetr.com/",
    image: "/projects/asktetr.png",
    tags: ["Python", "AI/LLM", "RAG", "Backend", "Education"],
    metrics: "91/160 users · 56% adoption · 2,252 messages today",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 md:px-12 lg:px-20 py-20 border-t border-[var(--border)]">
      <div className="mb-12 flex items-center gap-4">
        <span className="font-mono text-xs text-[var(--muted)] tracking-[0.25em] uppercase">
          03 / Projects
        </span>
        <div className="flex-1 h-px bg-[var(--border)]" />
        <span className="font-mono text-xs text-[var(--muted)] tracking-widest">
          {PROJECTS.length} shipped
        </span>
      </div>

      <div className="mb-10">
        <h2 className="font-mono font-bold text-[clamp(1.8rem,4vw,3rem)] text-[var(--text)] leading-tight">
          Production Work
        </h2>
        <p className="mt-2 font-sans text-sm text-[var(--muted)] font-light max-w-lg">
          Every project below was sold, designed, developed, and deployed by me — from first contact to live URL.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-[var(--border)]">
        {PROJECTS.map((project, i) => (
          <div key={project.title} className="bg-[var(--bg)]">
            <ProjectCard {...project} index={i} />
          </div>
        ))}
      </div>

      {/* Bottom note */}
      <div className="mt-8 flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
        <span className="font-mono text-xs text-[var(--muted)]">
          All projects built under{" "}
          <a
            href="https://nebustudio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:underline"
          >
            Nebu Studio
          </a>{" "}
          (Feb 2026 – Present) except AskTETR (Aug 2025 – Present, TETR College).
        </span>
      </div>
    </section>
  );
}
