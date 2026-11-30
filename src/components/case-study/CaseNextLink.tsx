import Link from "next/link";
import type { Project } from "@/types/project";

interface CaseNextLinkProps {
  nextProject: Project;
}

export function CaseNextLink({ nextProject }: CaseNextLinkProps) {
  return (
    <nav aria-label="Next project" className="case-next-band">
      <span className="t-meta" style={{ color: "var(--ink-muted)" }}>
        Next project
      </span>
      <Link href={`/work/${nextProject.slug}`} className="t-project-title">
        {nextProject.title}
      </Link>
    </nav>
  );
}
