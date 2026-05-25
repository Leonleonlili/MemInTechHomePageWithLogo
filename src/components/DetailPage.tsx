import type { ReactNode } from "react";
import type { SectionIntro } from "../types";
import { SectionHeading } from "./SectionHeading";

interface DetailPageProps {
  id: string;
  tone: string;
  section: SectionIntro;
  children: ReactNode;
}

export function DetailPage({ id, tone, section, children }: DetailPageProps) {
  return (
    <div className={`detail-page ${tone}-detail`}>
      <section className={`page-hero ${tone}-page-hero`}>
        <div className="section-inner">
          <SectionHeading
            eyebrow={section.eyebrow}
            title={section.title}
            description={section.description}
          />
        </div>
      </section>

      <section id={id} className={`content-section detail-content ${tone}-section`}>
        <div className="section-inner">{children}</div>
      </section>
    </div>
  );
}
