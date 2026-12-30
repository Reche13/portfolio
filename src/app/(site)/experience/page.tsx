import { PageHeading } from "@/components/common/PageHeading";
import { Container } from "@/components/common/Container";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { PageWash } from "@/components/common/PageWash";

export default function ExperiencePage() {
  return (
    <div className="relative w-full flex-1 overflow-hidden bg-paper text-ink">
      <PageWash />
      <div className="relative pt-16 sm:pt-20">
        <Container>
          <PageHeading
            eyebrow="Career"
            heading="Work experience"
            subHeading="Product engineering across SaaS, internal tools, and healthcare systems."
          />
          <div className="mt-8">
            <ExperienceSection />
          </div>
        </Container>
      </div>
    </div>
  );
}
