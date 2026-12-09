import { expect, test, type Page } from "@playwright/test";

const noSideScroll = async (page: Page) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
};

test("homepage shows real data and reaches the dashboard", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText("Most likely score").first()).toBeVisible({ timeout: 15_000 });
  await noSideScroll(page);
  await page.getByRole("link", { name: "Open the dashboard" }).first().click();
  await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("every dashboard page loads with no side scroll", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const pages: [string, string][] = [
    ["/app", "Overview"], ["/app/matches", "Match Centre"], ["/app/players", "Player Lab"],
    ["/app/transfers", "Transfer Intelligence"],
    ["/app/models", "Model Performance"], ["/app/data", "Data Health"], ["/app/settings", "Settings"],
  ];
  for (const [path, title] of pages) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await page.waitForLoadState("networkidle");
    await noSideScroll(page);
  }
  expect(errors).toEqual([]);
});

test("a person can read a match prediction", async ({ page }) => {
  await page.goto("/app/matches");
  await page.locator("main li button").first().click();
  await expect(page.getByText(/Scoreline chances/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "How the model got here" })).toBeVisible();
  await page.getByRole("button", { name: /^Team strength/ }).click();
  await expect(page.getByRole("rowheader", { name: "Elo rating" })).toBeVisible();
  await expect(page.getByText(/^Step 2 of 7/)).toBeVisible();
});

test("a person can find a player and compare them", async ({ page }) => {
  await page.goto("/app/players");
  await page.getByLabel("Search by name").fill("Saka");
  await page.getByRole("button", { name: /Saka/ }).first().click();
  await expect(page.getByRole("heading", { name: /Saka/, level: 2 })).toBeVisible();
  await page.getByRole("button", { name: /^Compare with/ }).first().click();
  await expect(page.getByText("Main differences")).toBeVisible();
});


test("reduced motion keeps all the content", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ reducedMotion: "reduce", baseURL });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByText(/each one showing how it was worked out/)).toBeVisible();
  await expect(page.getByRole("heading", { name: /SEE THE GAME DIFFERENTLY/ })).toBeAttached();
  await expect(page.getByText("THE GAME HAS", { exact: true })).toBeVisible();
  await context.close();
});

test("the homepage ends in a goal", async ({ page }, info) => {
  test.skip(info.project.name === "phone", "same section, covered on desktop");
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("heading", { name: /SEE THE GAME DIFFERENTLY/ }).scrollIntoViewIfNeeded();
  await expect(page.getByRole("link", { name: "Open the dashboard" }).last()).toBeVisible({ timeout: 8000 });
});

test("missing routes end somewhere useful", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(page.getByRole("heading", { name: "Out of play" })).toBeVisible();
});

test("the ball rolls in from the homepage and follows the menu", async ({ page }, info) => {
  test.skip(info.project.name === "phone", "the side menu is desktop only");
  const centre = async (selector: string) => {
    const box = await page.locator(selector).first().boundingBox();
    return box ? box.y + box.height / 2 : NaN;
  };
  const ball = '[data-testid="nav-ball"]';
  await page.goto("/");
  await page.getByRole("link", { name: "Open the dashboard" }).first().click();
  await expect(page.locator(ball)).toBeVisible();
  await expect.poll(async () => Math.abs((await centre(ball)) - (await centre('nav[aria-label="Dashboard"] a[href$="/app"]')))).toBeLessThan(2);
  await page.getByRole("link", { name: "Transfer Intelligence" }).click();
  await expect.poll(async () => Math.abs((await centre(ball)) - (await centre('nav[aria-label="Dashboard"] a[href$="/transfers"]')))).toBeLessThan(2);
});

test("the table settles from last matchweek's order into today's", async ({ page }) => {
  await page.goto("/app");
  await expect(page.getByText(/Arrows show moves since/)).toBeVisible();
  const table = page.getByRole("table", { name: /League table/ });
  await table.scrollIntoViewIfNeeded(); // it plays once a reader reaches it
  await expect(table.getByText(/\d+ (up|down)$/).first()).toBeAttached();
  const positions = table.locator("tbody tr td:first-child");
  expect((await positions.allTextContents()).map(Number)).toEqual(Array.from({ length: await positions.count() }, (_, i) => i + 1));
});

test("on narrower screens the homepage ball runs down the touchline", async ({ page }, info) => {
  test.skip(info.project.name === "desktop", "wide screens use the passing line");
  await page.goto("/");
  const ball = page.getByTestId("touch-ball");
  // The sections below mount once the walk-out ends, so give it that long.
  await expect(ball).toBeAttached({ timeout: 15_000 });
  const top = async () => (await ball.boundingBox())?.y ?? NaN;
  await page.evaluate(() => window.scrollTo(0, 3000));
  await expect.poll(async () => Math.abs((await top()) - 0.7 * 740)).toBeLessThan(80);
  await page.evaluate(() => window.scrollTo(0, 6000));
  await expect.poll(async () => Math.abs((await top()) - 0.7 * 740)).toBeLessThan(80);
});

test("a player card flips to per 90 rankings", async ({ page }) => {
  await page.goto("/app/players");
  await page.getByLabel("Search by name").fill("Saka");
  await page.getByRole("button", { name: /Saka/ }).first().click();
  const card = page.getByRole("button", { name: /card\. Press to flip/ });
  await expect(card).toHaveAttribute("aria-pressed", "false");
  await card.press("Enter");
  await expect(card).toHaveAttribute("aria-pressed", "true");
});

test("a real player walks out of the pack, and another pack draws again", async ({ page }) => {
  await page.goto("/");
  const fact = page.getByText(/walked out of the \d+ players with the most minutes this season$/);
  await expect(fact).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole("heading", { level: 1, name: "The game has a data side." })).toBeVisible();
  const first = await fact.textContent();
  await page.getByRole("button", { name: "Open another pack" }).click();
  await expect(page.getByRole("button", { name: "Skip intro" })).toBeVisible();
  await page.getByRole("button", { name: "Skip intro" }).click();
  await expect.poll(() => fact.textContent(), { timeout: 10_000 }).not.toBe(first);
  await expect(page.getByLabel(/^Next fixtures: /)).toBeAttached();
});
