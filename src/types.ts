export type Locale = "zh" | "en";

export type RouteId =
  | "home"
  | "technology"
  | "products"
  | "applications"
  | "news"
  | "downloads"
  | "about"
  | "careers";

export type SectionId = RouteId;

export interface NavItem {
  id: RouteId;
  path: string;
  label: string;
}

export interface HeroCopy {
  eyebrow: string;
  title: string;
  titleLines: string[];
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  proofPoints: string[];
}

export interface SectionIntro {
  eyebrow: string;
  title: string;
  description: string;
}

export interface CardItem {
  title: string;
  description: string;
  meta?: string;
}

export interface NewsItem {
  date: string;
  title: string;
  summary: string;
}

export interface DownloadItem {
  title: string;
  description: string;
  status: string;
}

export interface SiteCopy {
  nav: Record<RouteId, string>;
  hero: HeroCopy;
  technology: SectionIntro & { items: CardItem[] };
  products: SectionIntro & { items: CardItem[] };
  applications: SectionIntro & { items: CardItem[] };
  news: SectionIntro & { items: NewsItem[] };
  downloads: SectionIntro & { items: DownloadItem[] };
  about: SectionIntro & { body: string };
  careers: SectionIntro & { items: CardItem[] };
  collaboration: {
    title: string;
    description: string;
    action: string;
  };
  footer: {
    tagline: string;
    copyright: string;
  };
}
