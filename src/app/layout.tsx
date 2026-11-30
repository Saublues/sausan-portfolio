import type { Metadata } from "next";
import { geistPixelSquare, uncutSans } from "./fonts";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { SITE } from "@/data/site";
import "lenis/dist/lenis.css";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/hovercard.css";
import "@/styles/hero.css";
import "@/styles/filmstrip.css";
import "@/styles/archive.css";
import "@/styles/practice.css";
import "@/styles/case-study.css";
import "@/styles/motion.css";

export const metadata: Metadata = {
  title: {
    default: SITE.title,
    template: `%s | ${SITE.wordmark}`,
  },
  description: SITE.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${uncutSans.variable} ${geistPixelSquare.variable}`}
    >
      <body>
        <SmoothScrollProvider />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
