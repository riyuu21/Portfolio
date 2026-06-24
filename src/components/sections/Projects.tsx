"use client";

import { AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { PROJECTS } from "@/lib/content";
import { Reveal, Section } from "@/components/layout/Section";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section
      id="projects"
      num="04"
      jp="作品"
      kicker="Projects"
      title="Selected Works"
      intro="Each project opens as a full case study — problem, architecture, metrics, and what it taught me."
    >
      <ol className="border-t border-line/10">
        {PROJECTS.map((project, i) => (
          <li key={project.num} className="border-b border-line/10">
            <Reveal delay={i * 0.06}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group grid w-full grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-3 py-10 text-left md:grid-cols-[auto_1fr_auto] md:gap-x-12 md:py-14"
              >
                <span className="text-[11px] tracking-[0.3em] text-accent">{project.num}</span>
                <span>
                  <span className="block font-serif text-3xl leading-tight text-ink transition-transform duration-500 ease-calm group-hover:translate-x-3 md:text-6xl">
                    {project.title}
                  </span>
                  <span className="mt-3 block text-[11px] uppercase tracking-[0.25em] text-faint">
                    {project.scope}
                  </span>
                </span>
                <span className="col-start-2 inline-flex items-center gap-2 text-sm text-faint transition-colors duration-300 group-hover:text-accent md:col-start-3 md:self-center">
                  Open Case Study
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ol>

      <AnimatePresence>
        {openIndex !== null && (
          <ProjectModal project={PROJECTS[openIndex]} onClose={() => setOpenIndex(null)} />
        )}
      </AnimatePresence>
    </Section>
  );
}
