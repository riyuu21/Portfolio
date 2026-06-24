"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, FileText, Github, Linkedin } from "lucide-react";
import { useRef } from "react";
import { SOCIALS } from "@/lib/content";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Particles } from "@/components/atmosphere/Particles";
import { HeroBack, HeroFront, HumanFigure } from "./HeroScene";

const SOCIAL_ICONS = { github: Github, linkedin: Linkedin, resume: FileText };

export function Hero() {
  const { scrollTo } = useSmoothScroll();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yBack = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const yName = useTransform(scrollYProgress, [0, 1], ["0%", "42%"]);
  const yFront = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);
  const fade = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="relative h-[100svh] min-h-[640px] overflow-hidden"
    >
      {/* Background plane — atmosphere scene */}
      <motion.div className="absolute inset-0 z-0" style={reduced ? undefined : { y: yBack }}>
        <HeroBack />
      </motion.div>

      {/* Mid plane — display typography, partially behind the environment */}
      <motion.div
        className="absolute inset-x-0 top-[12svh] z-10 flex justify-center"
        style={reduced ? undefined : { y: yName, opacity: fade }}
      >
        <span
          aria-hidden
          className="text-stroke select-none whitespace-nowrap font-serif text-[clamp(3rem,11vw,11rem)] font-semibold leading-none tracking-tight"
        >
          Riyansh Sharma
        </span>
      </motion.div>

      {/* Foreground plane — near environment */}
      <motion.div className="absolute inset-0 z-20" style={reduced ? undefined : { y: yFront }}>
        <HeroFront />
      </motion.div>

      {/* Seasonal particles — inside the scene, behind the name and foreground */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[5]">
        <Particles />
      </div>

      {/* Blend into the page below */}
      <div
        className="absolute inset-x-0 bottom-0 z-[25] h-44"
        style={{ background: "linear-gradient(to bottom, transparent, rgb(var(--bg)))" }}
      />

      {/* Human figure */}
      <div className="absolute bottom-[26svh] left-1/2 z-30 -translate-x-1/2 md:left-[63%]">
        <HumanFigure className="h-16 w-auto text-ink/60 md:h-20" />
      </div>

      {/* Content */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-40"
        style={reduced ? undefined : { opacity: fade }}
      >
        <div className="mx-auto max-w-7xl px-6 pb-[8svh] md:px-10">
          <p className="text-[11px] uppercase tracking-[0.4em] text-faint">
            The Engineer&apos;s Journey
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-ink md:text-5xl">
            Building production AI systems.
          </h1>
          <p className="mt-5 text-xs uppercase tracking-[0.35em] text-faint">
            RAG&ensp;•&ensp;LLMs&ensp;•&ensp;GenAI&ensp;•&ensp;Deep Learning
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("#projects")}
              className="group inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-sm text-canvas transition-colors duration-300 hover:bg-accent"
            >
              View Projects
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="border border-line/25 px-7 py-3.5 text-sm text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              Contact
            </button>
          </div>

          <ul className="mt-10 flex items-center gap-6">
            {SOCIALS.map((s) => {
              const Icon = SOCIAL_ICONS[s.id];
              return (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-faint transition-colors hover:text-ink"
                  >
                    <Icon size={14} strokeWidth={1.5} />
                    {s.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <div aria-hidden className="absolute bottom-7 left-1/2 z-40 hidden -translate-x-1/2 md:block">
        <span className="relative block h-11 w-px overflow-hidden bg-ink/15">
          <span className="absolute left-0 top-0 h-2.5 w-px animate-[cue_2.2s_ease-in-out_infinite] bg-ink/70" />
        </span>
      </div>
    </section>
  );
}
