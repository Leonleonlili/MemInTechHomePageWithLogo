import { DetailPage } from "../components/DetailPage";
import type { SiteCopy } from "../types";

interface TechnologyPageProps {
  copy: SiteCopy;
}

export function TechnologyPage({ copy }: TechnologyPageProps) {
  return (
    <DetailPage id="technology" tone="technical" section={copy.technology}>
      <div className="card-grid">
        {copy.technology.items.map((item, index) => (
          <article className="info-card" key={item.title}>
            <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
            {item.meta ? <span className="card-meta">{item.meta}</span> : null}
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </DetailPage>
  );
}
