"use client";

import { useAtmosphere } from "@/components/providers/AtmosphereProvider";

function Layer({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className={`absolute inset-0 transition-opacity duration-[1200ms] ease-calm ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      {children}
    </div>
  );
}

export function HeroBack() {
  const { atmosphere } = useAtmosphere();
  return (
    <>
      <Layer active={atmosphere === "spring"}>
        <svg className="h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="skySpring" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f8f0e9" />
              <stop offset="0.55" stopColor="#f4e2dd" />
              <stop offset="1" stopColor="#eed7d1" />
            </linearGradient>
            <radialGradient id="sunSpring">
              <stop offset="0" stopColor="rgba(226, 140, 156, 0.4)" />
              <stop offset="1" stopColor="rgba(226, 140, 156, 0)" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#skySpring)" />
          <circle cx="400" cy="280" r="220" fill="url(#sunSpring)" />
          <path d="M700 560 L985 285 Q1010 262 1035 285 L1320 560 Z" fill="#dcc0bc" />
          <path
            d="M935 333 L985 285 Q1010 262 1035 285 L1085 333 Q1048 352 1010 340 Q972 352 935 333 Z"
            fill="#f6ebe7"
          />
          <path
            d="M0 560 C240 498 460 545 720 522 C980 500 1200 545 1440 515 L1440 900 L0 900 Z"
            fill="#e6cfc9"
          />
        </svg>
      </Layer>

      <Layer active={atmosphere === "summer"}>
        <svg className="h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="skySummer" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#233830" />
              <stop offset="0.55" stopColor="#16241f" />
              <stop offset="1" stopColor="#0d1712" />
            </linearGradient>
            <radialGradient id="moonSummer">
              <stop offset="0" stopColor="rgba(226, 240, 222, 0.16)" />
              <stop offset="1" stopColor="rgba(226, 240, 222, 0)" />
            </radialGradient>
            <radialGradient id="duskSummer">
              <stop offset="0" stopColor="rgba(196, 222, 128, 0.13)" />
              <stop offset="1" stopColor="rgba(196, 222, 128, 0)" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#skySummer)" />
          <circle cx="1150" cy="210" r="120" fill="url(#moonSummer)" />
          <circle cx="1150" cy="210" r="20" fill="#e8f2e4" opacity="0.85" />
          <circle cx="480" cy="580" r="420" fill="url(#duskSummer)" />
          <path
            d="M0 540 C240 510 480 530 720 514 C960 498 1200 522 1440 506 L1440 900 L0 900 Z"
            fill="#15251e"
          />
          <path
            d="M0 620 C260 592 520 612 800 596 C1060 582 1280 604 1440 590 L1440 900 L0 900 Z"
            fill="#0f1c16"
          />
        </svg>
      </Layer>

      <Layer active={atmosphere === "autumn"}>
        <svg className="h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="skyAutumn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4e8d2" />
              <stop offset="0.55" stopColor="#efd9b6" />
              <stop offset="1" stopColor="#e9cda4" />
            </linearGradient>
            <radialGradient id="sunAutumn">
              <stop offset="0" stopColor="rgba(212, 134, 66, 0.5)" />
              <stop offset="1" stopColor="rgba(212, 134, 66, 0)" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#skyAutumn)" />
          <circle cx="1060" cy="340" r="240" fill="url(#sunAutumn)" />
          <circle cx="1060" cy="340" r="34" fill="rgba(224, 150, 82, 0.6)" />
          <path
            d="M0 520 C180 470 320 498 470 460 C640 418 780 470 940 440 C1100 412 1240 452 1440 420 L1440 900 L0 900 Z"
            fill="#d3a87e"
          />
          <path
            d="M0 600 C200 560 340 586 520 552 C700 520 860 566 1020 536 C1180 508 1320 540 1440 520 L1440 900 L0 900 Z"
            fill="#ba8a60"
          />
        </svg>
      </Layer>

      <Layer active={atmosphere === "winter"}>
        <svg className="h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="skyWinter" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f0f4f9" />
              <stop offset="0.55" stopColor="#e3eaf2" />
              <stop offset="1" stopColor="#d7e0eb" />
            </linearGradient>
            <radialGradient id="sunWinter">
              <stop offset="0" stopColor="rgba(255, 255, 255, 0.65)" />
              <stop offset="1" stopColor="rgba(255, 255, 255, 0)" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#skyWinter)" />
          <circle cx="1000" cy="270" r="190" fill="url(#sunWinter)" />
          <circle cx="1000" cy="270" r="24" fill="#f7fafe" opacity="0.9" />
          <path
            d="M0 500 L170 430 L330 492 L520 408 L710 496 L880 426 L1060 498 L1230 442 L1440 500 L1440 900 L0 900 Z"
            fill="#ccd7e4"
          />
          <path
            d="M0 600 L200 548 L400 596 L620 540 L840 600 L1040 556 L1260 600 L1440 566 L1440 900 L0 900 Z"
            fill="#bac8d8"
          />
        </svg>
      </Layer>
    </>
  );
}

export function HeroFront() {
  const { atmosphere } = useAtmosphere();
  return (
    <>
      <Layer active={atmosphere === "spring"}>
        <svg
          className="absolute inset-x-0 bottom-0 h-[68%] w-full"
          viewBox="0 0 1440 620"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0 230 C240 150 480 210 760 180 C1040 152 1240 210 1440 170 L1440 620 L0 620 Z"
            fill="#cfa9a5"
          />
          <path
            d="M0 360 C280 290 560 340 880 310 C1160 286 1320 330 1440 300 L1440 620 L0 620 Z"
            fill="#b38d8b"
          />
        </svg>
      </Layer>

      <Layer active={atmosphere === "summer"}>
        <svg
          className="absolute inset-x-0 bottom-0 h-[68%] w-full"
          viewBox="0 0 1440 620"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0 250 C220 210 470 240 720 218 C980 196 1200 232 1440 206 L1440 620 L0 620 Z"
            fill="#0b1711"
          />
          <path
            d="M0 400 C280 360 560 392 860 368 C1120 350 1300 376 1440 358 L1440 620 L0 620 Z"
            fill="#07100b"
          />
        </svg>
        <div
          className="absolute inset-x-[-10%] bottom-[22%] h-24 animate-[drift-x_30s_ease-in-out_infinite_alternate] blur-2xl"
          style={{ background: "linear-gradient(to right, transparent, rgba(206, 226, 188, 0.12), transparent)" }}
        />
      </Layer>

      <Layer active={atmosphere === "autumn"}>
        <svg
          className="absolute inset-x-0 bottom-0 h-[68%] w-full"
          viewBox="0 0 1440 620"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0 200 C160 140 320 190 480 150 C660 104 820 170 980 128 C1140 90 1300 150 1440 110 L1440 620 L0 620 Z"
            fill="#97683f"
          />
          <path
            d="M0 340 C220 280 420 330 640 290 C860 252 1080 310 1280 272 C1340 260 1400 268 1440 262 L1440 620 L0 620 Z"
            fill="#7a4f33"
          />
        </svg>
        <div
          className="absolute inset-x-[-10%] bottom-[20%] h-28 animate-[drift-x_32s_ease-in-out_infinite_alternate] blur-2xl"
          style={{ background: "linear-gradient(to right, transparent, rgba(242, 210, 160, 0.45), transparent)" }}
        />
      </Layer>

      <Layer active={atmosphere === "winter"}>
        <svg
          className="absolute inset-x-0 bottom-0 h-[68%] w-full"
          viewBox="0 0 1440 620"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0 260 C240 220 480 252 740 230 C1000 210 1240 244 1440 222 L1440 620 L0 620 Z"
            fill="#a8b9cc"
          />
          <path
            d="M0 410 C300 372 580 402 880 380 C1140 362 1320 386 1440 372 L1440 620 L0 620 Z"
            fill="#93a7be"
          />
        </svg>
        <div
          className="absolute inset-x-[-10%] bottom-[24%] h-24 animate-[drift-x_24s_ease-in-out_infinite_alternate-reverse] blur-2xl"
          style={{ background: "linear-gradient(to right, transparent, rgba(255, 255, 255, 0.5), transparent)" }}
        />
      </Layer>
    </>
  );
}

export function HumanFigure({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 160" aria-hidden className={className} fill="currentColor">
      <circle cx="30" cy="14" r="9.5" />
      <path d="M30 26 C38 26 43 32 43 41 L42 78 C42 86 44 110 43 122 L40 154 L33 154 L32 116 L28 116 L27 154 L20 154 L17 122 C16 110 18 86 18 78 L17 41 C17 32 22 26 30 26 Z" />
    </svg>
  );
}
