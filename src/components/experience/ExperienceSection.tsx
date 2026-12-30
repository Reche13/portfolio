import { EXPERIENCE } from "@/configs/experience";
import { ExperienceCard } from "@/components/experience/ExperienceCard";

export const ExperienceSection = () => {
  return (
    <div>
      {EXPERIENCE.map((exp) => (
        <ExperienceCard key={exp.id} exp={exp} />
      ))}
    </div>
  );
};
