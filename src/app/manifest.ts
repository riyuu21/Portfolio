import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Riyansh Sharma — The Engineer's Journey",
    short_name: "Riyansh Sharma",
    description:
      "Portfolio of an AI engineer building production RAG, LLM, and generative AI systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf6f2",
    theme_color: "#faf6f2",
    icons: [{ src: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
  };
}
