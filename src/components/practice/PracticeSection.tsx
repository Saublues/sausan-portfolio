import { PRACTICE_COPY } from "@/data/site";
import { PracticeFacts } from "./PracticeFacts";

export function PracticeSection() {
  return (
    <section
      id="about"
      className="section-band editorial-surface practice-band deferred-section"
    >
      <div className="section-inner practice-grid">
        <div>
          <h2 className="t-section-heading">{PRACTICE_COPY.heading}</h2>
        </div>

        <div className="practice-body-col">
          {PRACTICE_COPY.paragraphs.map((paragraph) => (
            <p key={paragraph} className="t-body">
              {paragraph}
            </p>
          ))}

          <PracticeFacts facts={PRACTICE_COPY.facts} />
        </div>
      </div>
    </section>
  );
}
