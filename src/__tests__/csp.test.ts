import { describe, expect, it } from "vitest";
import indexHtml from "../../index.html?raw";
import vercelJson from "../../vercel.json?raw";

// The Content-Security-Policy in vercel.json allows inline code only by hash. If the inline
// script or the font loader's onload in index.html changes, its hash must change too, or the
// browser blocks it on the live site. This test keeps the two in step.
type Rule = { source: string; headers: { key: string; value: string }[] };
const csp = (JSON.parse(vercelJson).headers as Rule[])
  .flatMap((rule) => rule.headers)
  .find((header) => header.key === "Content-Security-Policy")!.value;

async function hashOf(code: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(code));
  const base64 = btoa(String.fromCharCode(...new Uint8Array(digest)));
  return `'sha256-${base64}'`;
}

describe("Content-Security-Policy", () => {
  it("allows every inline script in index.html by its hash", async () => {
    const scripts = [...indexHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    expect(scripts.length).toBeGreaterThan(0);
    for (const code of scripts) expect(csp).toContain(await hashOf(code));
  });

  it("allows every inline event handler in index.html by its hash", async () => {
    const handlers = new Set([...indexHtml.matchAll(/\son[a-z]+="([^"]*)"/g)].map((m) => m[1]));
    for (const code of handlers) expect(csp).toContain(await hashOf(code));
    if (handlers.size) expect(csp).toContain("'unsafe-hashes'");
  });

  it("does not allow arbitrary inline scripts or eval", () => {
    const scriptSrc = csp.split(";").find((d) => d.trim().startsWith("script-src"))!;
    expect(scriptSrc).not.toContain("'unsafe-inline'");
    expect(scriptSrc).not.toContain("'unsafe-eval'");
  });
});
