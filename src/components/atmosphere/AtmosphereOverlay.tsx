"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ATMOSPHERES } from "@/lib/atmospheres";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { useAtmosphere } from "@/components/providers/AtmosphereProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function AtmosphereOverlay() {
  const { atmosphere, hasChosen, choose, preview } = useAtmosphere();
  const { stop, start } = useSmoothScroll();
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, hasChosen === false);

  useEffect(() => {
    if (hasChosen !== false) return;
    stop();
    dialogRef.current?.focus();
    return () => start();
  }, [hasChosen, stop, start]);

  return (
    <AnimatePresence>
      {hasChosen === false && (
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Choose your atmosphere"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-canvas/85 px-6 outline-none backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-full max-w-5xl">
            <motion.p
              className="text-center text-xs uppercase tracking-[0.4em] text-faint"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Before you enter
            </motion.p>
            <motion.h2
              className="mt-4 text-center font-serif text-4xl text-ink md:text-6xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
            >
              Choose Your Atmosphere
            </motion.h2>
            <motion.p
              className="mx-auto mt-4 max-w-md text-center text-sm leading-relaxed text-faint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Four ways to experience the same story. The content never changes —
              only the light around it. You can switch at any time.
            </motion.p>

            <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ATMOSPHERES.map((a, i) => (
                <motion.button
                  key={a.id}
                  type="button"
                  onClick={() => choose(a.id)}
                  onMouseEnter={() => preview(a.id)}
                  onMouseLeave={() => preview(null)}
                  onFocus={() => preview(a.id)}
                  onBlur={() => preview(null)}
                  aria-pressed={a.id === atmosphere}
                  className={`group border p-6 text-left transition-colors duration-500 hover:border-accent/60 hover:bg-surface/60 ${
                    a.id === atmosphere
                      ? "border-accent/50 bg-surface/50"
                      : "border-line/15 bg-canvas/40"
                  }`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="block font-jp text-4xl text-ink/30 transition-colors duration-500 group-hover:text-accent">
                    {a.jp}
                  </span>
                  <span className="mt-5 block font-serif text-2xl text-ink">{a.label}</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.25em] text-faint">
                    {a.place}
                  </span>
                  <span className="mt-4 block text-sm leading-relaxed text-faint">{a.desc}</span>
                </motion.button>
              ))}
            </div>

            <motion.p
              className="mt-10 text-center text-xs text-faint/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
            >
              Your last choice is highlighted · switch any time from the corner control
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
