import type { SiteCopy } from "../types";
import { SectionHeading } from "./SectionHeading";

interface NewsDownloadsProps {
  copy: SiteCopy;
}

export function NewsDownloads({ copy }: NewsDownloadsProps) {
  return (
    <>
      <section id="news" className="content-section news-section">
        <div className="section-inner">
          <SectionHeading
            eyebrow={copy.news.eyebrow}
            title={copy.news.title}
            description={copy.news.description}
          />
          <div className="news-list">
            {copy.news.items.map((item) => (
              <article className="news-item" key={item.title}>
                <time>{item.date}</time>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="downloads" className="content-section downloads-section">
        <div className="section-inner split-section">
          <SectionHeading
            eyebrow={copy.downloads.eyebrow}
            title={copy.downloads.title}
            description={copy.downloads.description}
          />
          <div className="download-list">
            {copy.downloads.items.map((item) => (
              <article className="download-item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>{item.status}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
