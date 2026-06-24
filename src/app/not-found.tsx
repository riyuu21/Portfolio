import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <p
        aria-hidden
        className="text-stroke pointer-events-none select-none font-serif text-[clamp(6rem,26vw,18rem)] font-semibold leading-none tracking-tight"
      >
        404
      </p>
      <p className="mt-6 text-[11px] uppercase tracking-[0.35em] text-faint">Lost in the void</p>
      <h1 className="mt-4 font-serif text-3xl leading-tight text-ink md:text-5xl">
        This path leads nowhere.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-faint">
        The page you were looking for has drifted off — like petals on the wind. Let&apos;s get you
        back to the journey.
      </p>
      <Link
        href="/"
        className="group mt-10 inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-sm text-canvas transition-colors duration-300 hover:bg-accent"
      >
        Return home
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>
    </main>
  );
}
