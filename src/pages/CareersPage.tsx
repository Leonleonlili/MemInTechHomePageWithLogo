import { DetailPage } from "../components/DetailPage";
import type { SiteCopy } from "../types";

interface CareersPageProps {
  copy: SiteCopy;
}

export function CareersPage({ copy }: CareersPageProps) {
  return (
    <DetailPage id="careers" tone="careers" section={copy.careers}>
      <div className="card-grid compact-grid">
        {copy.careers.items.map((item) => (
          <article className="info-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </DetailPage>
  );
}
