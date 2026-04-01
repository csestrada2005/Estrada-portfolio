"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  url: string;
  image: string;
  tags: string[];
  metrics?: string;
  index: number;
}

export default function ProjectCard({
  title,
  description,
  url,
  image,
  tags,
  metrics,
  index,
}: ProjectCardProps) {
  return (
    <article className="group flex flex-col border border-[var(--border)] hover:border-[#2a2a2a] transition-all duration-300 bg-[var(--surface)] overflow-hidden">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#0F0F0F] border-b border-[var(--border)] shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
          <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 mx-3 bg-[var(--border)] rounded-sm px-3 py-1">
          <span className="font-mono text-[10px] text-[var(--muted)] truncate block">
            {url.replace("https://", "")}
          </span>
        </div>
        <div className="font-mono text-[10px] text-[var(--muted)] opacity-50">
          {String(index + 1).padStart(2, "0")}
        </div>
      </div>

      {/* Image area with hover overlay */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block overflow-hidden aspect-[16/9] bg-[#0D0D0D]"
        aria-label={`Visit ${title}`}
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 flex items-center gap-2 bg-[var(--accent)] text-[#0A0A0A] font-mono font-bold text-xs px-5 py-2.5 tracking-widest uppercase">
            <ExternalLink size={13} />
            Visit Live Site
          </div>
        </div>
      </a>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-4">
        <div>
          <h3 className="font-mono font-bold text-lg text-[var(--text)] leading-tight mb-1">
            {title}
          </h3>
          <p className="font-sans text-sm text-[var(--muted)] leading-relaxed font-light">
            {description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] text-[var(--muted)] border border-[var(--border)] px-2 py-0.5 tracking-wider uppercase hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-150"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Metrics */}
        {metrics && (
          <div className="mt-auto pt-4 border-t border-[var(--border)] flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-[var(--accent)]" />
            <span className="font-mono text-[11px] text-[var(--accent)] tracking-wide">
              {metrics}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
