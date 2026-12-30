import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { ProjectList } from "@/components/projects/ProjectList";

export const Projects = () => {
  return (
    <section id="work" className="relative scroll-mt-24 pt-10 pb-20">
      <Container>
        <Reveal>
          <h2 className="mb-8 text-center font-display text-3xl tracking-tight text-ink sm:text-4xl">
            Featured projects
          </h2>
        </Reveal>
        <ProjectList />
      </Container>
    </section>
  );
};
