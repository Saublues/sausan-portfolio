import type { ApproachStep } from "@/types/project";

interface CaseContextProps {
  approach: readonly ApproachStep[];
}

export function CaseContext({ approach }: CaseContextProps) {
  return (
    <section className="case-approach-section">
      <h2 className="t-section-heading">Approach</h2>
      <ol className="approach-list">
        {approach.map((step) => (
          <li key={step.title} className="approach-item">
            <h3 className="approach-step-title">{step.title}</h3>
            <p className="t-body" style={{ color: "var(--ink-muted)" }}>
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
