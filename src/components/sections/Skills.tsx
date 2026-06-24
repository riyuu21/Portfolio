"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { SKILLS } from "@/lib/content";
import { Reveal, Section } from "@/components/layout/Section";

export function Skills() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <Section
      id="skills"
      num="02"
      jp="工房"
      kicker="Skills"
      title="Workshop"
      intro="Not a grid of logos — a wall of tools, organized the way they are actually used. Open a shelf."
    >
      <div className="border-t border-line/10">
        {SKILLS.map((cat, i) => {
          const isOpen = open === cat.id;
          return (
            <Reveal key={cat.id} delay={i * 0.05}>
              <div className="border-b border-line/10">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : cat.id)}
                  aria-expanded={isOpen}
                  aria-controls={`skills-panel-${cat.id}`}
                  className="group flex w-full items-baseline gap-6 py-7 text-left md:gap-10"
                >
                  <span className="text-[11px] tracking-[0.3em] text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-serif text-2xl text-ink transition-transform duration-500 ease-calm group-hover:translate-x-2 md:text-4xl">
                    {cat.label}
                  </span>
                  <span className="hidden text-sm text-faint md:block">{cat.blurb}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="self-center text-faint"
                  >
                    <Plus size={18} strokeWidth={1.5} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`skills-panel-${cat.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="flex flex-wrap gap-2.5 pb-8 pl-10 md:pl-20">
                        {cat.items.map((item, j) => (
                          <motion.li
                            key={item}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 * j, duration: 0.4 }}
                            className="border border-line/15 px-4 py-2 text-sm text-faint transition-colors hover:border-accent/50 hover:text-ink"
                          >
                            {item}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
