import { describe, expect, it } from "vitest";
import { experience, hobbies, interests, metrics, proApps, principles, profile, projects, skills } from "../content";
import { filterCommands, holdProgress, parseHash, wrapIndex } from "../lib";
import { shotSources, thumbSrc } from "../components/Frame";

describe("content", () => {
  it("has the three views' content", () => {
    expect(profile.name).toBeTruthy();
    expect(experience.length).toBeGreaterThan(0);
    expect(principles.length).toBeGreaterThan(0);
    expect(skills.length).toBeGreaterThan(0);
    expect(projects.length).toBeGreaterThan(0);
    expect(hobbies.length).toBeGreaterThan(0);
    expect(interests.length).toBeGreaterThan(0);
    expect(metrics.every((m) => m.value > 0)).toBe(true);
  });

  it("uses unique, URL-safe slugs and safe links", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
    for (const link of projects.flatMap((p) => p.links)) {
      expect(link.href).toMatch(/^https:\/\//);
    }
    expect(profile.github).toMatch(/^https:\/\/github\.com\//);
    if (profile.email) expect(profile.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
  });

  it("gives every hobby and interest a unique slug and some detail", () => {
    const all = [...hobbies, ...interests];
    expect(new Set(all.map((p) => p.slug)).size).toBe(all.length);
    for (const p of all) {
      expect(p.tiles.length).toBeGreaterThan(0);
      expect(p.notes.length).toBeGreaterThan(0);
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("never shows a street address", () => {
    expect(profile.location).not.toMatch(/\d/);
  });

  it("points every screenshot at a real file with alt text", () => {
    const files = Object.keys(import.meta.glob("../../public/shots/*.webp")).map((f) =>
      f.replace("../../public", ""),
    );
    for (const shot of projects.flatMap((p) => p.shots)) {
      expect(files).toContain(shot.src);
      expect(shot.alt.length).toBeGreaterThan(10);
    }
  });

  it("has the smaller copies of every screenshot: phone or half size, and a thumbnail", () => {
    const files = Object.keys(import.meta.glob("../../public/shots/*.webp")).map((f) =>
      f.replace("../../public", ""),
    );
    for (const shot of projects.flatMap((p) => p.shots)) {
      const [small] = shotSources(shot).srcSet.split(" ");
      expect(files).toContain(small);
      expect(files).toContain(thumbSrc(shot));
    }
  });

  it("has an icon and every screenshot for each shipped app", () => {
    const files = Object.keys(import.meta.glob("../../public/pro/*.webp")).map((f) => f.replace("../../public", ""));
    expect(new Set(proApps.map((a) => a.slug)).size).toBe(proApps.length);
    for (const app of proApps) {
      expect(files).toContain(`/pro/${app.slug}-icon.webp`);
      for (let i = 1; i <= app.shots; i++) expect(files).toContain(`/pro/${app.slug}-${i}.webp`);
      for (const link of app.links) expect(link.href).toMatch(/^https:\/\/(apps\.apple\.com|play\.google\.com)\//);
      if (app.status === "Live") expect(app.links.length).toBeGreaterThan(0);
    }
    expect(experience[0].place).toContain("Apes Solutions");
  });

  it("never links the client's private site", () => {
    const hrefs = projects.flatMap((p) => p.links.map((l) => l.href));
    expect(hrefs.some((h) => h.includes("youssef"))).toBe(false);
  });

  it("keeps at least half of the projects mobile", () => {
    // Flutter is the headline skill; web products sit beside it, not over it.
    const mobile = projects.filter((p) => p.kind === "Mobile").length;
    expect(mobile).toBeGreaterThanOrEqual(projects.length / 2);
  });
});

describe("parseHash", () => {
  it("reads the view and an optional anchor", () => {
    expect(parseHash("")).toEqual({ view: "home", anchor: null });
    expect(parseHash("#work")).toEqual({ view: "work", anchor: null });
    expect(parseHash("#projects/mini-shop")).toEqual({ view: "projects", anchor: "mini-shop" });
    expect(parseHash("#/off-duty")).toEqual({ view: "off-duty", anchor: null });
  });

  it("falls back to home for unknown views", () => {
    expect(parseHash("#nope/mini-shop")).toEqual({ view: "home", anchor: null });
  });
});

describe("holdProgress", () => {
  it("clamps between 0 and 1", () => {
    expect(holdProgress(-5, 1000)).toBe(0);
    expect(holdProgress(500, 1000)).toBe(0.5);
    expect(holdProgress(5000, 1000)).toBe(1);
    expect(holdProgress(10, 0)).toBe(1);
  });
});

describe("wrapIndex", () => {
  it("wraps both ways", () => {
    expect(wrapIndex(3, 3)).toBe(0);
    expect(wrapIndex(-1, 3)).toBe(2);
    expect(wrapIndex(4, 0)).toBe(0);
  });
});

describe("filterCommands", () => {
  const commands = [
    { id: "1", label: "Projects", hint: "Case studies" },
    { id: "2", label: "Mini Shop", hint: "Project", keywords: "flutter bloc" },
    { id: "3", label: "Open GitHub", hint: "Link", keywords: "code" },
  ];

  it("returns everything for an empty query", () => {
    expect(filterCommands(commands, "  ")).toHaveLength(3);
  });

  it("matches every word across label, hint and keywords", () => {
    expect(filterCommands(commands, "flutter shop").map((c) => c.id)).toEqual(["2"]);
    expect(filterCommands(commands, "zzz")).toEqual([]);
  });

  it("ranks label prefixes first", () => {
    expect(filterCommands(commands, "pro").map((c) => c.id)).toEqual(["1", "2"]);
  });
});
