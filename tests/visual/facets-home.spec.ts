import { expect, test, type Page } from "@playwright/test";

// Runs against a build made with FACETS_HOMEPAGE=true
// (`bun run test:visual:facets`). The default build is covered by home.spec.ts.
test.skip(
  process.env.FACETS_HOMEPAGE !== "true",
  "facets homepage is only built with FACETS_HOMEPAGE=true",
);

const facetIds = [
  "dev",
  "codemonument",
  "freelancing",
  "business",
  "private",
] as const;

const homepageCases = [
  {
    path: "/de/",
    heading: /Ein Mensch\.\s*Fünf Facetten\./,
    cvHref: "/de/lebenslauf/",
    supportHref: "/de/support/",
    languageSwitchHref: "/en/",
  },
  {
    path: "/en/",
    heading: /One person\.\s*Five facets\./,
    cvHref: "/en/cv/",
    supportHref: "/en/support/",
    languageSwitchHref: "/de/",
  },
] as const;

const profileHrefs = [
  "https://github.com/bjesuiter",
  "https://www.npmjs.com/~bjesuiter",
  "https://bsky.app/profile/bjesuiter.de",
  "https://x.com/jesuiterb",
  "https://github.com/codemonument",
  "https://jsr.io/@codemonument",
  "https://consulting.jesuiter.com/",
  "https://www.linkedin.com/in/bjesuiter/",
  "https://www.xing.com/profile/Benjamin_Jesuiter/cv",
  "https://www.instagram.com/bjesuiterphotography/",
  "https://www.instagram.com/foodyprn.de/",
  "https://www.instagram.com/bjesuiter",
  "https://ko-fi.com/codemonument",
];

async function open(page: Page, path: string) {
  const response = await page.goto(path, { waitUntil: "load" });
  expect(response?.ok()).toBeTruthy();
  await page.evaluate(() => document.fonts.ready);
}

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
}

const isUntransformed = (transform: string) =>
  transform === "none" || transform === "matrix(1, 0, 0, 1, 0, 0)";

async function waitForScrollEnd(page: Page) {
  await page.waitForFunction(
    () =>
      new Promise<boolean>((resolve) => {
        const start = window.scrollY;
        setTimeout(() => resolve(window.scrollY === start), 150);
      }),
  );
}

/** Scrolls so the top edge of `#nextId` sits at `fraction` of the viewport. */
async function scrollNextStageTo(page: Page, nextId: string, fraction: number) {
  await page.evaluate(
    ([id, f]) => {
      const stage = document.getElementById(id as string)!;
      const top = stage.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: top - window.innerHeight * (f as number),
        behavior: "instant",
      });
    },
    [nextId, fraction] as const,
  );
  // Let scroll-driven animations sample the new position.
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => resolve(null))),
  );
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => resolve(null))),
  );
}

async function cardState(page: Page, id: string) {
  return page.evaluate((stageId) => {
    const stage = document.getElementById(stageId)!;
    const card = stage.querySelector<HTMLElement>(":scope > .card")!;
    const layout = stage.getBoundingClientRect(); // never transformed
    const height = layout.height;
    const viewportHeight = window.innerHeight;
    // The card is held from the moment it can no longer stay fully visible:
    // tall cards keep their bottom on the viewport bottom, short cards keep
    // their top on the viewport top. Either way the hold lasts
    // min(height, viewport) of scrolling.
    const holdSpan = Math.min(height, viewportHeight);
    const hold = Math.min(Math.max(holdSpan - layout.bottom, 0), holdSpan);
    return {
      bottom: card.getBoundingClientRect().bottom,
      expectedBottom: layout.bottom + hold,
      hold,
      transform: getComputedStyle(card).transform,
    };
  }, id);
}

async function topElementIsInside(
  page: Page,
  x: number,
  y: number,
  id: string,
) {
  return page.evaluate(
    ([px, py, stageId]) =>
      Boolean(
        document
          .elementFromPoint(px as number, py as number)
          ?.closest(`#${stageId}`),
      ),
    [x, y, id] as const,
  );
}

