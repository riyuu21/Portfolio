"use client";

import { ABOUT } from "@/lib/content";
import { Reveal, Section } from "@/components/layout/Section";

export function About() {
  return (
    <Section id="about" num="01" jp="物語" kicker="About" title="The person behind the systems">
      <div className="grid gap-16 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-7">
          <p className="font-serif text-2xl leading-relaxed text-ink/90 md:text-3xl">
            {ABOUT.statement}
          </p>
          <div className="mt-10 space-y-6">
            {ABOUT.bio.map((p, i) => (
              <p key={i} className="max-w-xl text-base leading-relaxed text-faint">
                {p}
              </p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
          <dl className="divide-y divide-line/10 border-y border-line/10">
            {ABOUT.fields.map((f) => (
              <div key={f.label} className="grid grid-cols-3 gap-4 py-5">
                <dt className="text-[11px] uppercase tracking-[0.25em] text-faint">{f.label}</dt>
                <dd className="col-span-2 text-sm text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
