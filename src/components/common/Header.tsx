import { Container } from "@/components/common/Container";
import { HEADER_LINKS } from "@/configs/header";
import { SITE } from "@/configs/site";
import Link from "next/link";

export const Header = () => {
  return (
    <div className="sticky top-0 z-30 w-full border-b border-line/70 bg-white/78 backdrop-blur-md">
      <Container>
        <header className="flex w-full items-center justify-between gap-6 py-4">
          <Link href="/" className="font-display text-[1.35rem] leading-none tracking-tight text-ink">
            {SITE.name}
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {HEADER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium tracking-wide text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </header>
        <nav className="flex items-center gap-5 overflow-x-auto pb-3 md:hidden">
          {HEADER_LINKS.map((link) => (
            <Link
              key={`mobile-${link.href}`}
              href={link.href}
              className="shrink-0 text-[13px] font-medium tracking-wide text-muted"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </div>
  );
};
