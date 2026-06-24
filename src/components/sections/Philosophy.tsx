"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { PHILOSOPHY } from "@/lib/content";
import { Reveal, Section } from "@/components/layout/Section";

export function Philosophy() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Section
      id="philosophy"
      num="02"
      jp="哲学"
      kicker="Philosophy"
      title="Engineering Philosophy"
      intro="Three principles behind every system. Open each one for the longer story."
    >
      <div className="space-y-4">
        {PHILOSOPHY.map((card, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={card.num} delay={i * 0.08}>
              <motion.article
                className="border border-line/10 bg-surface/40 backdrop-blur-sm transition-colors duration-500 hover:border-line/25"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`philosophy-panel-${card.num}`}
                  className="flex w-full items-center gap-6 px-6 py-8 text-left md:gap-10 md:px-10"
                >
                  <span className="text-[11px] tracking-[0.3em] text-accent">{card.num}</span>
                  <span aria-hidden className="hidden font-jp text-3xl text-ink/20 md:block">
                    {card.kanji}
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-2xl text-ink md:text-4xl">
                      {card.title}
                    </span>
                    <span className="mt-2 block text-sm text-faint">{card.line}</span>
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-faint"
                  >
                    <Plus size={20} strokeWidth={1.5} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`philosophy-panel-${card.num}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-10 border-t border-line/10 px-6 py-8 md:grid-cols-2 md:px-10">
                        <div className="space-y-4">
                          {card.body.map((p, j) => (
                            <p key={j} className="text-sm leading-relaxed text-faint">
                              {p}
                            </p>
                          ))}
                        </div>
                        <ul className="space-y-3 md:justify-self-end">
                          {card.principles.map((p) => (
                            <li key={p} className="flex items-center gap-3 text-sm text-ink/80">
                              <span className="h-1 w-1 rotate-45 bg-accent" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
