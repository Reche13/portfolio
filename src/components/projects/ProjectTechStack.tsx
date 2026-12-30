"use client";

import { TECH_REGISTRY, TechKey } from "@/configs/tech-regsitry";

export const ProjectTechStack = ({ keys }: { keys: TechKey[] }) => {
  return (
    <p className="font-mono text-[12px] text-muted">
      {keys
        .map((key) => TECH_REGISTRY[key]?.title)
        .filter(Boolean)
        .join(" · ")}
    </p>
  );
};
