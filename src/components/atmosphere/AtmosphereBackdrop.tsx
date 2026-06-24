"use client";

import { Particles } from "./Particles";

export function AtmosphereBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background:
            "radial-gradient(900px 620px at 82% -8%, var(--amb-1), transparent 70%), radial-gradient(820px 600px at 8% 108%, var(--amb-2), transparent 70%)",
        }}
      />
      {/* dimmed page-wide so falling particles never compete with content */}
      <div className="absolute inset-0 opacity-50">
        <Particles />
      </div>
      <div className="grain absolute inset-0 opacity-[0.05]" />
    </div>
  );
}
