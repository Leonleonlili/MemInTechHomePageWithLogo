import { Link } from "react-router-dom";
import type { Locale } from "../types";

interface BrandLogoProps {
  className?: string;
  locale: Locale;
}

const logoAssets: Record<Locale, { alt: string; src: string }> = {
  zh: {
    alt: "MemInTech 梦忆科技 logo",
    src: "/assets/memintech-logo-zh.png",
  },
  en: {
    alt: "MemInTech logo",
    src: "/assets/memintech-logo-en.png",
  },
};

export function BrandLogo({ className = "", locale }: BrandLogoProps) {
  const logo = logoAssets[locale];
  const classes = ["brand-mark", className].filter(Boolean).join(" ");

  return (
    <Link className={classes} to="/" aria-label="MemInTech home">
      <img className="brand-logo-image" src={logo.src} alt={logo.alt} />
    </Link>
  );
}
