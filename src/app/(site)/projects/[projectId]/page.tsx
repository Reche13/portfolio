import { notFound } from "next/navigation";
import { getProject } from "@/lib/project";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/mdx/mdx-components";
import rehypeHighlight from "@shikijs/rehype";
import { Container } from "@/components/common/Container";
import { ProjectTechStack } from "@/components/projects/ProjectTechStack";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { PageWash } from "@/components/common/PageWash";
import Link from "next/link";

interface ProjectPageParams {
  params: Promise<{
    projectId: string;
  }>;
}

export default async function ProjectPage({ params }: ProjectPageParams) {
  const { projectId } = await params;
  const project = getProject(projectId);

  if (!project) {
    notFound();
  }

  const { frontmatter, content } = project;

  return (
    <div className="relative w-full flex-1 overflow-hidden bg-paper text-ink">
      <PageWash />
      <div className="relative pt-16 sm:pt-20">
        <Container>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {frontmatter.kind}
          </p>
          <h1 className="mt-3 font-display text-5xl tracking-tight text-ink sm:text-6xl">
            {frontmatter.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {frontmatter.description}
          </p>

          <div className="group mt-8 max-w-3xl overflow-hidden rounded-[22px] border border-line">
            <ProjectPreview project={frontmatter} />
          </div>

          <div className="mt-8">
            <ProjectTechStack keys={frontmatter.stack} />
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            {frontmatter.websiteUrl ? (
              <Link
                href={frontmatter.websiteUrl}
                className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                View live
              </Link>
            ) : null}
            {frontmatter.githubUrl ? (
              <Link
                href={frontmatter.githubUrl}
                className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                View GitHub
              </Link>
            ) : null}
          </div>

          {content.trim() ? (
            <article className="prose mt-16 max-w-2xl">
              <MDXRemote
                source={content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [[rehypeHighlight, { theme: "github-light" }]],
                  },
                }}
              />
            </article>
          ) : null}
        </Container>
      </div>
    </div>
  );
}
