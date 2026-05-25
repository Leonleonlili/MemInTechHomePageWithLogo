import type { CardItem, SectionIntro } from "../types";
import { SectionHeading } from "./SectionHeading";

interface CardGridProps {
  id: string;
  tone: "technical" | "product" | "application";
  section: SectionIntro & { items: CardItem[] };
}

export function CardGrid({ id, tone, section }: CardGridProps) {
  return (
    <section id={id} className={`content-section ${tone}-section`}>
      <div className="section-inner">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <div className="card-grid">
          {section.items.map((item, index) => (
            <article className="info-card" key={item.title}>
              <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
              {item.meta ? <span className="card-meta">{item.meta}</span> : null}
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
