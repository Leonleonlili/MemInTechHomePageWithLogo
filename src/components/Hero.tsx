import { Link } from "react-router-dom";
import type { SiteCopy } from "../types";
import { ChipVisual } from "./ChipVisual";

interface HeroProps {
  copy: SiteCopy;
}

export function Hero({ copy }: HeroProps) {
  return (
    <section id="home" className="hero-section">
      <div className="section-inner hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">{copy.hero.eyebrow}</p>
          <h1 aria-label={copy.hero.title}>
            {copy.hero.titleLines.map((line) => (
              <span className="hero-title-line" key={line}>
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-subtitle">{copy.hero.subtitle}</p>

          <div className="hero-actions">
            <Link className="button-primary" to="/technology">
              {copy.hero.primaryCta}
            </Link>
            <Link className="button-secondary" to="/about">
              {copy.hero.secondaryCta}
            </Link>
          </div>

          <ul className="proof-list" aria-label="MemInTech proof points">
            {copy.hero.proofPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <ChipVisual />
      </div>
    </section>
  );
}
