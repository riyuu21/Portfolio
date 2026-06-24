"use client";

import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { CONTACT, SOCIALS } from "@/lib/content";
import { Reveal } from "@/components/layout/Section";

const SOCIAL_ICONS = { github: Github, linkedin: Linkedin, resume: FileText };

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-28 text-center md:px-10 md:pt-40">
        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-20 -translate-x-1/2 select-none font-jp text-[9rem] leading-none text-ink/[0.04] md:text-[14rem]"
        >
          連絡
        </span>
        <Reveal>
          <p className="flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.35em] text-faint">
            <span className="text-accent">05</span>
            <span className="h-px w-10 bg-line/20" />
            Contact
          </p>
          <h2
            id="contact-title"
            className="mx-auto mt-8 max-w-3xl font-serif text-3xl leading-snug text-ink md:text-5xl"
          >
            {CONTACT.statement}
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <a
            href={`mailto:${CONTACT.email}`}
            className="group mt-12 inline-flex items-center gap-3 border-b border-line/20 pb-2 font-serif text-xl text-ink transition-colors hover:border-accent hover:text-accent md:text-3xl"
          >
            <Mail size={20} strokeWidth={1.5} className="text-faint transition-colors group-hover:text-accent" />
            {CONTACT.email}
          </a>
        </Reveal>
        <Reveal delay={0.25}>
          <ul className="mt-12 flex items-center justify-center gap-3">
            {SOCIALS.map((s) => {
              const Icon = SOCIAL_ICONS[s.id];
              return (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-line/15 px-5 py-3 text-xs uppercase tracking-[0.2em] text-faint transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon size={14} strokeWidth={1.5} />
                    {s.label}
                    <ArrowUpRight size={12} />
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>

      <footer className="border-t border-line/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-faint md:flex-row md:px-10">
          <p>
            Riyansh Sharma — The Engineer&apos;s Journey
          </p>
          <p aria-hidden className="font-jp text-base text-ink/20">
            間
          </p>
          <p>© 2026 · Built with Next.js</p>
        </div>
      </footer>
    </section>
  );
}
