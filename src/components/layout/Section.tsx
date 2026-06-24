"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 28 }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  num,
  jp,
  kicker,
  title,
  intro,
  children,
}: {
  id: string;
  num: string;
  jp: string;
  kicker: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
        <span
          aria-hidden
          className="pointer-events-none absolute right-4 top-16 select-none font-jp text-[8rem] leading-none text-ink/[0.04] md:right-12 md:text-[13rem]"
        >
          {jp}
        </span>
        <Reveal>
          <p className="flex items-center gap-4 text-[11px] uppercase tracking-[0.35em] text-faint">
            <span className="text-accent">{num}</span>
            <span className="h-px w-10 bg-line/20" />
            {kicker}
          </p>
          <h2 id={`${id}-title`} className="mt-6 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-6xl">
            {title}
          </h2>
          {intro && (
            <p className="mt-6 max-w-xl text-base leading-relaxed text-faint">{intro}</p>
          )}
        </Reveal>
        <div className="mt-16 md:mt-24">{children}</div>
      </div>
    </section>
  );
}
