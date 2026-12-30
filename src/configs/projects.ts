import { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "hexadb",
    title: "HexaDB",
    description: "A SQL database.",
    imageUrl: "/images/projects/hexadb.png",
    githubUrl: "",
    websiteUrl: "",
    stack: [],
    kind: "Systems",
  },
  {
    id: "echodb",
    title: "Echo DB",
    description:
      "A lightweight in-memory database based on the RESP protocol. Supports a KV store, lists, AOF persistence, YAML configuration, and more.",
    imageUrl: "/images/projects/echodb.png",
    githubUrl: "https://github.com/Reche13/echodb",
    websiteUrl: "https://echo-db.vercel.app/",
    stack: ["golang", "docker"],
    kind: "Systems",
  },
  {
    id: "excubitor",
    title: "Excubitor",
    description:
      "A fast terminal process monitor with live CPU, memory, network, and disk graphs, plus process search, tree view, and controls.",
    imageUrl: "/images/projects/excubitor.png",
    githubUrl: "https://github.com/Reche13/excubitor",
    websiteUrl: "",
    stack: ["golang"],
    kind: "Systems",
  },
  {
    id: "berlix",
    title: "Berlix UI",
    description:
      "A UI library of clean, animated components you can drop into any React project.",
    imageUrl: "/images/projects/berlix.png",
    githubUrl: "https://github.com/Reche13/berlix",
    websiteUrl: "https://berlix.vercel.app",
    stack: ["typescript", "react", "next", "tailwindcss", "motion"],
    kind: "Interface",
  },
  {
    id: "habitum",
    title: "Habitum",
    description:
      "A calm habit tracker with check-ins, forgiving streaks, and a small world that grows as you keep going.",
    imageUrl: "/images/projects/habitum.jpg",
    githubUrl: "https://github.com/Reche13/habitum",
    websiteUrl: "https://habitum-garden.vercel.app",
    stack: ["typescript", "react", "next", "tailwindcss", "prisma"],
    kind: "Product",
  },
  {
    id: "polonium",
    title: "Polonium",
    description:
      "A Postman-like tool for testing REST and WebSocket endpoints, with custom headers, cookies, payloads, and collections organized in nested folders.",
    imageUrl: "/images/projects/polonium.png",
    githubUrl: "https://github.com/Reche13/polonium",
    websiteUrl: "https://polonium.vercel.app",
    stack: ["typescript", "react", "next", "tailwindcss", "shadcn"],
    kind: "Developer tools",
  },
];
