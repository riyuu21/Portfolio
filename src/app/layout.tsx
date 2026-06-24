import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Zen_Old_Mincho } from "next/font/google";
import "./globals.css";
import { AtmosphereProvider } from "@/components/providers/AtmosphereProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/providers/CustomCursor";
import { AtmosphereBackdrop } from "@/components/atmosphere/AtmosphereBackdrop";
import { AtmosphereOverlay } from "@/components/atmosphere/AtmosphereOverlay";
import { AtmosphereControl } from "@/components/atmosphere/AtmosphereControl";
import { Navigation } from "@/components/layout/Navigation";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
// `text` subsets the JP serif to the exact glyphs used; it ships in the loader
// but is missing from this Next version's generated option types.
const zenOldMincho = Zen_Old_Mincho({
  weight: "400",
  variable: "--font-jp",
  display: "swap",
  preload: false,
  text: "春夏秋冬物語哲学工房作品旅連絡間実明",
} as Parameters<typeof Zen_Old_Mincho>[0]);

export const metadata: Metadata = {
  title: "The Engineer's Journey — AI Engineer Portfolio",
  description:
    "Portfolio of an AI engineer building production RAG, LLM, and generative AI systems.",
  openGraph: {
    title: "The Engineer's Journey",
    description: "Building production AI systems — RAG, LLMs, GenAI, deep learning.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "The Engineer's Journey",
    description: "Building production AI systems — RAG, LLMs, GenAI, deep learning.",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf6f2",
  width: "device-width",
  initialScale: 1,
};

const atmosphereScript = `(function(){try{var a=localStorage.getItem("atmosphere");var v=["spring","summer","autumn","winter"];a=v.indexOf(a)>-1?a:"spring";document.documentElement.dataset.atmosphere=a;var c={spring:"#faf6f2",summer:"#0d1614",autumn:"#f7f0e4",winter:"#f1f4f8"};var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",c[a])}catch(e){document.documentElement.dataset.atmosphere="spring"}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${fraunces.variable} ${zenOldMincho.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: atmosphereScript }} />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
        >
          Skip to content
        </a>
        <AtmosphereProvider>
          <SmoothScrollProvider>
            <AtmosphereBackdrop />
            <Navigation />
            {children}
            <AtmosphereOverlay />
            <AtmosphereControl />
            <CustomCursor />
          </SmoothScrollProvider>
        </AtmosphereProvider>
      </body>
    </html>
  );
}
