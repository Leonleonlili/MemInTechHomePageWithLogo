import { Link } from "react-router-dom";
import { navItems } from "../content";
import type { Locale, SiteCopy } from "../types";
import { BrandLogo } from "./BrandLogo";

interface FooterProps {
  copy: SiteCopy;
  locale: Locale;
  onToggleLocale: () => void;
}

export function Footer({ copy, locale, onToggleLocale }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="section-inner footer-inner">
        <div>
          <BrandLogo className="footer-brand" locale={locale} />
          <p>{copy.footer.tagline}</p>
        </div>

        <nav aria-label={locale === "zh" ? "页脚导航" : "Footer navigation"}>
          {navItems.map((item) => (
            <Link key={item.id} to={item.path}>
              {copy.nav[item.id]}
            </Link>
          ))}
        </nav>

        <div className="footer-meta">
          <button className="language-button" type="button" onClick={onToggleLocale}>
            {locale === "zh" ? "EN" : "中文"}
          </button>
          <p>{copy.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
