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
import { SITE_URL, CONTACT, SOCIALS } from "@/lib/content";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
// `text` subsets the JP serif to the exact glyphs used; it ships in the loader
// but is missing from this Next version's generated option types.
const zenOldMincho = Zen_Old_Mincho({
  weight: "400",
  variable: "--font-jp",
  display: "swap",
  preload: false,
  text: "春夏秋冬物語工房作品旅連絡間",
} as Parameters<typeof Zen_Old_Mincho>[0]);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Riyansh Sharma — AI Engineer",
    template: "%s — Riyansh Sharma",
  },
  description:
    "Portfolio of Riyansh Sharma, an AI engineer building production RAG, LLM, and generative AI systems — retrieval, agents, and local-first tools.",
  keywords: [
    "Riyansh Sharma",
    "AI Engineer",
    "Machine Learning",
    "RAG",
    "Retrieval-Augmented Generation",
    "LLM",
    "Generative AI",
    "LangChain",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Riyansh Sharma", url: SITE_URL }],
  creator: "Riyansh Sharma",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Riyansh Sharma — The Engineer's Journey",
    title: "Riyansh Sharma — AI Engineer",
    description: "Building production AI systems — RAG, LLMs, GenAI, deep learning.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Riyansh Sharma — AI Engineer",
    description: "Building production AI systems — RAG, LLMs, GenAI, deep learning.",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf6f2",
  width: "device-width",
  initialScale: 1,
};

const atmosphereScript = `(function(){try{var a=localStorage.getItem("atmosphere");var v=["spring","summer","autumn","winter"];a=v.indexOf(a)>-1?a:"spring";document.documentElement.dataset.atmosphere=a;var c={spring:"#faf6f2",summer:"#0d1614",autumn:"#f7f0e4",winter:"#f1f4f8"};var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",c[a])}catch(e){document.documentElement.dataset.atmosphere="spring"}})();`;

// Structured data — helps search engines (and rich results) understand the
// person and site behind the portfolio. Social links double as identity proofs.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Riyansh Sharma",
      url: SITE_URL,
      email: `mailto:${CONTACT.email}`,
      jobTitle: "AI Engineer",
      description:
        "AI engineer building production RAG, LLM, and generative AI systems.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dharamshala",
        addressRegion: "Himachal Pradesh",
        addressCountry: "IN",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Jaypee University of Information Technology, Solan",
      },
      knowsAbout: [
        "Artificial Intelligence",
        "Retrieval-Augmented Generation",
        "Large Language Models",
        "Generative AI",
        "Machine Learning",
        "Deep Learning",
      ],
      sameAs: SOCIALS.filter((s) => s.href !== "#").map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Riyansh Sharma — The Engineer's Journey",
      description:
        "Portfolio of an AI engineer building production RAG, LLM, and generative AI systems.",
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${fraunces.variable} ${zenOldMincho.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: atmosphereScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
