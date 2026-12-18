import { test, expect } from "@playwright/test";

const VIEWPORTS = [
  { name: "small-mobile", width: 320, height: 640 },
  { name: "mobile", width: 375, height: 812 },
  { name: "large-mobile", width: 390, height: 844 },
  { name: "mobile-max", width: 430, height: 932 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "desktop", width: 1920, height: 1080 },
  { name: "ultrawide", width: 2560, height: 1080 },
];

const ROUTES = [
  "/",
  "/approach",
  "/capabilities",
  "/work",
  "/process",
  "/start-project",
  "/privacy-policy",
  "/terms-and-conditions",
];

for (const viewport of VIEWPORTS) {
  for (const route of ROUTES) {
    test(`${viewport.name} ${route} has no horizontal overflow`, async ({ browser }) => {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        isMobile: viewport.width <= 430,
        hasTouch: viewport.width <= 430,
      });
      const page = await context.newPage();
      await page.goto(route, { waitUntil: "load" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `overflow at ${viewport.name} on ${route}`).toBeLessThanOrEqual(1);
      await context.close();
    });
  }
}
