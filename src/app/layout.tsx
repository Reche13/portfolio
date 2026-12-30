import type { Metadata } from "next";
import "./globals.css";
import { anybody, jetBrainsMono, publicSans } from "@/assets/fonts";
import ReactLenis from "lenis/react";
import { SITE } from "@/configs/site";

export const metadata: Metadata = {
  title: `${SITE.name} | ${SITE.role}`,
  description: SITE.summary,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${publicSans.variable} ${anybody.variable} ${jetBrainsMono.variable} ${publicSans.className} antialiased`}
      >
        <ReactLenis root />
        {children}
      </body>
    </html>
  );
}
