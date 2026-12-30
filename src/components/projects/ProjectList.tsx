import { PROJECTS } from "@/configs/projects";
import { ProjectPreview } from "./ProjectPreview";
import { Reveal } from "@/components/common/Reveal";
import Link from "next/link";

export const ProjectList = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 sm:gap-7">
      {PROJECTS.map((project, index) => {
        const href = project.websiteUrl || project.githubUrl;

        return (
          <Reveal key={project.id} delay={index * 0.06}>
            <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-colors duration-300 hover:border-ink/25">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="block overflow-hidden"
                >
                  <ProjectPreview project={project} />
                </a>
              ) : (
                <div className="overflow-hidden">
                  <ProjectPreview project={project} />
                </div>
              )}

              <div className="flex flex-1 flex-col px-5 py-5 sm:px-6 sm:py-6">
                <h3 className="font-display text-[1.7rem] leading-none tracking-tight text-ink sm:text-[1.9rem]">
                  {project.title}
                </h3>
                <p className="mt-3 line-clamp-2 text-[15px] leading-6 text-muted">
                  {project.description}
                </p>
                {project.websiteUrl || project.githubUrl ? (
                  <div className="mt-5 flex flex-wrap gap-4 text-sm">
                    {project.websiteUrl ? (
                      <Link
                        href={project.websiteUrl}
                        className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live
                      </Link>
                    ) : null}
                    {project.githubUrl ? (
                      <Link
                        href={project.githubUrl}
                        className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub
                      </Link>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
};
