# MemInTech Routing Bright Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the MemInTech site from a dark single-page anchor homepage into a brighter multi-page site with route-based navigation.

**Architecture:** Keep the Vite React app as a single deployable SPA, add React Router for independent public URLs, and share bilingual copy, header, footer, and section components across all pages. Homepage becomes a hero plus previews; detail routes render their own full-page content and can be opened directly at `/technology`, `/products`, `/applications`, `/news`, `/downloads`, `/about`, and `/careers`.

**Tech Stack:** React 18, TypeScript, Vite, React Router, Vitest, Testing Library, Playwright on Microsoft Edge.

---

## File Structure

- Modify `package.json` and `package-lock.json`: add `react-router-dom`.
- Modify `src/types.ts`: rename route semantics from `SectionId` to `RouteId`, add route paths.
- Modify `src/content.ts`: expose `routeIds`, `routePaths`, and `navItems` with URL paths instead of hash anchors.
- Modify `src/App.tsx`: keep shared shell and configure route pages.
- Modify `src/main.tsx`: wrap the app in `BrowserRouter`.
- Modify `src/components/Header.tsx`: replace hash links with route links.
- Modify `src/components/Footer.tsx`: replace footer hash links with route links.
- Modify `src/components/Hero.tsx`: point CTAs to `/technology` and `/about`.
- Create `src/pages/HomePage.tsx` and one page per navigation route.
- Create `public/_redirects`: static hosting fallback `/* /index.html 200`.
- Modify `src/App.test.tsx`, `src/content.test.ts`, and `e2e/homepage.spec.ts`.
- Modify `src/styles.css`: brighten the site visual system while keeping footer and nav dark.

---

### Task 1: Add Route Metadata Tests

**Files:**
- Modify: `src/content.test.ts`
- Modify: `src/content.ts`
- Modify: `src/types.ts`

- [ ] **Step 1: Write the failing test**

Add assertions that navigation items expose route paths:

```ts
expect(navItems.map((item) => [item.id, item.path])).toEqual([
  ["home", "/"],
  ["technology", "/technology"],
  ["products", "/products"],
  ["applications", "/applications"],
  ["news", "/news"],
  ["downloads", "/downloads"],
  ["about", "/about"],
  ["careers", "/careers"],
]);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test:run -- src/content.test.ts`

Expected: FAIL because `path` does not exist on `NavItem`.

- [ ] **Step 3: Implement route metadata**

Update `src/types.ts` with `RouteId` and `NavItem.path`; update `src/content.ts` to export `routeIds`, `routePaths`, and path-backed `navItems`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test:run -- src/content.test.ts`

Expected: PASS.

- [ ] **Step 5: Commit**

Run:

```bash
git add src/content.ts src/content.test.ts src/types.ts docs/superpowers/plans/2026-05-25-memintech-routing-bright-theme.md
git commit -m "feat: add route metadata"
```

---

### Task 2: Add Route Rendering Tests And Implementation

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/App.tsx`
- Modify: `src/main.tsx`
- Modify: `src/components/Header.tsx`
- Modify: `src/components/Footer.tsx`
- Modify: `src/components/Hero.tsx`
- Create: `src/pages/HomePage.tsx`
- Create: `src/pages/TechnologyPage.tsx`
- Create: `src/pages/ProductsPage.tsx`
- Create: `src/pages/ApplicationsPage.tsx`
- Create: `src/pages/NewsPage.tsx`
- Create: `src/pages/DownloadsPage.tsx`
- Create: `src/pages/AboutPage.tsx`
- Create: `src/pages/CareersPage.tsx`
- Create: `public/_redirects`

- [ ] **Step 1: Write failing route tests**

Use `MemoryRouter` and assert direct `/technology` renders only the technology page, nav links point to paths, and hero CTAs use `/technology` and `/about`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test:run -- src/App.test.tsx`

Expected: FAIL because the app still uses hash links and one-page rendering.

- [ ] **Step 3: Implement routing**

Add `react-router-dom`, wrap `App` with `BrowserRouter` in `src/main.tsx`, render route pages in `App`, and update shared links to route paths.

- [ ] **Step 4: Add hosting fallback**

Create `public/_redirects`:

```txt
/* /index.html 200
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm run test:run -- src/App.test.tsx`

Expected: PASS.

- [ ] **Step 6: Commit**

Run:

```bash
git add package.json package-lock.json public/_redirects src/App.tsx src/App.test.tsx src/main.tsx src/components src/pages
git commit -m "feat: add independent route pages"
```

---

### Task 3: Add Browser Route Coverage

**Files:**
- Modify: `e2e/homepage.spec.ts`

- [ ] **Step 1: Update Playwright checks**

Replace scroll-to-section assertions with URL route assertions and add direct deep-link coverage for `/technology`.

- [ ] **Step 2: Run e2e**

Run: `npm run test:e2e`

Expected after Task 2: PASS.

- [ ] **Step 3: Commit**

Run:

```bash
git add e2e/homepage.spec.ts
git commit -m "test: cover route navigation"
```

---

### Task 4: Brighten The Visual System

**Files:**
- Modify: `src/styles.css`
- Modify: `src/App.test.tsx`

- [ ] **Step 1: Add a structural style regression test**

Assert route detail pages include `.page-hero` and `.detail-page`.

- [ ] **Step 2: Run test to verify it fails if classes are missing**

Run: `npm run test:run -- src/App.test.tsx`

Expected: FAIL until page classes exist.

- [ ] **Step 3: Implement brighter styling**

Revise CSS so body/background and content sections are warm light neutrals, header/footer stay dark, hero uses amber/copper light, cards are light panels with dark text, and mobile remains overflow-free.

- [ ] **Step 4: Run unit tests**

Run: `npm run test:run`

Expected: PASS.

- [ ] **Step 5: Commit**

Run:

```bash
git add src/App.test.tsx src/styles.css src/pages
git commit -m "style: brighten MemInTech site"
```

---

### Task 5: Final Verification

**Files:**
- No source edits expected.

- [ ] **Step 1: Run unit tests**

Run: `npm run test:run`

Expected: all Vitest files pass.

- [ ] **Step 2: Run production build**

Run: `npm run build`

Expected: TypeScript build and Vite production build exit 0.

- [ ] **Step 3: Run browser verification**

Run: `npm run test:e2e`

Expected: desktop and mobile Edge projects pass.

- [ ] **Step 4: Inspect git state**

Run: `git status --short`

Expected: clean after commits.
