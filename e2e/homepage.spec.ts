import { expect, test } from "@playwright/test";

test("desktop homepage renders, switches language, and navigates to route pages", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("desktop"), "desktop-only coverage");

  await page.goto("/");

  await expect(page.getByRole("heading", { name: /未来存算一体的核心引领者/ })).toBeVisible();
  await expect(
    page.getByRole("img", { name: "compute-in-memory chip architecture visual" }),
  ).toBeVisible();

  await page.getByRole("button", { name: /Switch to English/i }).first().click();
  await expect(page.getByRole("heading", { name: /Future Compute-in-Memory/i })).toBeVisible();

  await page.getByRole("link", { name: "Technology" }).first().click();
  await expect(page).toHaveURL(/\/technology$/);
  await expect(page.getByRole("heading", { name: /Architecture innovation/ })).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  expect(hasHorizontalOverflow).toBe(false);
});

test("direct technology route renders as an independent page", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("desktop"), "desktop-only coverage");

  await page.goto("/technology");

  await expect(
    page.getByRole("heading", { name: "以架构创新突破智能计算能效边界" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "围绕存算一体芯片构建产品平台" }),
  ).toHaveCount(0);
});

test("mobile navigation opens and reaches application route", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("mobile"), "mobile-only coverage");

  await page.goto("/");

  await page.getByRole("button", { name: "打开导航菜单" }).click();
  const mobileNav = page.getByRole("navigation", { name: "移动导航" });
  await expect(mobileNav).toBeVisible();

  await mobileNav.getByRole("link", { name: "应用领域" }).click();
  await expect(page).toHaveURL(/\/applications$/);
  await expect(page.getByRole("heading", { name: "面向高价值智能场景的计算底座" })).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  expect(hasHorizontalOverflow).toBe(false);
});