for (const homepage of homepageCases) {
  test.describe(`facets homepage ${homepage.path}`, () => {
    test.use({ reducedMotion: "reduce" });

    test("renders all facets with the existing links", async ({ page }) => {
      await open(page, homepage.path);

      await expect(page.getByRole("heading", { level: 1 }).first()).toHaveText(
        homepage.heading,
      );

      for (const id of facetIds) {
        await expect(page.locator(`section#${id}`)).toHaveCount(1);
        await expect(
          page.locator(`.bento a[href="#${id}"]`),
          `overview tile for ${id}`,
        ).toHaveCount(1);
      }

      for (const href of profileHrefs) {
        await expect(
          page.locator(`a[href="${href}"]`).first(),
          href,
        ).toBeAttached();
      }

      const nav = page.locator(".pill");
      await expect(nav.locator(`a[href="${homepage.cvHref}"]`)).toBeVisible();
      await expect(
        nav.locator(`a[href="${homepage.supportHref}"]`),
      ).toBeVisible();
      await expect(
        nav.locator(`a[href="${homepage.languageSwitchHref}"]`),
      ).toBeVisible();

      await expect(
        page.locator('[data-placeholder="phone-photo"]'),
      ).toBeVisible();
      await expect(page.locator("body")).not.toContainText(/Bühne/);

      await expectNoHorizontalOverflow(page);
    });
  });
}

test.describe("root path", () => {
  test.use({ locale: "de-DE", reducedMotion: "reduce" });

  test("renders the German facets homepage", async ({ page }) => {
    await open(page, "/");
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 }).first()).toHaveText(
      /Fünf Facetten/,
    );
  });
});

