import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { navItems } from "../content";
import type { Locale, SiteCopy } from "../types";
import { BrandLogo } from "./BrandLogo";

interface HeaderProps {
  copy: SiteCopy;
  locale: Locale;
  mobileOpen: boolean;
  onToggleLocale: () => void;
  onToggleMobile: () => void;
  onCloseMobile: () => void;
}

function NavLinks({
  copy,
  onNavigate,
}: {
  copy: SiteCopy;
  onNavigate?: () => void;
}) {
  return (
    <>
      {navItems.map((item) => (
        <NavLink
          key={item.id}
          to={item.path}
          end={item.id === "home"}
          onClick={onNavigate}
          className={({ isActive }) => (isActive ? "is-active" : undefined)}
        >
          {copy.nav[item.id]}
        </NavLink>
      ))}
    </>
  );
}

export function Header({
  copy,
  locale,
  mobileOpen,
  onToggleLocale,
  onToggleMobile,
  onCloseMobile,
}: HeaderProps) {
  const switchLabel = locale === "zh" ? "Switch to English" : "切换到中文";

  return (
    <header className="site-header">
      <BrandLogo locale={locale} />

      <nav className="desktop-nav" aria-label={locale === "zh" ? "主导航" : "Primary navigation"}>
        <NavLinks copy={copy} />
      </nav>

      <div className="header-actions">
        <button
          className="language-button"
          type="button"
          onClick={onToggleLocale}
          aria-label={switchLabel}
        >
          {locale === "zh" ? "EN" : "中文"}
        </button>
        <button
          className="icon-button mobile-menu-button"
          type="button"
          aria-label={mobileOpen ? "关闭导航菜单" : "打开导航菜单"}
          onClick={onToggleMobile}
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen ? (
        <nav className="mobile-nav" aria-label={locale === "zh" ? "移动导航" : "Mobile navigation"}>
          <NavLinks copy={copy} onNavigate={onCloseMobile} />
        </nav>
      ) : null}
    </header>
  );
}
