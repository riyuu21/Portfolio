"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Atmosphere, DEFAULT_ATMOSPHERE, isAtmosphere } from "@/lib/atmospheres";

interface AtmosphereContextValue {
  atmosphere: Atmosphere;
  hasChosen: boolean | null;
  choose: (a: Atmosphere) => void;
  preview: (a: Atmosphere | null) => void;
}

const AtmosphereContext = createContext<AtmosphereContextValue | null>(null);

const THEME_COLORS: Record<Atmosphere, string> = {
  spring: "#faf6f2",
  summer: "#0d1614",
  autumn: "#f7f0e4",
  winter: "#f1f4f8",
};

function applyToDocument(a: Atmosphere) {
  document.documentElement.dataset.atmosphere = a;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[a]);
}

export function AtmosphereProvider({ children }: { children: React.ReactNode }) {
  const [atmosphere, setAtmosphere] = useState<Atmosphere>(DEFAULT_ATMOSPHERE);
  const [hasChosen, setHasChosen] = useState<boolean | null>(null);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("atmosphere");
    } catch {
      /* storage unavailable */
    }
    // Pre-apply the last choice so the backdrop matches it, but always show the
    // chooser on every visit rather than skipping it for returning visitors.
    if (isAtmosphere(stored)) {
      setAtmosphere(stored);
      applyToDocument(stored);
    }
    setHasChosen(false);
  }, []);

  const choose = useCallback((a: Atmosphere) => {
    setAtmosphere(a);
    setHasChosen(true);
    applyToDocument(a);
    try {
      localStorage.setItem("atmosphere", a);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const preview = useCallback(
    (a: Atmosphere | null) => {
      applyToDocument(a ?? atmosphere);
    },
    [atmosphere]
  );

  return (
    <AtmosphereContext.Provider value={{ atmosphere, hasChosen, choose, preview }}>
      {children}
    </AtmosphereContext.Provider>
  );
}

export function useAtmosphere() {
  const ctx = useContext(AtmosphereContext);
  if (!ctx) throw new Error("useAtmosphere must be used within AtmosphereProvider");
  return ctx;
}
