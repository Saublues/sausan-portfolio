import { ArchiveSection } from "@/components/archive/ArchiveSection";
import { HeroExhibition } from "@/components/hero/HeroExhibition";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PracticeSection } from "@/components/practice/PracticeSection";
import { ARCHIVE_PROJECTS, HERO_PROJECTS } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <HeroExhibition projects={HERO_PROJECTS} />
        <ArchiveSection projects={ARCHIVE_PROJECTS} />
        <PracticeSection />
      </main>
      <SiteFooter />
    </>
  );
}
