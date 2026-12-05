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
    // Scroll through like a visitor, so scroll-triggered sections and counters play, and keep a
    // picture of each screenful.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    const step = Math.round((page.viewportSize()?.height ?? 900) * 0.9);
    let index = 0;
    for (let y = step; y < height && index < 40; y += step) {
      await page.mouse.wheel(0, step);
      await page.waitForTimeout(700);
      index += 1;
      await page.screenshot({
        path: `screens/${info.project.name}-${name}-${String(index).padStart(2, "0")}.png`,
      });
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    if (overflow > 0) console.log(`${info.project.name} ${name}: ${overflow}px wider than the screen`);
  });
}
