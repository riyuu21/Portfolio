"use client";

import { AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { PROJECTS } from "@/lib/content";
import { Reveal, Section } from "@/components/layout/Section";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Treat an open case study like a page so the browser Back button / phone
  // swipe-back closes it instead of leaving the site: push a history entry while
  // it's open, and close on popstate.
  useEffect(() => {
    if (openIndex === null) return;
    window.history.pushState({ caseStudy: true }, "");
    const onPop = () => setOpenIndex(null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [openIndex]);

  const close = useCallback(() => {
    // If our pushed entry is still on top, pop it (fires popstate → closes);
    // otherwise Back was already pressed, so just clear state.
    if (window.history.state?.caseStudy) window.history.back();
    else setOpenIndex(null);
  }, []);

  return (
    <Section
      id="projects"
      num="03"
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
          <ProjectModal project={PROJECTS[openIndex]} onClose={close} />
        )}
      </AnimatePresence>
    </Section>
  );
}
