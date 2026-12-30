import { PageHeading } from "@/components/common/PageHeading";
import { Container } from "@/components/common/Container";
import { ProjectList } from "@/components/projects/ProjectList";
import { PageWash } from "@/components/common/PageWash";

export default function ProjectsPage() {
  return (
    <div className="relative w-full flex-1 overflow-hidden bg-paper text-ink">
      <PageWash />
      <div className="relative pt-16 sm:pt-20">
        <Container>
          <PageHeading
            eyebrow="Archive"
            heading="Projects"
            subHeading="Systems, developer tools, and interface work."
          />
          <div className="mt-12">
            <ProjectList />
          </div>
        </Container>
      </div>
    </div>
  );
}
