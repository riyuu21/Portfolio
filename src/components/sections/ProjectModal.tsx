"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Github, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/content";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[11px] uppercase tracking-[0.3em] text-accent">{label}</h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { stop, start } = useSmoothScroll();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef);
  const cs = project.caseStudy;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      start();
      previous?.focus();
    };
  }, [stop, start, onClose]);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${project.title}`}
      className="fixed inset-0 z-[80] bg-canvas"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div data-lenis-prevent className="h-full overflow-y-auto overscroll-contain">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line/10 bg-canvas/80 px-6 py-4 backdrop-blur-xl md:px-10">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Back to projects"
            className="group inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.3em] text-faint transition-colors hover:text-accent"
          >
            <ArrowLeft
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Back
          </button>
          <p className="hidden text-[11px] uppercase tracking-[0.3em] text-faint sm:block">
            Case Study <span className="text-accent">{project.num}</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-10 w-10 items-center justify-center border border-line/15 text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="mx-auto max-w-5xl px-6 pb-28 md:px-10">
          <header className="py-16 md:py-24">
            <motion.p
              className="text-[11px] uppercase tracking-[0.3em] text-faint"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              {project.scope}
            </motion.p>
            <motion.h2
              className="mt-5 font-serif text-4xl leading-tight text-ink md:text-7xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {project.title}
            </motion.h2>
            <motion.p
              className="mt-6 max-w-2xl font-serif text-xl text-faint md:text-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.8 }}
            >
              {project.tagline}
            </motion.p>
          </header>

          <motion.div
            className="space-y-16"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid gap-12 border-t border-line/10 pt-14 md:grid-cols-3">
              {cs.metrics.map((m, i) => (
                <div key={i}>
                  <p className="font-serif text-5xl text-ink">{m.value}</p>
                  <p className="mt-2 text-sm text-faint">{m.label}</p>
                </div>
              ))}
            </div>

            <Block label="Overview">
              <p className="max-w-3xl text-base leading-relaxed text-faint">{cs.overview}</p>
            </Block>

            <div className="grid gap-12 md:grid-cols-2">
              <Block label="Problem">
                <p className="text-base leading-relaxed text-faint">{cs.problem}</p>
              </Block>
              <Block label="Solution">
                <p className="text-base leading-relaxed text-faint">{cs.solution}</p>
              </Block>
            </div>

            <Block label="Architecture">
              <p className="max-w-3xl text-base leading-relaxed text-faint">{cs.architecture}</p>
              {cs.diagram && (
                <div className="relative mt-6 aspect-[2/1] w-full border border-line/10">
                  <Image
                    src={cs.diagram}
                    alt={`${project.title} architecture diagram`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 1024px"
                  />
                </div>
              )}
            </Block>

            <Block label="Tech Stack">
              <ul className="flex flex-wrap gap-2.5">
                {cs.stack.map((s) => (
                  <li key={s} className="border border-line/15 px-4 py-2 text-sm text-faint">
                    {s}
                  </li>
                ))}
              </ul>
            </Block>

            {cs.screenshots && cs.screenshots.length > 0 && (
              <Block label="Screenshots">
                <div className="grid gap-6 md:grid-cols-2">
                  {cs.screenshots.map((src, i) => (
                    <div key={i} className="relative aspect-video w-full border border-line/10">
                      <Image
                        src={src}
                        alt={`${project.title} screenshot ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  ))}
                </div>
              </Block>
            )}

            <div className="grid gap-12 md:grid-cols-2">
              <Block label="Challenges">
                <ul className="space-y-4">
                  {cs.challenges.map((c, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-faint">
                      <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-accent" />
                      {c}
                    </li>
                  ))}
                </ul>
              </Block>
              <Block label="Lessons Learned">
                <ul className="space-y-4">
                  {cs.lessons.map((l, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-faint">
                      <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-accent" />
                      {l}
                    </li>
                  ))}
                </ul>
              </Block>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-line/10 pt-12">
              <a
                href={cs.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-sm text-canvas transition-colors duration-300 hover:bg-accent"
              >
                <Github size={16} />
                GitHub
              </a>
              {cs.live && (
                <a
                  href={cs.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-line/25 px-7 py-3.5 text-sm text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  Live
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
