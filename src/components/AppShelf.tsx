import { useEffect, useRef, useState } from "react";
import { t } from "../i18n";
import { proApps } from "../content";
import "./shelf.css";

type Group = "sports" | "business" | "events" | "health";
type Filter = "all" | Group;

/** Which filter each store app sits under. */
const GROUP: Record<string, Group> = {
  "spark-entertainment": "sports",
  hpadel: "sports",
  "padbol-egypt": "sports",
  footfit: "sports",
  "smash-padel": "sports",
  "bullsports-club": "sports",
  aisu: "business",
  inspkt: "business",
  "spark-merchant": "business",
  "arab-steel-summit": "events",
  "egypt-international-boat-show": "events",
  riseup: "events",
  eventbeez: "events",
  "status-strong": "health",
  tamreena: "health",
};

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "sports", label: "Sports" },
  { id: "business", label: "Business" },
  { id: "events", label: "Events" },
  { id: "health", label: "Health" },
];

const countOf = (f: Filter) =>
  f === "all" ? proApps.length : proApps.filter((a) => GROUP[a.slug] === f).length;

/**
 * Coverflow shelf of the store apps: each card turns towards the middle as the
 * shelf scrolls, and links to that app's section further down the page.
 */
export function AppShelf() {
  const [filter, setFilter] = useState<Filter>("all");
  const track = useRef<HTMLDivElement>(null);
  const apps = proApps.filter((a) => filter === "all" || GROUP[a.slug] === filter);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    let raf = 0;
    const paint = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      const half = Math.max(1, box.width / 2);
      for (const card of Array.from(el.children) as HTMLElement[]) {
        const r = card.getBoundingClientRect();
        const d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / half));
        card.style.setProperty("--d", d.toFixed(3));
        card.style.setProperty("--ad", Math.abs(d).toFixed(3));
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    el.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [filter]);

  const nudge = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 230;
    el.scrollBy({ left: dir * (step + 20), behavior: still ? "auto" : "smooth" });
  };

  return (
    <section id="shelf" className="shelf" aria-labelledby="shelf-heading">
      <div className="shelf-head">
        <div>
          <h2 id="shelf-heading">{t("The shelf")}</h2>
          <p className="muted">
            {t("Store apps I built at Apes Solutions, Talento and Status Strong, as they look on the stores.")}
          </p>
        </div>
        <div className="shelf-arrows">
          <button type="button" aria-label={t("Scroll the shelf left")} onClick={() => nudge(-1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" className="is-main" aria-label={t("Scroll the shelf right")} onClick={() => nudge(1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="shelf-filters" role="group" aria-label={t("Filter apps")}>
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {t(f.label)} <span aria-hidden="true">{countOf(f.id)}</span>
          </button>
        ))}
      </div>

      <div className="shelf-track" ref={track}>
        {apps.map((a) => (
          <a
            key={a.slug}
            href={`#app-${a.slug}`}
            className="shelf-card"
            style={{ "--c-bg": a.colors.bg, "--c-accent": a.colors.accent } as React.CSSProperties}
          >
            <span className="shelf-shot">
              <img
                src={`/pro/${a.slug}-1.webp`}
                alt=""
                loading="lazy"
                decoding="async"
                width={438}
                height={952}
              />
            </span>
            <span className="shelf-name">
              <span className="shelf-dot" aria-hidden="true" />
              <bdi>{a.name}</bdi>
            </span>
            <span className="shelf-meta">
              {a.category.split(" · ")[0]} · {a.year}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
