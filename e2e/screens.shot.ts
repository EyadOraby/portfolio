import { test } from "@playwright/test";

// Full-page pictures of every view, for design reviews. Run by the "Screens" workflow; not part
// of the browser tests (they match *.e2e.ts).
const views = [
  ["home", "/"],
  ["home-ar", "/?lang=ar"],
  ["work", "/#work"],
  ["projects", "/#projects"],
  ["project-dojo-desk", "/#projects/dojo-desk"],
  ["project-makers-market", "/#projects/makers-market"],
  ["cv", "/#cv"],
  ["off-duty", "/#off-duty"],
] as const;

test.use({ reducedMotion: "no-preference" });

for (const [name, path] of views) {
  test(name, async ({ page }, info) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `screens/${info.project.name}-${name}.png` });
    await page.screenshot({ path: `screens/${info.project.name}-${name}-full.png`, fullPage: true });
  });
}
