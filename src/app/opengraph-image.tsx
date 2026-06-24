import { ImageResponse } from "next/og";

// Branded social-share card, generated at build/request time — no static asset
// needed. Next.js wires this up as both the Open Graph and Twitter image via the
// `opengraph-image` file convention. Latin-only text so it always renders with
// the bundled default font.
export const alt = "Riyansh Sharma — Building production AI systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#faf6f2";
const INK = "#2c2528";
const FAINT = "#8a7a80";
const ACCENT = "#c5798a";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: BG,
          color: INK,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* faint seasonal ring, echoing the atmosphere motif */}
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -200,
            width: 640,
            height: 640,
            borderRadius: "50%",
            border: `2px solid ${ACCENT}`,
            opacity: 0.18,
            display: "flex",
          }}
        />

        {/* kicker */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: ACCENT, display: "flex" }} />
          <div style={{ fontSize: 26, letterSpacing: 10, color: FAINT }}>THE ENGINEER&apos;S JOURNEY</div>
        </div>

        {/* name + line */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 100, fontWeight: 600, letterSpacing: -3, lineHeight: 1 }}>
            Riyansh Sharma
          </div>
          <div style={{ fontSize: 46, marginTop: 28, color: INK }}>Building production AI systems.</div>
        </div>

        {/* tags + monogram */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div style={{ width: 72, height: 2, background: ACCENT, display: "flex" }} />
            <div style={{ fontSize: 28, letterSpacing: 6, color: FAINT }}>
              RAG · LLMs · GenAI · Deep Learning
            </div>
          </div>
          <div
            style={{
              width: 72,
              height: 72,
              border: `2px solid ${ACCENT}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              letterSpacing: 1,
            }}
          >
            RS
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
