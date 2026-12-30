import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { TopoMist } from "@/components/portfolio/TopoMist";
import { SITE } from "@/configs/site";
import { SOCIAL_LINKS } from "@/configs/socials";
import { Terrain } from "@lucasmarkes/hairline/react";
import Link from "next/link";

export const Contact = () => {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-line py-20 sm:py-24">
      <TopoMist intensity={0.58} className="topo-field topo-field-contact" />
      <Container className="relative">
        <Reveal>
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <Terrain
              intensity={0.38}
              theme="light"
              label="Isometric terrain that rises around the pointer"
              className="mb-8 w-[200px] sm:w-[240px]"
            />
            <h2 className="font-display text-4xl tracking-tight text-ink sm:text-5xl">
              Contact me
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-ink/70">
              Write to me directly.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-8 text-xl text-orange-600 underline decoration-orange-600/30 underline-offset-8 transition-colors hover:decoration-orange-600 sm:text-2xl"
            >
              {SITE.email}
            </a>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
              {SOCIAL_LINKS.filter((link) => link.label !== "Email").map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
