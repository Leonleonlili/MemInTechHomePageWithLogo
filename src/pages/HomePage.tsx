import { AboutCareers } from "../components/AboutCareers";
import { CardGrid } from "../components/CardGrid";
import { Hero } from "../components/Hero";
import { NewsDownloads } from "../components/NewsDownloads";
import type { SiteCopy } from "../types";

interface HomePageProps {
  copy: SiteCopy;
}

export function HomePage({ copy }: HomePageProps) {
  return (
    <>
      <Hero copy={copy} />
      <CardGrid id="technology-preview" tone="technical" section={copy.technology} />
      <CardGrid id="products-preview" tone="product" section={copy.products} />
      <CardGrid id="applications-preview" tone="application" section={copy.applications} />
      <NewsDownloads copy={copy} />
      <AboutCareers copy={copy} />
    </>
  );
}
