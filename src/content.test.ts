import { navItems, sectionIds, siteCopy } from "./content";
import styles from "./styles.css?inline";

describe("site content", () => {
  it("provides the approved navigation structure", () => {
    expect(navItems.map((item) => item.id)).toEqual([
      "home",
      "technology",
      "products",
      "applications",
      "news",
      "downloads",
      "about",
      "careers",
    ]);
  });

  it("provides independent route paths for every navigation item", () => {
    expect(navItems.map((item) => [item.id, (item as { path?: string }).path])).toEqual([
      ["home", "/"],
      ["technology", "/technology"],
      ["products", "/products"],
      ["applications", "/applications"],
      ["news", "/news"],
      ["downloads", "/downloads"],
      ["about", "/about"],
      ["careers", "/careers"],
    ]);
  });

  it("provides Chinese and English copy for the hero", () => {
    expect(siteCopy.zh.hero.title).toContain("未来存算一体的核心引领者");
    expect(siteCopy.en.hero.title).toContain("Future Compute-in-Memory");
  });

  it("keeps the three approved application fields", () => {
    expect(siteCopy.zh.applications.items.map((item) => item.title)).toEqual([
      "智能安防",
      "边缘 AI",
      "具身智能",
    ]);
  });

  it("avoids unverified factual claims", () => {
    const allCopy = JSON.stringify(siteCopy);
    const bannedClaims = [
      "量产",
      "客户案例",
      "融资",
      "专利数量",
      "tape-out",
      "mass production",
      "funding",
      "patent count",
      "customer case",
    ];

    for (const claim of bannedClaims) {
      expect(allCopy.toLowerCase()).not.toContain(claim.toLowerCase());
    }
  });

  it("uses all declared section ids in navigation", () => {
    expect(new Set(navItems.map((item) => item.id))).toEqual(new Set(sectionIds));
  });

  it("uses a blue and white brand styling system", () => {
    expect(styles).toContain("--brand-blue:");
    expect(styles).toContain("--brand-cyan:");
    expect(styles).toContain("--surface: #ffffff");
    expect(styles).not.toContain("--gold:");
    expect(styles).not.toContain("--oxide:");
    expect(styles).not.toContain("#d88a21");
    expect(styles).not.toContain("#b85f2a");
    expect(styles).not.toContain("#d96f1f");
  });

  it("keeps the mobile navigation panel opaque over page content", () => {
    const mobileNavBlock = styles.match(/\.mobile-nav\s*\{[^}]*\}/)?.[0] ?? "";

    expect(mobileNavBlock).toContain("background: #ffffff;");
  });
});
