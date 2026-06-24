"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

// Route-level error boundary — replaces a white crash screen with an on-brand
// fallback if anything in the page subtree throws at runtime.
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <p
        aria-hidden
        className="text-stroke pointer-events-none select-none font-serif text-[clamp(4rem,18vw,12rem)] font-semibold leading-none tracking-tight"
      >
        Oh
      </p>
      <p className="mt-6 text-[11px] uppercase tracking-[0.35em] text-faint">Something broke</p>
      <h1 className="mt-4 font-serif text-3xl leading-tight text-ink md:text-5xl">
        A quiet malfunction.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-faint">
        An unexpected error interrupted the page. You can try again, or head back and pick up the
        journey from the start.
      </p>
      <button
        type="button"
        onClick={reset}
        className="group mt-10 inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-sm text-canvas transition-colors duration-300 hover:bg-accent"
      >
        <RotateCcw size={16} className="transition-transform duration-500 group-hover:-rotate-180" />
        Try again
      </button>
    </main>
  );
}
