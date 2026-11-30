import Link from "next/link";
import type { Project } from "@/types/project";

interface CaseHeaderProps {
  project: Project;
}

export function CaseHeader({ project }: CaseHeaderProps) {
  return (
    <header className="case-header-grid">
      <div className="case-title-row">
        <h1 id="case-heading" tabIndex={-1} className="case-display-title">
          {project.title}
        </h1>
        <div className="case-links-row">
          {project.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="case-link-plain t-nav"
            >
              {item.label}
            </a>
          ))}
          <Link href="/#work" className="case-link-plain t-nav">
            All work
          </Link>
        </div>
      </div>

      <p className="t-statement" style={{ color: "var(--ink)" }}>
        {project.summary}
      </p>

      <dl className="case-meta-grid">
        <div>
          <dt className="t-meta" style={{ color: "var(--ink-muted)" }}>
            Role
          </dt>
          <dd className="t-body" style={{ margin: "0.2rem 0 0" }}>
            {project.role}
          </dd>
        </div>
        <div>
          <dt className="t-meta" style={{ color: "var(--ink-muted)" }}>
            Context
          </dt>
          <dd className="t-body" style={{ margin: "0.2rem 0 0" }}>
            {project.client}
          </dd>
        </div>
        <div>
          <dt className="t-meta" style={{ color: "var(--ink-muted)" }}>
            Year
          </dt>
          <dd className="t-body" style={{ margin: "0.2rem 0 0" }}>
            {project.year}
          </dd>
        </div>
      </dl>
    </header>
  );
}
