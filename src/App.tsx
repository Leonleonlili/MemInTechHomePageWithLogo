import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Navigate, Route, Routes } from "react-router-dom";
import { siteCopy } from "./content";
import { AboutPage } from "./pages/AboutPage";
import { ApplicationsPage } from "./pages/ApplicationsPage";
import { CareersPage } from "./pages/CareersPage";
import { DownloadsPage } from "./pages/DownloadsPage";
import { HomePage } from "./pages/HomePage";
import { NewsPage } from "./pages/NewsPage";
import { ProductsPage } from "./pages/ProductsPage";
import { TechnologyPage } from "./pages/TechnologyPage";
import type { Locale } from "./types";
import "./styles.css";

export default function App() {
  const [locale, setLocale] = useState<Locale>("zh");
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = siteCopy[locale];

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  return (
    <div className="app-shell">
      <Header
        copy={copy}
        locale={locale}
        mobileOpen={mobileOpen}
        onToggleLocale={() => setLocale((current) => (current === "zh" ? "en" : "zh"))}
        onToggleMobile={() => setMobileOpen((open) => !open)}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <main>
        <Routes>
          <Route path="/" element={<HomePage copy={copy} />} />
          <Route path="/technology" element={<TechnologyPage copy={copy} />} />
          <Route path="/products" element={<ProductsPage copy={copy} />} />
          <Route path="/applications" element={<ApplicationsPage copy={copy} />} />
          <Route path="/news" element={<NewsPage copy={copy} />} />
          <Route path="/downloads" element={<DownloadsPage copy={copy} />} />
          <Route path="/about" element={<AboutPage copy={copy} />} />
          <Route path="/careers" element={<CareersPage copy={copy} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer
        copy={copy}
        locale={locale}
        onToggleLocale={() => setLocale((current) => (current === "zh" ? "en" : "zh"))}
      />
    </div>
  );
}
