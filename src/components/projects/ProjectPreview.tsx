import { Project } from "@/types";
import Image from "next/image";

export const ProjectPreview = ({ project }: { project: Project }) => {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
      <Image
        src={project.imageUrl}
        alt={`${project.title} screenshot`}
        fill
        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        sizes="(min-width: 640px) 50vw, 100vw"
      />
    </div>
  );
};
