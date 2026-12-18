import { test, expect } from "@playwright/test";

const ROUTES = [
  { path: "/", heading: "Software" },
  { path: "/approach", heading: "Great software" },
  { path: "/capabilities", heading: "One vision" },
  { path: "/work", heading: "From ideas" },
  { path: "/process", heading: "Every great" },
  { path: "/start-project", heading: "Every meaningful" },
  { path: "/privacy-policy", heading: "Your data" },
  { path: "/terms-and-conditions", heading: "The terms" },
];

for (const route of ROUTES) {
  test(`${route.path} renders with one H1 and no errors`, async ({ page }) => {
    const errors = [];
    const failed = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("requestfailed", (request) => failed.push(request.url()));

    await page.goto(route.path, { waitUntil: "load" });
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText(route.heading);

    expect(errors, `console errors on ${route.path}`).toEqual([]);
    expect(failed, `failed requests on ${route.path}`).toEqual([]);
  });
}

test("brand link navigates home from an internal page", async ({ page }) => {
  await page.goto("/approach", { waitUntil: "load" });
  await expect(page.locator("h1")).toContainText("Great software");
  await page.locator(".navbar__brand").click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("h1")).toContainText("Software");
});

test("desktop nav highlights the current route", async ({ page }) => {
  await page.goto("/work", { waitUntil: "load" });
  await expect(page.locator(".navbar__link--active")).toHaveCount(1);
  await expect(page.locator(".navbar__link--active")).toHaveText("Work");
});

test("language toggle switches document direction", async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });
  await page.locator(".lang-toggle").first().click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
});
