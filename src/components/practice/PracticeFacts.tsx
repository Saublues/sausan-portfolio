import type { FactItem } from "@/data/site";

interface PracticeFactsProps {
  facts: readonly FactItem[];
}

export function PracticeFacts({ facts }: PracticeFactsProps) {
  return (
    <dl className="facts-list">
      {facts.map((fact) => (
        <div key={fact.label} className="fact-item">
          <dt className="t-meta fact-term">{fact.label}</dt>
          <dd className="t-body fact-detail">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
