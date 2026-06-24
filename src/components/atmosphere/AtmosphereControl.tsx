"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Flower2, Leaf, Snowflake, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { ATMOSPHERES, type Atmosphere } from "@/lib/atmospheres";
import { useAtmosphere } from "@/components/providers/AtmosphereProvider";

const ICONS: Record<Atmosphere, typeof Flower2> = {
  spring: Flower2,
  summer: Sparkles,
  autumn: Leaf,
  winter: Snowflake,
};

export function AtmosphereControl() {
  const { atmosphere, hasChosen, choose } = useAtmosphere();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!hasChosen) return null;

  const Icon = ICONS[atmosphere];

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {open && (
        <button
          type="button"
          aria-label="Close atmosphere menu"
          className="fixed inset-0 cursor-default"
          onClick={() => setOpen(false)}
          tabIndex={-1}
        />
      )}
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Atmosphere options"
            className="absolute bottom-16 right-0 w-56 border border-line/15 bg-canvas/80 p-2 shadow-xl shadow-black/10 backdrop-blur-xl"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-3 pb-2 pt-2 text-[10px] uppercase tracking-[0.3em] text-faint">
              Atmosphere
            </p>
            {ATMOSPHERES.map((a) => (
              <button
                key={a.id}
                type="button"
                role="menuitemradio"
                aria-checked={atmosphere === a.id}
                onClick={() => {
                  choose(a.id);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors hover:bg-surface/80 ${
                  atmosphere === a.id ? "text-ink" : "text-faint"
                }`}
              >
                <span className="font-jp text-base text-ink/40">{a.jp}</span>
                <span className="flex-1">{a.label}</span>
                {atmosphere === a.id && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        aria-label="Change atmosphere"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-line/15 bg-canvas/70 text-ink/80 shadow-lg shadow-black/10 backdrop-blur-xl transition-colors hover:border-accent/50 hover:text-accent"
        whileTap={{ scale: 0.92 }}
      >
        <Icon size={18} strokeWidth={1.5} />
      </motion.button>
    </div>
  );
}
