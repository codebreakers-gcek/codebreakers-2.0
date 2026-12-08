import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CodeBreakers - Official Coding Club of GCEK",
    short_name: "CodeBreakers",
    description:
      "The official coding club of Government College of Engineering Kalahandi. Join us for hackathons, workshops, technical sessions, and collaborative development projects.",
    start_url: "/",
    display: "standalone",
    background_color: "#04070d",
    theme_color: "#0a101b",
    icons: [
      {
        src: "/codebreakers-logo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/codebreakers-logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