test.describe("fragment anchors", () => {
  for (const id of facetIds) {
    test(`direct entry on #${id} shows the facet heading`, async ({ page }) => {
      await open(page, `/de/#${id}`);
      await waitForScrollEnd(page);
      const heading = page.locator(`#${id}-title`);
      await expect(heading).toBeInViewport();

      // The stage top lands just below the nav pill (root scroll-padding-top).
      const stageTop = await page
        .locator(`section#${id}`)
        .evaluate((el) => el.getBoundingClientRect().top);
      expect(Math.abs(stageTop - 76)).toBeLessThanOrEqual(2);

      const box = (await heading.boundingBox())!;
      const navBox = (await page.locator(".pill").boundingBox())!;
      expect(box.y).toBeGreaterThanOrEqual(navBox.y + navBox.height);
      expect(
        await topElementIsInside(
          page,
          box.x + box.width / 2,
          box.y + box.height / 2,
          id,
        ),
        "heading is not covered by another stage",
      ).toBe(true);
    });
  }

  test("overview tiles jump to their facet", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, "/de/");
    await page.locator('.bento a[href="#business"]').click();
    await expect(page).toHaveURL(/#business$/);
    await expect(page.locator("html")).toHaveCSS(
      "scroll-snap-type",
      /^block(?: proximity)?$/,
    );
    await expect
      .poll(() =>
        page
          .locator("#business")
          .evaluate((el) => Math.abs(el.getBoundingClientRect().top - 76)),
      )
      .toBeLessThanOrEqual(2);
    await expect(page.locator("#business-title")).toBeInViewport();

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
    await expect(page.locator("html")).toHaveCSS("scroll-snap-type", "none");

    const wheelRunsNatively = await page
      .locator(".facets")
      .evaluate((el) =>
        el.dispatchEvent(
          new WheelEvent("wheel", { deltaY: 240, cancelable: true }),
        ),
      );
    expect(wheelRunsNatively).toBe(true);

    await page.locator('.bento a[href="#dev"]').click();
    await expect(page).toHaveURL(/#dev$/);
    await expect(page.locator("#dev-title")).toBeInViewport();
    await expect(page.locator("html")).not.toHaveClass(
      /facets-scroll-in-progress/,
    );
  });

  for (const id of ["cv", "support"]) {
    test(`overview brings the ${id} options into view`, async ({ page }) => {
      await open(page, "/de/");
      await page.locator(`.bento a[href="#${id}"]`).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id} h3`)).toBeInViewport();
    });
  }

  test("the side menu reaches every section from the bottom of the homepage", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, "/de/#cv-support");
    const menu = page.locator(".section-menu");
    const summary = menu.locator("summary");
    const compact = await summary.isVisible();
    if (compact) await summary.click();

    for (const id of ["home", ...facetIds, "cv-support"]) {
      await expect(menu.locator(`a[href="#${id}"]`)).toBeVisible();
    }

    await menu.locator('a[href="#codemonument"]').click();
    await expect(page).toHaveURL(/#codemonument$/);
    await expect(page.locator("#codemonument-title")).toBeInViewport();
    if (compact) await expect(menu).not.toHaveAttribute("open");
    if (compact) await summary.click();
    await menu.getByRole("link", { name: "Home" }).click();
    await expect(page).toHaveURL(/#home$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    if (compact) await summary.click();
    await expect(menu.locator('a[href="#home"]')).toHaveAttribute(
      "aria-current",
      "location",
    );
  });

  test("the side indicator follows scrolling between section anchors", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, "/de/#dev");
    const menu = page.locator(".section-menu");
    if (await menu.locator("summary").isVisible()) {
      await menu.locator("summary").click();
    }

    await expect(menu.locator('a[href="#dev"]')).toHaveAttribute(
      "aria-current",
      "location",
    );
    const readIndicator = () =>
      menu.locator("nav").evaluate((nav) => {
        const links = Array.from(
          nav.querySelectorAll<HTMLAnchorElement>("a[data-facet]"),
        );
        const center = (link: HTMLAnchorElement) =>
          link.offsetTop + link.offsetHeight / 2;
        return {
          marker: parseFloat(nav.style.getPropertyValue("--indicator-top")),
          first: center(links[0]),
          second: center(links[1]),
        };
      });
    const first = await readIndicator();
    expect(Math.abs(first.marker - first.first)).toBeLessThan(1);

    // Sample a point between two snap positions during a scroll.
    await page.addStyleTag({
      content: ":root { scroll-snap-type: none !important; }",
    });
    await page.evaluate(() => {
      const dev = document.getElementById("dev")!.getBoundingClientRect().top;
      const cm = document
        .getElementById("codemonument")!
        .getBoundingClientRect().top;
      const padding = parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      window.scrollBy({ top: (dev + cm) / 2 - padding, behavior: "instant" });
    });
    await expect
      .poll(async () => {
        const { marker, first, second } = await readIndicator();
        return Math.abs(marker - (first + second) / 2);
      })
      .toBeLessThan(1);
  });
});

test("scrolling near each facet snaps its top below the navigation", async ({
  page,
}) => {
  await open(page, "/de/");

  for (const id of [...facetIds, "cv-support"]) {
    const stage = page.locator(`#${id}`);
    await stage.evaluate((el) => {
      const padding = parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - padding - 24,
        behavior: "instant",
      });
    });
    await expect
      .poll(() =>
        stage.evaluate((el) => Math.abs(el.getBoundingClientRect().top - 76)),
      )
      .toBeLessThanOrEqual(2);
  }
});

for (const [first, next] of [
  ["dev", "codemonument"],
  ["private", "cv-support"],
] as const) {
  test(`a fast wheel gesture flicks between ${first} and ${next}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, `/de/#${first}`);
    await waitForScrollEnd(page);
    for (const [delta, target] of [
      [12, next],
      [-12, first],
    ] as const) {
      await page.locator(".facets").evaluate((el, deltaY) => {
        for (let step = 0; step < 3; step++) {
          el.dispatchEvent(
            new WheelEvent("wheel", { deltaY, cancelable: true }),
          );
        }
      }, delta);
      await expect
        .poll(() =>
          page
            .locator(`#${target}`)
            .evaluate((el) => Math.abs(el.getBoundingClientRect().top - 76)),
        )
        .toBeLessThanOrEqual(2);
    }
  });
}

