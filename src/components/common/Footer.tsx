import { Container } from "@/components/common/Container";
import { TopoMist } from "@/components/portfolio/TopoMist";
import { SOCIAL_LINKS } from "@/configs/socials";
import { FOOTER_LINKS } from "@/configs/footer";
import { SITE } from "@/configs/site";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line">
      <TopoMist intensity={0.46} className="topo-field topo-field-footer" />
      <Container className="relative">
        <div className="flex flex-col gap-10 py-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-3xl tracking-tight text-ink">{SITE.name}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              {SITE.role} · {SITE.location}
            </p>
          </div>

          <div className="flex flex-col gap-6 md:items-end">
            <div className="flex flex-wrap gap-5">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-muted transition-colors hover:text-ink"
                  aria-label={link.label}
                >
                  <link.icon className="size-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};
