import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

// Baselines show the default homepage; the opt-in facets homepage
// (FACETS_HOMEPAGE=true) is covered by facets-home.spec.ts.
test.skip(
  process.env.FACETS_HOMEPAGE === "true",
  "default homepage is not built with FACETS_HOMEPAGE=true",
);

const homepageCases = [
  { name: "de-homepage", path: "/de/" },
  { name: "en-homepage", path: "/en/" },
] as const;

for (const homepage of homepageCases) {
  test(`${homepage.name} matches the approved baseline`, async ({ page }) => {
    const response = await page.goto(homepage.path, { waitUntil: "load" });

    expect(response).not.toBeNull();
    expect(response?.ok()).toBeTruthy();

    await expect(page).toHaveURL(new RegExp(`${escapeRegex(homepage.path)}$`));
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    const navigation = page.getByRole("navigation").first();
    const portrait = page.locator("main img").first();
    await expect(navigation).toBeVisible();
    await expect(portrait).toBeVisible();
    const navigationBox = (await navigation.boundingBox())!;
    const portraitBox = (await portrait.boundingBox())!;
    expect(navigationBox.y + navigationBox.height).toBeLessThanOrEqual(
      portraitBox.y,
    );

    await expect(page).toHaveScreenshot(`${homepage.name}.png`, {
      fullPage: true,
    });
  });
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
