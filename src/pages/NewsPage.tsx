import { DetailPage } from "../components/DetailPage";
import type { SiteCopy } from "../types";

interface NewsPageProps {
  copy: SiteCopy;
}

export function NewsPage({ copy }: NewsPageProps) {
  return (
    <DetailPage id="news" tone="news" section={copy.news}>
      <div className="news-list">
        {copy.news.items.map((item) => (
          <article className="news-item" key={item.title}>
            <time>{item.date}</time>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
          </article>
        ))}
      </div>
    </DetailPage>
  );
}
