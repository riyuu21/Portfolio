export const NAV_SECTIONS = [
  { id: "about", label: "About" },
  { id: "philosophy", label: "Philosophy" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

export const SOCIALS = [
  { id: "github", label: "GitHub", href: "https://github.com/riyuu21" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/riyansh-sharma/" },
  { id: "resume", label: "Resume", href: "#" }, // TODO: add resume PDF link
] as const;

export const ABOUT = {
  statement:
    "A tech enthusiast from the hills of Himachal, turning curiosity into software that holds up in the real world.",
  fields: [
    { label: "Name", value: "Riyansh Sharma" },
    { label: "Location", value: "Dharamshala, Himachal Pradesh, India" },
    { label: "Education", value: "B.Tech in Computer Science (Mathematics & Computing), JUIT Solan" },
  ],
  bio: [
    "I build AI-driven applications — retrieval systems, LLM tools, and the interfaces that make them usable. What pulls me in is the messy middle of a project: the part where a clever idea has to survive real inputs, real latency, and real users. I'd rather ship something small that genuinely works than something ambitious that only runs once, so I lean toward clear, simple code and systems I can actually reason about.",
    "Most of what I know came from building things, breaking them, and rebuilding them better — a habit that taught me to adapt quickly when a tool, model, or approach stops working. Coming from the hills of Himachal, I've found that resilience matters as much as raw skill: this field shifts every week, and staying useful means staying curious and unafraid to start over. Lately I'm deep in retrieval-augmented generation and running language models locally, exploring how much capable AI can live close to the user.",
  ],
};

export interface PhilosophyCard {
  num: string;
  kanji: string;
  title: string;
  line: string;
  body: string[];
  principles: string[];
}

export const PHILOSOPHY: PhilosophyCard[] = [
  {
    num: "01",
    kanji: "実",
    title: "Build for Reality",
    line: "Systems earn trust in production, not in notebooks.",
    body: [
      "Placeholder — expand on what building for reality means to you: latency budgets, failure modes, observability, the gap between a demo and a dependable system.",
      "Placeholder — a short example of a decision you made because of real-world constraints.",
    ],
    principles: [
      "Principle placeholder one",
      "Principle placeholder two",
      "Principle placeholder three",
    ],
  },
  {
    num: "02",
    kanji: "明",
    title: "Explain Complexity",
    line: "If it cannot be explained, it cannot be maintained.",
    body: [
      "Placeholder — expand on communication as an engineering skill: documentation, diagrams, naming, and writing for the next person.",
      "Placeholder — a short example of making something complex legible.",
    ],
    principles: [
      "Principle placeholder one",
      "Principle placeholder two",
      "Principle placeholder three",
    ],
  },
  {
    num: "03",
    kanji: "学",
    title: "Continuous Learning",
    line: "The field moves weekly. Curiosity is infrastructure.",
    body: [
      "Placeholder — expand on how you stay current: papers, builds, experiments, and what you deliberately ignore.",
      "Placeholder — what you are studying right now.",
    ],
    principles: [
      "Principle placeholder one",
      "Principle placeholder two",
      "Principle placeholder three",
    ],
  },
];

export interface SkillCategory {
  id: string;
  label: string;
  blurb: string;
  items: string[];
}

export const SKILLS: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    blurb: "From systems-level work to the web — the languages I reach for.",
    items: ["Python", "TypeScript", "Rust", "C++", "HTML", "CSS", "MySQL"],
  },
  {
    id: "ai",
    label: "AI",
    blurb: "Building with language models — retrieval, agents, and running them locally.",
    items: [
      "Transformers",
      "LangChain",
      "Ollama",
      "Hugging Face",
      "RAG",
      "Fine-tuning",
      "AI Agents",
      "MCP",
      "Vector Databases (ChromaDB)",
      "Embeddings",
      "Prompt Engineering",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    blurb: "Services and data layers behind the apps — APIs, auth, and storage.",
    items: ["Streamlit", "FastAPI", "Node.js", "REST APIs", "Firebase", "MySQL"],
  },
  {
    id: "frontend",
    label: "Frontend",
    blurb: "Where the systems meet the people who use them.",
    items: ["React (Vite)", "Next.js"],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    blurb: "Getting things shipped and keeping them running.",
    items: ["Git & GitHub", "Docker", "Vercel", "Netlify", "Linux", "CI/CD Pipelines"],
  },
];

export interface Project {
  num: string;
  title: string;
  tagline: string;
  scope: string;
  caseStudy: {
    overview: string;
    problem: string;
    solution: string;
    architecture: string;
    stack: string[];
    metrics: { value: string; label: string }[];
    challenges: string[];
    lessons: string[];
    github: string;
    // Live URL. Omit for projects that aren't deployed (e.g. work in progress) —
    // the "Live" button only renders when this is present.
    live?: string;
    // Optional case-study imagery placed in /public (e.g. "/lumen-arch.png").
    // The Architecture diagram and Screenshots blocks only render when these are
    // set, so projects without assets show no empty placeholder boxes.
    diagram?: string;
    screenshots?: string[];
  };
}

const caseStudyPlaceholder = (
  n: string
): Omit<Project["caseStudy"], "github" | "live"> => ({
  overview: `Overview placeholder for project ${n} — what the system does, who it serves, and why it exists.`,
  problem: "Problem placeholder — the real-world pain point this system addresses, and why existing approaches fell short.",
  solution: "Solution placeholder — the approach taken, key design decisions, and what makes it production-ready.",
  architecture: "Architecture placeholder — describe the pipeline: ingestion, retrieval, generation, evaluation, serving.",
  stack: ["Stack 01", "Stack 02", "Stack 03", "Stack 04", "Stack 05", "Stack 06"],
  metrics: [
    { value: "—", label: "Metric placeholder" },
    { value: "—", label: "Metric placeholder" },
    { value: "—", label: "Metric placeholder" },
  ],
  challenges: [
    "Challenge placeholder — a hard technical problem and how it was solved.",
    "Challenge placeholder — a trade-off that had to be made.",
  ],
  lessons: [
    "Lesson placeholder — something this project taught you.",
    "Lesson placeholder — what you would do differently.",
  ],
});

export const PROJECTS: Project[] = [
  {
    num: "01",
    title: "Reading Website",
    tagline: "An offline-first reading environment where your library becomes a living memory.",
    scope: "Reading App • PWA • Offline-First",
    caseStudy: {
      overview:
        "Lumen is a personal reading environment for EPUBs and PDFs that treats books as places, not files. It imports your library, renders it in a focused reader, and turns every highlight, note, and bookmark into a searchable Memory Vault — all running on your own device.",
      problem:
        "Reading apps scatter your books and annotations across silos and clouds you don't control. Highlights get locked into one vendor, reading history is invisible, and little works reliably offline. There was no calm, private place that treats a personal library — and the memory built from it — as something you own.",
      solution:
        "A fully client-side, offline-first PWA. Books are imported by drag-and-drop, parsed for cover and metadata, deduplicated by content hash, and stored locally. A unified reader handles both EPUB and PDF, and every annotation flows into a searchable Memory Vault. Cloud sync exists but stays off until you connect your own Firebase project — so the default is completely private.",
      architecture:
        "Client-only React + Vite PWA with hash routing, so any static host works with no backend. Zustand holds app state; Dexie (IndexedDB) is the on-device store for books, progress, highlights, and collections, with SHA-256 duplicate detection on import. Reading is powered by two engines behind one UI — epub.js for reflowable EPUB and pdf.js for fixed-layout PDF. Hugging Face Transformers runs in the browser for on-device intelligence, and optional Firebase provides opt-in cross-device sync.",
      stack: [
        "React (Vite)",
        "TypeScript",
        "Tailwind CSS",
        "Zustand",
        "Dexie / IndexedDB",
        "epub.js",
        "pdf.js",
        "Hugging Face Transformers",
        "Firebase (optional sync)",
        "PWA",
      ],
      metrics: [
        { value: "0", label: "Backend servers — fully local" },
        { value: "2", label: "Reading engines (EPUB · PDF)" },
        { value: "PWA", label: "Installable & offline-ready" },
      ],
      challenges: [
        "Unifying two very different document formats — reflowable EPUB (epub.js) and fixed-layout PDF (pdf.js) — behind one reader with shared theming, pagination, keyboard navigation, and progress tracking.",
        "Staying truly offline-first: persisting books, annotations, and reading state in IndexedDB with content-hash deduplication, while keeping cloud sync optional and zero-config.",
      ],
      lessons: [
        "Local-first design removes an entire class of backend and privacy concerns, but moves the real complexity into the client — storage, deduplication, and sync conflicts become the hard problems.",
        "A consistent experience across formats matters more than any single feature; the abstraction over epub.js and pdf.js is where most of the value — and effort — lived.",
      ],
      github: "https://github.com/riyuu21/lumen",
      live: "https://lumen-ten-wine.vercel.app/",
    },
  },
  {
    num: "02",
    title: "local-rag",
    tagline: "A privacy-first chatbot that answers questions about your PDFs — with nothing leaving your machine.",
    scope: "RAG • Local • Work in Progress",
    caseStudy: {
      overview:
        "local-rag is a multi-document PDF question-answering chatbot where every stage runs on your own machine — parsing, embeddings, the vector database, and the language model. Ask questions across a folder of PDFs and get answers grounded strictly in their contents, with sources. It's an actively evolving project.",
      problem:
        "Most RAG chatbots ship your documents and questions off to a cloud API. For private, sensitive, or simply personal PDFs that's a non-starter — and it makes the system useless offline. The goal was a genuinely useful RAG pipeline with zero cloud dependencies.",
      solution:
        "An end-to-end local RAG pipeline. PDFs are chunked, embedded with a local Ollama model, and stored in an on-disk ChromaDB that persists between runs. At query time it retrieves the most relevant chunks, builds a strict \"answer only from the provided context\" prompt, and runs a small CPU-friendly local LLM. A similarity threshold guards against hallucination — if nothing relevant is found, it refuses instead of guessing.",
      architecture:
        "LangChain orchestrates the flow. Ingestion loads PDFs with pypdf, splits them into ~500-character overlapping chunks, embeds them with Ollama's all-minilm model, and writes them to ChromaDB with each chunk tagged by its source document. Retrieval pulls the top-3 matches; a distance threshold decides whether the question is actually covered. The prompt enforces grounding, and a small local Ollama chat model generates the answer with citations. A Streamlit UI wraps it, with one-click vector-database rebuild and shared config so every component agrees on paths and model names.",
      stack: ["Python", "LangChain", "Ollama", "ChromaDB", "Streamlit", "pypdf"],
      metrics: [
        { value: "100%", label: "Local — no cloud calls" },
        { value: "Top-3", label: "Chunks retrieved per query" },
        { value: "Grounded", label: "Refuses when context is missing" },
      ],
      challenges: [
        "Preventing hallucination without a frontier model: a distance-based grounding guard refuses to answer when even the best-matching chunk is too far from the question, rather than inventing a response.",
        "Making it genuinely runnable on modest hardware — small embedding and chat models, on-disk persistence so PDFs aren't re-parsed every run, and a single shared config as the source of truth.",
      ],
      lessons: [
        "Retrieval quality and prompt discipline matter far more than model size; a small local model with strict grounding beats a big model that's free to guess.",
        "The unglamorous operational details — persistence, one config source of truth, citing sources — are what turn a RAG demo into a tool.",
      ],
      github: "https://github.com/riyuu21/local-rag",
    },
  },
  {
    num: "03",
    title: "Portfolio Website",
    tagline: "Tagline placeholder — one cinematic sentence about this system.",
    scope: "Next.js • Design • Frontend",
    // This site: GitHub + Live link points to the deployed portfolio itself.
    caseStudy: {
      ...caseStudyPlaceholder("portfolio"),
      github: "https://github.com/riyuu21/Portfolio",
      live: "https://portfolio-website-swart-ten-26.vercel.app/",
    },
  },
];

export interface Milestone {
  year: string;
  title: string;
  line: string;
  details: string[];
}

export const JOURNEY: Milestone[] = [
  {
    year: "2024 — 2028",
    title: "B.Tech, JUIT Solan",
    line: "Where the foundations were laid.",
    details: [
      "Began a B.Tech in Computer Science with a specialization in Mathematics & Computing at Jaypee University of Information Technology, Solan.",
      "Building the mathematical and systems foundation behind the AI work — and learning the most by building things well beyond the syllabus.",
    ],
  },
  {
    year: "Next",
    title: "The Road Ahead",
    line: "Curiosity, pointed forward.",
    details: [
      "Going deeper into applied AI — retrieval, agents, and local-first systems — and turning side projects into tools real people depend on.",
      "Looking to build alongside teams that care about thoughtful, production-grade AI, and to keep learning at the pace the field demands.",
    ],
  },
];

export const CONTACT = {
  statement: "Building intelligent systems for real-world problems.",
  email: "riyannnsh21@gmail.com",
};
