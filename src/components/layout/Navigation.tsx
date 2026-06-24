"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NAV_SECTIONS } from "@/lib/content";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useFocusTrap } from "@/lib/useFocusTrap";

export function Navigation() {
  const { scrollTo, stop, start } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Keep keyboard focus inside the open mobile menu, like the case-study modal.
  useFocusTrap(menuRef, menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        setActive(NAV_SECTIONS.find((s) => visible.has(s.id))?.id ?? null);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    for (const s of NAV_SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const toggle = toggleRef.current;
    stop();
    // Move focus into the menu, then hand it back to the toggle on close.
    menuRef.current?.querySelector("button")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      start();
      toggle?.focus({ preventScroll: true });
    };
  }, [menuOpen, stop, start]);

  const go = (id: string) => {
    setMenuOpen(false);
    // next frame, so the menu's scroll lock is released before scrolling
    requestAnimationFrame(() => scrollTo(`#${id}`));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled || menuOpen
          ? "border-b border-line/10 bg-canvas/60 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10"
      >
        <button
          type="button"
          onClick={() => go("content")}
          className="font-serif text-lg tracking-tight text-ink"
        >
          Riyansh Sharma
          <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => go(s.id)}
              aria-current={active === s.id ? "true" : undefined}
              className={`relative text-[11px] uppercase tracking-[0.25em] transition-colors hover:text-ink ${
                active === s.id ? "text-ink" : "text-faint"
              }`}
            >
              {s.label}
              <span
                aria-hidden
                className={`absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-500 ease-calm ${
                  active === s.id ? "w-full" : "w-0"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
          className="text-ink md:hidden"
        >
          {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            className="fixed inset-0 top-16 z-40 bg-canvas/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex flex-col gap-2 px-8 py-12">
              {NAV_SECTIONS.map((s, i) => (
                <motion.button
                  key={s.id}
                  type="button"
                  onClick={() => go(s.id)}
                  className="border-b border-line/10 py-4 text-left font-serif text-3xl text-ink"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {s.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
