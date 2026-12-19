import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { t } from "../i18n";
import "./live-demo.css";

const TABS = [
  {
    label: "Builder",
    shot: "rsvp-builder",
    alt: "RSVP Studio builder: design presets on the left, live preview on the right",
    phone: 0,
    title: "Design it live",
    text: "Five event templates and twelve design presets, with a live preview as you edit.",
    points: ["Presets like Timeless, Black tie and Gatsby", "Preview at desktop and phone size"],
  },
  {
    label: "Dashboard",
    shot: "rsvp-dashboard",
    alt: "Event dashboard with reply counts and recent responses",
    phone: 1,
    title: "Every reply, counted",
    text: "A dashboard per event: replies, headcount, and a share link with a QR code.",
    points: ["Kitchen summary of meals and dietary needs", "CSV export for the caterer"],
  },
  {
    label: "Guest list",
    shot: "rsvp-guest-list",
    alt: "Guest list with a private link for each guest",
    phone: 1,
    title: "Personal links",
    text: "Paste guests from a spreadsheet; each one gets a private link to reply or change their answer.",
    points: ["Response rate kept up to date", "No accounts needed for guests"],
  },
  {
    label: "Event page",
    shot: "rsvp-event-page",
    alt: "The invitation page guests see",
    phone: 0,
    title: "What guests see",
    text: "The invitation page in the chosen design, with RSVP and add to calendar.",
    points: ["Server-side validation shared by the form and the API", "160+ tests in CI, deployed on every merge"],
  },
];

const PHONE = [
  { src: "/shots/rsvp-mobile-390.webp", alt: "The invitation page on a phone" },
  { src: "/shots/rsvp-mobile-form-390.webp", alt: "The reply form on a phone" },
];

const STEP = 3600;

/**
 * RSVP Studio on a laptop and a phone. While it is on screen, a cursor moves
 * to the next tab and clicks it; picking a tab yourself stops the tour.
 */
export function LiveDemo() {
  const [tab, setTab] = useState(0);
  const [cursor, setCursor] = useState(0);
  const [clicking, setClicking] = useState(false);
  const [auto, setAuto] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [inView, setInView] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const playing = auto && inView;
  const cur = TABS[tab];

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The lid opens and the phone slides in as the stage scrolls into view.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--lid", "1");
      el.style.setProperty("--slide", "1");
      return;
    }
    let raf = 0;
    const paint = () => {
      raf = 0;
      const vh = window.innerHeight;
      const p = clamp((vh - el.getBoundingClientRect().top) / (vh * 0.75));
      el.style.setProperty("--lid", clamp((p - 0.1) / 0.6).toFixed(3));
      el.style.setProperty("--slide", clamp((p - 0.3) / 0.6).toFixed(3));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const next = (tab + 1) % TABS.length;
    const ids = [
      window.setTimeout(() => setClicking(false), 500),
      window.setTimeout(() => setCursor(next), STEP - 900),
      window.setTimeout(() => {
        setTab(next);
        setClicking(true);
      }, STEP),
    ];
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [playing, tab]);

  // Keep that tab in view on narrow screens, then put the cursor over it.
  useLayoutEffect(() => {
    const l0 = list.current;
    const b0 = l0?.children[cursor] as HTMLElement | undefined;
    if (l0 && b0) {
      const lr = l0.getBoundingClientRect();
      const br = b0.getBoundingClientRect();
      const off = br.left < lr.left ? br.left - lr.left : br.right > lr.right ? br.right - lr.right : 0;
      if (off) {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        l0.scrollBy({ left: off, behavior: still ? "auto" : "smooth" });
      }
    }
    const place = () => {
      const r = rail.current;
      const btn = list.current?.children[cursor] as HTMLElement | undefined;
      if (!r || !btn) return;
      const a = r.getBoundingClientRect();
      const b = btn.getBoundingClientRect();
      setPos({ x: b.left - a.left + b.width * 0.62, y: b.top - a.top + b.height * 0.55 });
    };
    place();
    const ro = new ResizeObserver(place);
    if (rail.current) ro.observe(rail.current);
    const l = list.current;
    l?.addEventListener("scroll", place, { passive: true });
    return () => {
      ro.disconnect();
      l?.removeEventListener("scroll", place);
    };
  }, [cursor]);

  const pick = (i: number) => {
    setTab(i);
    setCursor(i);
    setAuto(false);
  };

  return (
    <section ref={section} id="demo" className="demo" aria-labelledby="demo-heading">
      <div className="demo-head">
        <div>
          <p className="demo-eyebrow">{t("Live demo · RSVP Studio")}</p>
          <h2 id="demo-heading">{t("One product, on a laptop and a phone.")}</h2>
        </div>
        <button type="button" className="demo-toggle" onClick={() => setAuto((a) => !a)}>
          {auto ? t("Pause the demo") : t("Play the demo")}
        </button>
      </div>

      <div className="demo-rail" ref={rail}>
        <div className="demo-tabs" ref={list} role="group" aria-label={t("RSVP Studio screens")}>
          {TABS.map((x, i) => (
            <button key={x.label} type="button" aria-pressed={i === tab} onClick={() => pick(i)}>
              {t(x.label)}
            </button>
          ))}
        </div>
        {pos && (
          <span
            className={`demo-cursor${playing ? " is-on" : ""}`}
            style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
            aria-hidden="true"
          >
            {playing && clicking && <span className="demo-click" />}
            <svg width="28" height="28" viewBox="0 0 24 24">
              <path d="M4 2l15 11-6.5 1.2L16 21l-3 1.4-3.6-6.9L4 20z" />
            </svg>
          </span>
        )}
      </div>

      <div className="demo-body">
        <div className="demo-stage" ref={stage}>
          <div className="demo-laptop">
            <div className="demo-screen">
              {TABS.map((x, i) => (
                <img
                  key={x.shot}
                  src={`/shots/${x.shot}.webp`}
                  srcSet={`/shots/${x.shot}-640.webp 640w, /shots/${x.shot}.webp 1280w`}
                  sizes="(max-width: 900px) 92vw, 60vw"
                  alt={i === tab ? t(x.alt) : ""}
                  aria-hidden={i !== tab}
                  className={i === tab ? "is-on" : i < tab ? "is-before" : undefined}
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </div>
          <div className="demo-base" aria-hidden="true" />
          <div className="demo-phone">
            <div className="demo-phone-screen">
              {PHONE.map((p, i) => (
                <img
                  key={p.src}
                  src={p.src}
                  alt={i === cur.phone ? t(p.alt) : ""}
                  aria-hidden={i !== cur.phone}
                  className={i === cur.phone ? "is-on" : undefined}
                  width={390}
                  height={844}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="demo-copy" aria-live={auto ? "off" : "polite"}>
          <p className="demo-count">
            0{tab + 1} / 0{TABS.length}
          </p>
          <h3 key={tab}>{t(cur.title)}</h3>
          <p className="muted">{t(cur.text)}</p>
          <ul>
            {cur.points.map((p) => (
              <li key={p}>{t(p)}</li>
            ))}
          </ul>
          <div className="demo-actions">
            <a className="demo-open" href="https://wedding-rsvp-tau-five.vercel.app" target="_blank" rel="noopener noreferrer">
              {t("Open the live site")}
            </a>
            <a className="demo-more" href="#projects">
              {t("See other projects")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
