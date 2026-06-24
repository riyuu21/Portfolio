"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { JOURNEY } from "@/lib/content";
import { Reveal, Section } from "@/components/layout/Section";

export function Journey() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Section
      id="journey"
      num="05"
      jp="旅"
      kicker="Journey"
      title="The road so far"
      intro="An itinerary rather than a résumé — the stations that shaped the work. Open a milestone."
    >
      <ol className="relative ml-2 border-l border-line/15 md:ml-6">
        {JOURNEY.map((m, i) => {
          const isOpen = open === i;
          return (
            <li key={i} className="relative pb-14 pl-8 last:pb-0 md:pl-14">
              <span
                aria-hidden
                className={`absolute -left-[5px] top-2.5 h-[9px] w-[9px] rotate-45 border transition-colors duration-500 ${
                  isOpen ? "border-accent bg-accent" : "border-line/40 bg-canvas"
                }`}
              />
              <Reveal delay={i * 0.12}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`journey-panel-${i}`}
                  className="group flex w-full items-baseline gap-5 text-left md:gap-8"
                >
                  <span className="w-12 shrink-0 text-[11px] tracking-[0.25em] text-accent">
                    {m.year}
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-2xl text-ink transition-transform duration-500 ease-calm group-hover:translate-x-2 md:text-3xl">
                      {m.title}
                    </span>
                    <span className="mt-1.5 block text-sm text-faint">{m.line}</span>
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="self-center text-faint"
                  >
                    <Plus size={16} strokeWidth={1.5} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`journey-panel-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 pl-[68px] pt-5 md:pl-20">
                        {m.details.map((d, j) => (
                          <p key={j} className="max-w-xl text-sm leading-relaxed text-faint">
                            {d}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
