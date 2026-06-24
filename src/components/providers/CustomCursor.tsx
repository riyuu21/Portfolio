"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Atmosphere } from "@/lib/atmospheres";
import { useAtmosphere } from "@/components/providers/AtmosphereProvider";

// Per-season cursor styling. Summer's backdrop is dark, so the original white
// cursor with `mix-blend-difference` reads well there. The other seasons have
// light backdrops where the blended white washed out, so they use a solid,
// high-contrast color tuned to the season instead.
const CURSOR: Record<Atmosphere, { color: string; blend: boolean }> = {
  spring: { color: "#c2185b", blend: false }, // deep rose against cream
  summer: { color: "#ffffff", blend: true }, // white, inverted via blend
  autumn: { color: "#a23e0c", blend: false }, // burnt amber against warm cream
  winter: { color: "#1f4d7a", blend: false }, // deep slate blue against pale blue
};

export function CustomCursor() {
  const { atmosphere } = useAtmosphere();
  const cursor = CURSOR[atmosphere];
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  // Mirror state in refs so the high-frequency mousemove handler can update
  // motion values every event but only trigger a React re-render on an actual
  // transition (visible/hovering changing), not on every pixel of movement.
  const visibleRef = useRef(false);
  const hoveringRef = useRef(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 280, damping: 28 });
  const ringY = useSpring(y, { stiffness: 280, damping: 28 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      const target = e.target as Element | null;
      const isHover = !!target?.closest("a, button, [role='button'], [data-cursor]");
      if (isHover !== hoveringRef.current) {
        hoveringRef.current = isHover;
        setHovering(isHover);
      }
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const onEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className={`absolute h-2 w-2 rounded-full${cursor.blend ? " mix-blend-difference" : ""}`}
        style={{ x, y, translateX: "-50%", translateY: "-50%", backgroundColor: cursor.color }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0.5 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className={`absolute h-9 w-9 rounded-full border${cursor.blend ? " mix-blend-difference" : ""}`}
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%", borderColor: cursor.color }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.8 : hovering ? 1.6 : 1,
        }}
        transition={{ duration: 0.25 }}
      />
    </div>
  );
}