test.describe("deck motion", () => {
  test("held card stays in place while the next stage swipes over it", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, "/de/");
    const supported = await page.evaluate(() =>
      CSS.supports("animation-timeline: view()"),
    );
    test.skip(!supported, "browser lacks scroll-driven animations");

    // Sample exact positions during a swipe, before the viewport can snap.
    await page.addStyleTag({
      content: ":root { scroll-snap-type: none !important; }",
    });

    const pairs = [
      ["dev", "codemonument"],
      ["codemonument", "freelancing"],
      ["freelancing", "business"],
      ["business", "private"],
    ] as const;

    for (const [heldId, nextId] of pairs) {
      // Before the held card exits it is untouched.
      await scrollNextStageTo(page, nextId, 1.6);
      const before = await cardState(page, heldId);
      expect(isUntransformed(before.transform), `${heldId} before exit`).toBe(
        true,
      );

      for (const fraction of [0.75, 0.5, 0.25]) {
        await scrollNextStageTo(page, nextId, fraction);
        const held = await cardState(page, heldId);
        expect(
          isUntransformed(held.transform),
          `${heldId} transform at ${fraction}`,
        ).toBe(held.hold === 0);
        expect(
          Math.abs(held.bottom - held.expectedBottom),
          `${heldId} is held in place at ${fraction}`,
        ).toBeLessThanOrEqual(2);

        // The incoming stage paints over the held card.
        const viewport = page.viewportSize()!;
        const y = viewport.height * (fraction + (1 - fraction) / 2);
        expect(
          await topElementIsInside(page, viewport.width / 2, y, nextId),
          `${nextId} is on top at ${fraction}`,
        ).toBe(true);
      }
    }
  });

  test("keyboard focus releases a held card", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, "/de/");
    const supported = await page.evaluate(() =>
      CSS.supports("animation-timeline: view()"),
    );
    test.skip(!supported, "browser lacks scroll-driven animations");

    await page.keyboard.press("Tab");
    const link = page.locator("#dev .app").last();
    await link.focus();
    await scrollNextStageTo(page, "codemonument", 0.5);
    const held = await cardState(page, "dev");
    expect(held.transform).toBe("none");

    await link.scrollIntoViewIfNeeded();
    const box = (await link.boundingBox())!;
    expect(
      await page.evaluate(
        ([x, y]) =>
          document.activeElement?.contains(
            document.elementFromPoint(x as number, y as number),
          ) ?? false,
        [box.x + box.width / 2, box.y + box.height / 2] as const,
      ),
      "focused link is not covered",
    ).toBe(true);
  });

  for (const mode of ["reduced-motion", "no-support-fallback"] as const) {
    test(`${mode}: stages overlap statically and nothing is hidden`, async ({
      page,
    }) => {
      await page.emulateMedia({
        reducedMotion: mode === "reduced-motion" ? "reduce" : "no-preference",
      });
      await open(page, "/de/");

      if (mode === "no-support-fallback") {
        // Emulate a browser without scroll-driven animations by dropping
        // every @supports block, which is where all motion lives.
        await page.evaluate(() => {
          for (const sheet of Array.from(document.styleSheets)) {
            let rules: CSSRuleList;
            try {
              rules = sheet.cssRules;
            } catch {
              continue;
            }
            for (let i = rules.length - 1; i >= 0; i--) {
              if (rules[i] instanceof CSSSupportsRule) sheet.deleteRule(i);
            }
          }
        });
      }

      await scrollNextStageTo(page, "codemonument", 0.5);
      const held = await cardState(page, "dev");
      expect(held.transform).toBe("none");

      const gap = await page.evaluate(() => {
        const dev = document.querySelector("#dev > .card")!;
        const next = document.querySelector("#codemonument > .card")!;
        return (
          dev.getBoundingClientRect().bottom - next.getBoundingClientRect().top
        );
      });
      // Only the rounded top edge of the next stage overlaps.
      expect(gap).toBeGreaterThan(0);
      expect(gap).toBeLessThanOrEqual(44);

      for (const id of facetIds) {
        const lastLink = page.locator(`#${id} a`).last();
        await lastLink.scrollIntoViewIfNeeded();
        const box = (await lastLink.boundingBox())!;
        expect(
          await topElementIsInside(
            page,
            box.x + box.width / 2,
            box.y + box.height / 2,
            id,
          ),
          `last link in ${id} is reachable`,
        ).toBe(true);
      }
      await expectNoHorizontalOverflow(page);
    });
  }
});
