import { Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

type EducationItem = {
  period: string;
  year: string;
  degree: string;
  institution: string;
  location?: string;
  notes: readonly string[];
};

export function EducationSection({ items }: { items: readonly EducationItem[] }) {
  return (
    <section id="education" className="section-shell section-space">
      <Reveal variant="soft">
        <SectionHeading
          eyebrow="Education"
          title="Where the foundations were set"
          description="An engineering degree in computer science, built on a preparatory cycle for engineering schools and a mathematics baccalaureate"
        />
      </Reveal>

      <ol className="education-timeline">
        {items.map((item, index) => (
          <li key={`${item.institution}-${item.period}`} className="education-entry">
            <Reveal delay={index * 0.09} variant="fade-up">
              <div className="education-row">
                <p className="education-period">{item.period}</p>
                <div className="education-body">
                  <span className="education-year" aria-hidden="true">{item.year}</span>
                  <p className="education-institution">{item.institution}</p>
                  {item.location ? <p className="education-location">{item.location}</p> : null}
                  <h3 className="education-degree">{item.degree}</h3>
                  {item.notes.length ? (
                    <ul className="education-notes">
                      {item.notes.map(note => (
                        <li key={note}><Check className="size-3 shrink-0" aria-hidden="true" />{note}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
