import { Container } from "@/components/common/Container";
import { PageWash } from "@/components/common/PageWash";

export default function ProjectNotFound() {
  return (
    <div className="relative w-full flex-1 overflow-hidden bg-paper text-ink">
      <PageWash />
      <div className="relative pt-24">
        <Container>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            404
          </p>
          <h1 className="mt-3 font-display text-5xl tracking-tight">
            Project not found
          </h1>
        </Container>
      </div>
    </div>
  );
}
