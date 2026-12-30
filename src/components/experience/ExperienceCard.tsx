import { TECH_REGISTRY } from "@/configs/tech-regsitry";
import { Experience } from "@/types";
import Image from "next/image";

export const ExperienceCard = ({ exp }: { exp: Experience }) => {
  return (
    <article className="grid gap-6 border-t border-line py-10 md:grid-cols-[220px_1fr] md:gap-12">
      <div>
        <p className="font-mono text-[12px] text-muted">
          {exp.from} — {exp.till}
        </p>
        <div className="mt-4 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center overflow-hidden rounded-full border border-line bg-paper-2">
            <Image
              src={exp.logo}
              alt=""
              width={28}
              height={28}
              className="size-6 object-contain"
            />
          </div>
          <div>
            <h3 className="text-sm font-medium text-ink">{exp.name}</h3>
            <p className="text-sm text-muted">{exp.location}</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display text-3xl tracking-tight text-ink">
          {exp.position}
        </h3>
        <p className="mt-3 font-mono text-[12px] text-muted">
          {exp.stack
            .map((key) => TECH_REGISTRY[key]?.title)
            .filter(Boolean)
            .join(" · ")}
        </p>
        <ul className="mt-6 flex flex-col gap-3">
          {exp.achievements.map((achievement) => (
            <li
              key={achievement}
              className="max-w-2xl text-sm leading-relaxed text-ink/80"
            >
              {achievement}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};
