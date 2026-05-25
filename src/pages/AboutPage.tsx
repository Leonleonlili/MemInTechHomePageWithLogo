import { Link } from "react-router-dom";
import { DetailPage } from "../components/DetailPage";
import type { SiteCopy } from "../types";

interface AboutPageProps {
  copy: SiteCopy;
}

export function AboutPage({ copy }: AboutPageProps) {
  return (
    <DetailPage id="about" tone="about" section={copy.about}>
      <div className="statement-panel">
        <p>{copy.about.body}</p>
        <h3>{copy.collaboration.title}</h3>
        <p>{copy.collaboration.description}</p>
        <Link className="button-secondary" to="/">
          {copy.collaboration.action}
        </Link>
      </div>
    </DetailPage>
  );
}
