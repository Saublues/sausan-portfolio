import type { Project } from "@/types/project";

interface HeroCardMetaProps {
  project: Project;
  isPrimaryHeading: boolean;
}

export function HeroCardMeta({
  project,
  isPrimaryHeading,
}: HeroCardMetaProps) {
  const HeadingTag = isPrimaryHeading ? "h1" : "h2";

  return (
    <div className="hero-card-title-wrap">
      <HeadingTag className="t-card-pixel-title">{project.title}</HeadingTag>
    </div>
  );
}
