import { Link } from "react-router-dom";
import type { SiteCopy } from "../types";
import { SectionHeading } from "./SectionHeading";

interface AboutCareersProps {
  copy: SiteCopy;
}

export function AboutCareers({ copy }: AboutCareersProps) {
  return (
    <>
      <section id="about" className="content-section about-section">
        <div className="section-inner split-section">
          <SectionHeading
            eyebrow={copy.about.eyebrow}
            title={copy.about.title}
            description={copy.about.description}
          />
          <div className="statement-panel">
            <p>{copy.about.body}</p>
            <h3>{copy.collaboration.title}</h3>
            <p>{copy.collaboration.description}</p>
            <Link className="button-secondary" to="/about">
              {copy.collaboration.action}
            </Link>
          </div>
        </div>
      </section>

      <section id="careers" className="content-section careers-section">
        <div className="section-inner">
          <SectionHeading
            eyebrow={copy.careers.eyebrow}
            title={copy.careers.title}
            description={copy.careers.description}
          />
          <div className="card-grid compact-grid">
            {copy.careers.items.map((item) => (
              <article className="info-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
