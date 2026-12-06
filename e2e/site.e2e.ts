import { expect, test, type Page } from "@playwright/test";

/** Fails the test if the page logs an error or throws. */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  return errors;
}

test("the home page loads without errors", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: "Eyad Oraby" }),
  ).toBeVisible();
  await expect(page.getByText("Open to work").first()).toBeVisible();
  expect(errors).toEqual([]);
});

test("See all my apps opens Experience with the work history", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: /See all my apps/ }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Where I've worked" }),
  ).toBeVisible();
});

test("the command palette finds a page", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard shortcut");
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const search = page
    .getByRole("combobox")
    .or(page.getByRole("searchbox"))
    .first();
  await expect(search).toBeVisible();
  await search.fill("projects");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#projects$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Projects" }),
  ).toBeVisible();
});

test("Arabic switches the page to right to left", async ({ page }) => {
  await page.goto("/?lang=ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
});

test("Arabic pages fit the screen while sections slide in", async ({ page }) => {
  // Right to left, anything pushed past the left edge makes the page scroll sideways, and
  // phones zoom out to fit it. Checked before the sections below the fold have been revealed.
  for (const path of ["/?lang=ar", "/?lang=ar#off-duty"]) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `${path} is wider than the screen`).toBeLessThanOrEqual(0);
  }
});

test("the travel map marks 29 places", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/#off-duty/travelling");
  await expect(page.locator(".travel-map svg")).toBeVisible();
  await expect(page.locator(".stamp")).toHaveCount(29);
  await page.getByRole("button", { name: /^Africa/ }).click();
  await expect(page.locator(".stamp")).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("the garage switches cars and credits each photo", async ({ page }) => {
  await page.goto("/#off-duty/cars");
  const stage = page.locator(".showroom-label strong");
  await expect(stage).toHaveText("Golf R");
  await page.getByRole("tab", { name: /RS6 Avant/ }).click();
  await expect(stage).toHaveText("RS6 Avant");
  const credit = page.locator(".showroom-credit a").first();
  await expect(credit).toHaveAttribute("href", /commons\.wikimedia\.org/);
  await expect(page.locator(".showroom-photo")).toHaveJSProperty(
    "complete",
    true,
  );
});

test("launching before green is a red light", async ({ page }) => {
  await page.goto("/#off-duty/cars");
  await page.getByRole("button", { name: "Stage the car" }).click();
  await page.getByRole("button", { name: /Launch/ }).click();
  await expect(
    page.getByText("Red light: you jumped the start."),
  ).toBeVisible();
});

test("the coin cabinet explains it is empty", async ({ page }) => {
  await page.goto("/#off-duty/coins-and-banknotes");
  await expect(
    page.getByRole("heading", { name: "I built an app for it" }),
  ).toBeVisible();
  await expect(page.getByText(/Empty for now/)).toBeVisible();
});

test("the coin gallery maps the pieces and filters by country", async ({
  page,
}) => {
  await page.route("**/collection.json", (route) =>
    route.fulfill({
      json: {
        entries: [
          {
            id: "a",
            kind: "coin",
            country: "Egypt",
            denomination: "1 pound",
            year: "2019",
            era: "2000 onward",
            notes: "private note",
            numista: {
              id: 6286,
              title: "1 Pound - Tutankhamun",
              url: "https://en.numista.com/catalogue/pieces6286.html",
              reference: "KM# 940",
            },
          },
          {
            id: "b",
            kind: "banknote",
            country: "Egypt",
            denomination: "10 piastres",
            year: "1293 AH",
            era: "1800s",
          },
          {
            id: "c",
            kind: "banknote",
            country: "Spain",
            denomination: "100 pesetas",
            year: "1953",
            era: "1950 to 1999",
          },
        ],
      },
    }),
  );
  await page.goto("/#off-duty/coins-and-banknotes");
  const cabinet = page.locator(".cabinet");
  await expect(cabinet.locator("li")).toHaveCount(3);
  await expect(page.getByText("private note")).toHaveCount(0);
  await expect(
    cabinet.getByRole("link", { name: /Numista · KM# 940/ }),
  ).toHaveAttribute("href", /numista\.com\/catalogue\/pieces6286/);

  // Click Egypt on the map: only its pieces stay.
  await page.getByRole("button", { name: "Egypt: 2" }).click();
  await expect(cabinet.locator("li")).toHaveCount(2);
  await expect(cabinet.getByText("100 pesetas · Spain")).toHaveCount(0);

  // The country list does the same, and an era narrows it further.
  await page
    .getByRole("group", { name: "Filter by country" })
    .getByRole("button", { name: /All countries/ })
    .click();
  await page.getByRole("button", { name: "1950 to 1999" }).click();
  await expect(cabinet.locator("li")).toHaveCount(1);
  await expect(cabinet.getByText("100 pesetas · Spain")).toBeVisible();
});
