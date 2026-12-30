export const TECH_REGISTRY = {
  react: { title: "React" },
  golang: { title: "Golang" },
  typescript: { title: "TypeScript" },
  next: { title: "Next.js" },
  postgresql: { title: "PostgreSQL" },
  docker: { title: "Docker" },
  aws: { title: "AWS" },
  github: { title: "Github" },
  motion: { title: "Motion" },
  nodejs: { title: "Node.js" },
  prisma: { title: "Prisma" },
  shadcn: { title: "Shadcn" },
  tailwindcss: { title: "Tailwind CSS" },
} as const;

export type TechKey = keyof typeof TECH_REGISTRY;
