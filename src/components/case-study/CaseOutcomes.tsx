import type { ProjectOutcome } from "@/types/project";

interface CaseOutcomesProps {
  coreInsight: string;
  outcomes: readonly ProjectOutcome[];
  stack: readonly string[];
}

export function CaseOutcomes({
  coreInsight,
  outcomes,
  stack,
}: CaseOutcomesProps) {
  return (
    <section className="practice-body-col" style={{ gap: "2.5rem" }}>
      <div>
        <h2 className="t-section-heading" style={{ marginBottom: "1rem" }}>
          Key insight
        </h2>
        <blockquote className="t-statement">{coreInsight}</blockquote>
      </div>

      <div className="outcomes-grid" aria-label="Measured outcomes">
        {outcomes.map((item) => (
          <div key={item.label}>
            <p className="outcome-metric">{item.metric}</p>
            <p className="t-meta" style={{ color: "var(--ink)", margin: "0 0 0.35rem", fontWeight: 500 }}>
              {item.label}
            </p>
            <p className="t-body" style={{ color: "var(--ink-muted)" }}>
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="t-section-heading" style={{ marginBottom: "0.75rem" }}>
          Stack
        </h2>
        <ul className="stack-list t-meta">
          {stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
