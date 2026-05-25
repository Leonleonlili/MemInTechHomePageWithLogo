import { DetailPage } from "../components/DetailPage";
import type { SiteCopy } from "../types";

interface DownloadsPageProps {
  copy: SiteCopy;
}

export function DownloadsPage({ copy }: DownloadsPageProps) {
  return (
    <DetailPage id="downloads" tone="downloads" section={copy.downloads}>
      <div className="download-list">
        {copy.downloads.items.map((item) => (
          <article className="download-item" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span>{item.status}</span>
          </article>
        ))}
      </div>
    </DetailPage>
  );
}
