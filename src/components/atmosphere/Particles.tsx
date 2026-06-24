"use client";

import { useEffect, useRef } from "react";
import { useAtmosphere } from "@/components/providers/AtmosphereProvider";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  color: string;
  crystal?: boolean;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

const LEAF_COLORS = ["184, 100, 56", "205, 126, 58", "150, 86, 46"];

export function Particles() {
  const { atmosphere } = useAtmosphere();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const scale = Math.min(w / 1440, 1);
    const particles: Particle[] = [];

    if (atmosphere === "spring") {
      const count = Math.round(28 * scale);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: rand(0, w),
          y: rand(-h, 0),
          vx: rand(-10, 10),
          vy: rand(26, 60),
          size: rand(4, 8),
          alpha: rand(0.4, 0.75),
          phase: rand(0, Math.PI * 2),
          color: "216, 150, 164",
        });
      }
    } else if (atmosphere === "summer") {
      const count = Math.round(24 * scale);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: rand(0, w),
          y: rand(h * 0.25, h * 0.95),
          vx: rand(-14, 14),
          vy: rand(-10, 10),
          size: rand(1.2, 2.4),
          alpha: rand(0.5, 1),
          phase: rand(0, Math.PI * 2),
          color: "224, 240, 160",
        });
      }
    } else if (atmosphere === "autumn") {
      const count = Math.round(22 * scale);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: rand(0, w),
          y: rand(-h, 0),
          vx: rand(-12, 8),
          vy: rand(28, 56),
          size: rand(5, 9),
          alpha: rand(0.45, 0.8),
          phase: rand(0, Math.PI * 2),
          color: LEAF_COLORS[i % LEAF_COLORS.length],
        });
      }
    } else {
      const count = Math.round(70 * scale);
      for (let i = 0; i < count; i++) {
        const crystal = i % 7 === 0;
        const size = crystal ? rand(4.5, 6.5) : rand(1.6, 3.8);
        particles.push({
          x: rand(0, w),
          y: rand(-h, h),
          vx: rand(-6, 6),
          vy: crystal ? rand(18, 30) : 12 + size * 9,
          size,
          alpha: crystal ? rand(0.5, 0.7) : rand(0.45, 0.8),
          phase: rand(0, Math.PI * 2),
          color: "150, 170, 196",
          crystal,
        });
      }
    }

    // Pre-render the soft radial glow once. The previous hot path created a new
    // gradient per particle per frame (fireflies + snow) — the main source of
    // jank. Now we bake it to a sprite and blit it with drawImage.
    let glowSprite: HTMLCanvasElement | null = null;
    const makeGlowSprite = (stops: [number, string][]) => {
      const dim = 64;
      const c = document.createElement("canvas");
      c.width = dim;
      c.height = dim;
      const g = c.getContext("2d");
      if (!g) return null;
      const grad = g.createRadialGradient(dim / 2, dim / 2, 0, dim / 2, dim / 2, dim / 2);
      for (const [offset, color] of stops) grad.addColorStop(offset, color);
      g.fillStyle = grad;
      g.fillRect(0, 0, dim, dim);
      return c;
    };
    if (atmosphere === "summer") {
      glowSprite = makeGlowSprite([
        [0, "rgba(175, 208, 102, 1)"],
        [1, "rgba(175, 208, 102, 0)"],
      ]);
    } else if (atmosphere === "winter") {
      glowSprite = makeGlowSprite([
        [0, "rgba(150, 170, 196, 1)"],
        [0.5, "rgba(150, 170, 196, 0.7)"],
        [1, "rgba(150, 170, 196, 0)"],
      ]);
    }

    let frame = 0;
    let last = performance.now();
    let running = false;
    let inView = true;

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (atmosphere === "spring") {
          p.phase += dt * rand(0.8, 1.4);
          p.x += (p.vx + Math.sin(p.phase) * 24) * dt;
          p.y += p.vy * dt;
          if (p.y > h + 10) {
            p.y = rand(-40, -10);
            p.x = rand(0, w);
          }
          if (p.x > w + 20) p.x = -20;
          if (p.x < -20) p.x = w + 20;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.phase);
          ctx.scale(1, 0.62);
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (atmosphere === "summer") {
          p.phase += dt * (0.6 + p.alpha * 0.8);
          p.x += (p.vx + Math.sin(p.phase * 0.53) * 9) * dt;
          p.y += (p.vy + Math.cos(p.phase * 0.41) * 7) * dt;
          if (p.x > w + 20) p.x = -20;
          if (p.x < -20) p.x = w + 20;
          if (p.y > h + 20) p.y = h * 0.3;
          if (p.y < h * 0.15) p.y = h;
          const blink = Math.max(0, Math.sin(p.phase)) ** 2;
          if (blink > 0.02) {
            if (glowSprite) {
              const r = p.size * 6;
              ctx.globalAlpha = 0.4 * blink * p.alpha;
              ctx.drawImage(glowSprite, p.x - r, p.y - r, r * 2, r * 2);
              ctx.globalAlpha = 1;
            }
            ctx.fillStyle = `rgba(${p.color}, ${0.9 * blink * p.alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (atmosphere === "autumn") {
          p.phase += dt * rand(0.5, 1);
          p.x += (p.vx + Math.sin(p.phase * 1.3) * 28) * dt;
          p.y += p.vy * dt;
          if (p.y > h + 14) {
            p.y = rand(-40, -14);
            p.x = rand(0, w);
          }
          if (p.x > w + 24) p.x = -24;
          if (p.x < -24) p.x = w + 24;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.phase);
          // tumbling flutter — the leaf appears to flip in the air
          ctx.scale(0.5 + 0.5 * Math.abs(Math.sin(p.phase * 1.1)), 1);
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(s * 0.9, -s * 0.2, 0, s);
          ctx.quadraticCurveTo(-s * 0.9, -s * 0.2, 0, -s);
          ctx.fill();
          ctx.strokeStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, s);
          ctx.lineTo(0, s + s * 0.4);
          ctx.stroke();
          ctx.restore();
        } else {
          p.phase += dt * (p.crystal ? 0.55 : 0.9);
          p.x += (p.vx + Math.sin(p.phase) * (p.crystal ? 7 : 11)) * dt;
          p.y += p.vy * dt;
          if (p.y > h + 8) {
            p.y = rand(-30, -8);
            p.x = rand(0, w);
          }
          if (p.x > w + 12) p.x = -12;
          if (p.x < -12) p.x = w + 12;
          if (p.crystal) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.phase);
            ctx.strokeStyle = `rgba(${p.color}, ${p.alpha})`;
            ctx.lineWidth = 0.8;
            for (let a = 0; a < 6; a++) {
              ctx.rotate(Math.PI / 3);
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(0, p.size);
              ctx.moveTo(0, p.size * 0.55);
              ctx.lineTo(p.size * 0.28, p.size * 0.83);
              ctx.moveTo(0, p.size * 0.55);
              ctx.lineTo(-p.size * 0.28, p.size * 0.83);
              ctx.stroke();
            }
            ctx.restore();
          } else {
            const r = p.size * 1.6;
            if (glowSprite) {
              ctx.globalAlpha = p.alpha;
              ctx.drawImage(glowSprite, p.x - r, p.y - r, r * 2, r * 2);
              ctx.globalAlpha = 1;
            }
          }
        }
      }
      frame = requestAnimationFrame(tick);
    };

    const setRunning = (r: boolean) => {
      if (r === running) return;
      running = r;
      if (r) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
      }
    };
    const sync = () => setRunning(inView && !document.hidden);

    // pause rendering while the canvas is scrolled out of view or the tab is hidden
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("resize", resize);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, w, h);
    };
  }, [atmosphere]);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />;
}
