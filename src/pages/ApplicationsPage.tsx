import { DetailPage } from "../components/DetailPage";
import type { SiteCopy } from "../types";

interface ApplicationsPageProps {
  copy: SiteCopy;
}

export function ApplicationsPage({ copy }: ApplicationsPageProps) {
  return (
    <DetailPage id="applications" tone="application" section={copy.applications}>
      <div className="card-grid">
        {copy.applications.items.map((item, index) => (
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
