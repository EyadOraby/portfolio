import { useCallback, useEffect, useRef, useState } from "react";
import { t } from "../i18n";
import { proApps, projects } from "../content";
import "./layers.css";

/**
 * A scroll-driven stage: as the visitor scrolls, a phone walks through several apps. Each one
 * comes apart into the layers its screen is built from, goes back together, and flips to the
 * next. At the end, a picker takes any of the apps apart. Screens are the real store images,
 * cropped to the phone's screen, or the open-source apps' own screenshots.
 */

type Crop = readonly [number, number, number, number];
type Shot = { src: string; w: number; h: number; crop: Crop };
type Layer = { label?: string; how?: string; a: number; b: number };

const own = (name: string): Shot => ({ src: `/shots/${name}-390.webp`, w: 390, h: 844, crop: [0, 0, 1, 1] });
const store = (file: string, w: number, h: number, crop: Crop): Shot => ({ src: `/pro/${file}.webp`, w, h, crop });

/** One screen per app, with where the phone's screen sits in the store image (fractions). */
const SHOTS: Record<string, Shot> = {
  "rsvp-studio": own("rsvp-mobile"),
  collector: own("collector-home"),
  "makers-market": own("mm-home"),
  tabkha: own("tabkha-home"),
  sanad: own("sanad-home"),
  aisu: store("aisu-1", 438, 952, [0.1073, 0.1471, 0.8927, 0.9506]),
  "spark-entertainment": store("spark-entertainment-3", 420, 910, [0.165, 0.25, 0.845, 0.937]),
  "arab-steel-summit": store("arab-steel-summit-2", 436, 952, [0.158, 0.258, 0.837, 0.917]),
  "egypt-international-boat-show": store("egypt-international-boat-show-2", 420, 909, [0.175, 0.26, 0.834, 0.93]),
  inspkt: store("inspkt-3", 420, 909, [0.106, 0.3, 0.894, 1]),
  hpadel: store("hpadel-1", 420, 747, [0.144, 0.249, 0.852, 1]),
  "spark-merchant": store("spark-merchant-2", 420, 910, [0.144, 0.257, 0.845, 1]),
  riseup: store("riseup-2", 420, 747, [0.153, 0.243, 0.915, 1]),
  "padbol-egypt": store("padbol-egypt-2", 420, 910, [0.161, 0.27, 0.839, 0.915]),
  tamreena: store("tamreena-1", 420, 747, [0.269, 0.272, 0.731, 0.84]),
  footfit: store("footfit-2", 420, 909, [0.161, 0.262, 0.839, 0.915]),
  "bullsports-club": store("bullsports-club-2", 420, 909, [0.166, 0.268, 0.834, 0.936]),
  "smash-padel": store("smash-padel-1", 420, 747, [0.208, 0.298, 0.788, 0.877]),
  eventbeez: store("eventbeez-1", 420, 747, [0.087, 0.294, 0.917, 1]),
  "status-strong": store("status-strong-2", 442, 790, [0.252, 0.327, 0.752, 0.944]),
};

/** Apps the scroll walks through, with the layers each screen is built from. */
const FEATURED: { slug: string; eyebrow: string; title: string; note: string; layers: Layer[] }[] = [
  {
    slug: "aisu",
    eyebrow: "AISU · Arab Iron and Steel Union",
    title: "Every screen, built in layers.",
    note: "Flutter · built alongside the product and backend teams · Arabic right to left and English",
    layers: [
      { label: "App bar: notifications, profile, settings", how: "Flutter widgets that mirror for Arabic, right to left", a: 0, b: 0.11 },
      { label: "Featured stories carousel", how: "Industry news from the union, served by the backend team's API", a: 0.11, b: 0.37 },
      { label: "News feed, right to left in Arabic", how: "One layout for both languages: text, icons and swipes flip direction", a: 0.37, b: 0.73 },
      { label: "Partner banners", how: "Shown in Arabic and English from the same content", a: 0.73, b: 0.85 },
      { label: "Tab bar: five sections", how: "Steel prices with interactive charts, statistics, the Arab Steel Map, news and members", a: 0.85, b: 1 },
    ],
  },
  {
    slug: "sanad",
    eyebrow: "SANAD · open source",
    title: "Public services anyone can use.",
    note: "Flutter · Dart 3 · Material 3 · accessibility settings app-wide",
    layers: [
      { label: "App bar and accessibility menu", how: "Text size, high contrast, bold text and reduced motion apply to every screen", a: 0, b: 0.09 },
      { label: "What's new", how: "Material 3 cards drawn from one services catalog", a: 0.09, b: 0.34 },
      { label: "Service categories", how: "Government, medical and job services share the same catalog", a: 0.34, b: 0.62 },
      { label: "More services", how: "Bookings, requests and applications live in one store, each with a status to track", a: 0.62, b: 0.92 },
      { label: "Tab bar: home, government, medical, jobs, activity", how: "Staff move requests on from a responsive web portal", a: 0.92, b: 1 },
    ],
  },
  {
    slug: "makers-market",
    eyebrow: "The Maker's Market · open source",
    title: "A shop where every piece names its maker.",
    note: "Flutter · BLoC · Dio · Hive · CustomPainter · English and Arabic",
    layers: [
      { label: "Header and product search", how: "BLoC and Cubit over repositories; the catalogue comes from the site, then a cached copy, then a bundled one", a: 0, b: 0.2 },
      { label: "Meet the makers banner", how: "A brand of its own: clay, indigo and sand, Fraunces with Amiri for Arabic", a: 0.2, b: 0.43 },
      { label: "Craft filters", how: "Run on the local catalogue, so the shop opens offline", a: 0.43, b: 0.5 },
      { label: "Popular pieces, priced in pounds", how: "Product art drawn in code with CustomPainter, in one cut-paper style", a: 0.5, b: 0.92 },
      { label: "Tab bar: shop, wishlist, cart, orders", how: "Prices from one tested CartSummary; saved data behind a small KeyValueStore on Hive", a: 0.92, b: 1 },
    ],
  },
  {
    slug: "tabkha",
    eyebrow: "Tabkha · open source",
    title: "One food app for customers, kitchens and admins.",
    note: "Flutter · Riverpod · Firebase Auth · Hive · REST",
    layers: [
      { label: "Greeting and search", how: "One Flutter codebase with views for customers, restaurant kitchens and admins", a: 0, b: 0.27 },
      { label: "Live order tracker", how: "A Riverpod FoodStore holds restaurants, menus, orders and reviews", a: 0.27, b: 0.37 },
      { label: "Cuisine filters", how: "Data sits behind a storage interface, on Hive; sign-in through Firebase Auth", a: 0.37, b: 0.44 },
      { label: "Top rated near you", how: "Ratings and reviews come from the same FoodStore", a: 0.44, b: 0.92 },
      { label: "Tab bar: order, recipes, orders, account", how: "Admin consoles switch from a bottom bar on phones to a navigation rail on wide screens", a: 0.92, b: 1 },
    ],
  },
];

const GENERIC: Layer[] = [
  { a: 0, b: 0.12 },
  { a: 0.12, b: 0.36 },
  { a: 0.36, b: 0.64 },
  { a: 0.64, b: 0.88 },
  { a: 0.88, b: 1 },
];
const Z = [150, 105, 65, 35, 190];

/** Everything the picker offers: the open-source products first, then the store apps. */
const PICKS = [
  ...["rsvp-studio", "collector", "makers-market", "tabkha", "sanad"].flatMap((slug) => {
    const p = projects.find((x) => x.slug === slug);
    return p ? [{ slug, name: p.name, dot: p.accent }] : [];
  }),
  ...proApps.filter((a) => SHOTS[a.slug]).map((a) => ({ slug: a.slug, name: a.name, dot: a.colors.accent })),
];

const SCREEN_W = 260;
const INTRO = 0.06;
const OUTRO = 0.2;
const SEGS = FEATURED.length;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (a: number, b: number, x: number) => {
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};

/** Opens the stage's picker on one app: used by the "Take it apart" buttons further down. */
export function openLayers(slug: string) {
  window.dispatchEvent(new CustomEvent("layers:open", { detail: slug }));
}

function geometry(slug: string) {
  const s = SHOTS[slug] ?? SHOTS.aisu;
  const [x0, y0, x1, y1] = s.crop;
  const S = SCREEN_W / ((x1 - x0) * s.w);
  const SH = Math.round((y1 - y0) * s.h * S);
  return {
    src: s.src,
    SH,
    size: `${Math.round(s.w * S)}px ${Math.round(s.h * S)}px`,
    x: -Math.round(x0 * s.w * S),
    y: -Math.round(y0 * s.h * S),
  };
}

export function LayersStage() {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const shown = useRef(0);
  const raf = useRef(0);
  const [, setTick] = useState(0);
  const [box, setBox] = useState({ w: 600, h: 700 });
  const [reduced, setReduced] = useState(false);
  const [pick, setPick] = useState({ slug: "rsvp-studio", prev: "rsvp-studio", at: -1e9 });
  const [hover, setHover] = useState(-1);

  const pickAt = useRef(-1e9);

  // The phone follows the scroll with a little easing, and keeps animating through a pick.
  const kick = useCallback(() => {
    if (raf.current) return;
    const loop = () => {
      raf.current = 0;
      const d = target.current - shown.current;
      shown.current = Math.abs(d) < 0.0004 ? target.current : shown.current + d * 0.1;
      setTick((n) => n + 1);
      if (shown.current !== target.current || performance.now() - pickAt.current < 1900) {
        raf.current = requestAnimationFrame(loop);
      }
    };
    raf.current = requestAnimationFrame(loop);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener?.("change", onMq);
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      target.current = range > 0 ? clamp(-r.top / range) : 0;
      kick();
    };
    measure();
    shown.current = target.current;
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBox({ w: width, h: height });
    });
    if (stageRef.current) ro.observe(stageRef.current);
    return () => {
      mq.removeEventListener?.("change", onMq);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      ro.disconnect();
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [kick]);

  const choose = useCallback(
    (slug: string) => {
      setPick((p) => {
        if (p.slug === slug) return p;
        pickAt.current = performance.now();
        return { slug, prev: p.slug, at: pickAt.current };
      });
      setHover(-1);
      kick();
    },
    [kick],
  );

  // "Take it apart" elsewhere on the page: pick the app and scroll to the picker.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail;
      if (!SHOTS[slug]) return;
      choose(slug);
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      const top = window.scrollY + r.top + (reduced ? 0 : range * (1 - OUTRO * 0.25));
      window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    };
    window.addEventListener("layers:open", onOpen);
    return () => window.removeEventListener("layers:open", onOpen);
  }, [choose, reduced]);

  const p = reduced ? 1 : shown.current;
  const now = performance.now();
  const narrow = box.w < 520;

  // Where the scroll is: intro, one of the featured apps, or the picker.
  const span = 1 - INTRO - OUTRO;
  const segF = clamp((p - INTRO) / span) * SEGS;
  const idx = Math.min(SEGS - 1, Math.floor(segF));
  const s = segF - idx;
  const inOutro = p >= 1 - OUTRO;
  const arrive = clamp((p - (1 - OUTRO)) / (OUTRO * 0.6));

  let slug: string;
  let layers: Layer[];
  let e: number;
  let flip = 0;
  let active = -1;

  if (!inOutro) {
    const f = FEATURED[idx];
    slug = f.slug;
    layers = f.layers;
    e = p < INTRO ? 0 : smooth(0.16, 0.42, s) * (1 - smooth(0.66, 0.86, s));
    if (s > 0.86) flip = smooth(0.86, 1, s) * 90;
    else if (idx > 0 && s < 0.14) flip = -90 * (1 - smooth(0, 0.14, s));
    if (s >= 0.42 && s < 0.66) active = Math.min(4, Math.floor((s - 0.42) / 0.048));
  } else {
    const since = (now - pick.at) / 1000;
    const settle = reduced ? 0.8 : 0.9 * smooth(0.15, 1, arrive);
    flip = reduced ? 0 : -90 * (1 - smooth(0, 0.15, arrive));
    if (!reduced && since < 0.36) {
      slug = pick.prev;
      flip = 90 * smooth(0, 0.36, since);
      e = settle * (1 - smooth(0, 0.36, since));
    } else if (!reduced && since < 0.72) {
      slug = pick.slug;
      flip = -90 * (1 - smooth(0.36, 0.72, since));
      e = 0;
    } else {
      slug = pick.slug;
      e = !reduced && since < 1.75 ? settle * smooth(0.72, 1.7, since) : settle;
    }
    layers = FEATURED.find((x) => x.slug === slug)?.layers ?? GENERIC;
    active = hover;
  }

  const g = geometry(slug);
  const PW = SCREEN_W + 20;
  const PH = g.SH + 20;
  const fit = Math.min(1.12, (box.h * (narrow ? 0.9 : 0.84)) / PH, (box.w * (narrow ? 0.74 : 0.62)) / PW);
  const ry = (1 - e) * -14 + flip;
  const rx = e * (narrow ? 48 : 54);
  const rz = e * (narrow ? -24 : -38);
  const sc = fit * (1 - (narrow ? 0.2 : 0.12) * e);

  // Copy: one block per phase, faded by how close the scroll is to it.
  const half = (0.5 / SEGS) * span;
  const blockOp = (i: number) => 1 - smooth(half * 0.62, half * 0.98, Math.abs(p - (INTRO + (i + 0.5) / SEGS * span)));
  const ops = reduced
    ? [0, ...FEATURED.map(() => 0), 1]
    : [1 - smooth(0.02, INTRO, p), ...FEATURED.map((_, i) => (inOutro ? 0 : blockOp(i))), smooth(1 - OUTRO - 0.01, 1 - OUTRO + 0.04, p)];
  const phase = (i: number) => ({
    opacity: ops[i],
    transform: `translateY(${Math.round((1 - ops[i]) * 24)}px)`,
    pointerEvents: ops[i] > 0.5 ? ("auto" as const) : ("none" as const),
    visibility: ops[i] < 0.01 ? ("hidden" as const) : undefined,
  });
  const pickedName = PICKS.find((x) => x.slug === pick.slug)?.name ?? "";
  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const range = r.height - window.innerHeight;
    const at = i < SEGS ? INTRO + ((i + 0.52) / SEGS) * span : 1 - OUTRO * 0.25;
    window.scrollTo({ top: window.scrollY + r.top + range * at, behavior: "smooth" });
  };
  const step = inOutro ? SEGS : p < INTRO ? -1 : idx;

  return (
    <section
      ref={ref}
      className={`layers${reduced ? " is-still" : ""}`}
      style={{ height: reduced ? undefined : `${100 + SEGS * 140 + 140}vh` }}
      aria-labelledby="layers-title"
    >
      <div className="layers-sticky">
        <div className="layers-copy">
          <div className="layers-phase" style={phase(0)} aria-hidden={ops[0] < 0.5}>
            <p className="layers-eyebrow">{t("Under the hood")}</p>
            <h2 id="layers-title">{t("What goes into an app that ships?")}</h2>
            <p className="layers-lead">{t("Scroll, and the apps come apart, one after another.")}</p>
          </div>
          {FEATURED.map((f, i) => (
            <div key={f.slug} className="layers-phase" style={phase(i + 1)} aria-hidden={ops[i + 1] < 0.5}>
              <p className="layers-eyebrow">{t(f.eyebrow)}</p>
              <h3>{t(f.title)}</h3>
              <ol className="layers-legend">
                {f.layers.map((l, j) => (
                  <li key={l.label} className={i === idx && j === active ? "is-active" : undefined}>
                    <span>{String(j + 1).padStart(2, "0")}</span>
                    <span className="layers-item">
                      {t(l.label ?? "")}
                      {l.how ? <small>{t(l.how)}</small> : null}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="layers-note">{t(f.note)}</p>
            </div>
          ))}
          <div className="layers-phase layers-outro" style={phase(SEGS + 1)} aria-hidden={ops[SEGS + 1] < 0.5}>
            <p className="layers-eyebrow">{t("Every app, layer by layer")}</p>
            <h3>{t("Take any of them apart.")}</h3>
            <p className="layers-lead">
              {proApps.length} {t("store apps and five open-source products. Pick one.")}
            </p>
            <div className="layers-picks" role="group" aria-label={t("Apps to take apart")}>
              {PICKS.map((a) => (
                <button
                  key={a.slug}
                  type="button"
                  aria-pressed={pick.slug === a.slug}
                  onClick={() => choose(a.slug)}
                >
                  <span aria-hidden="true" style={{ background: a.dot }} />
                  <bdi>{a.name}</bdi>
                </button>
              ))}
            </div>
            {layers !== GENERIC && inOutro && (
              <ol className="layers-legend is-compact">
                {layers.map((l, j) => (
                  <li
                    key={l.label}
                    className={j === hover ? "is-active" : undefined}
                    onPointerEnter={() => setHover(j)}
                    onPointerLeave={() => setHover(-1)}
                  >
                    <span>{String(j + 1).padStart(2, "0")}</span>
                    <span className="layers-item">
                      {t(l.label ?? "")}
                      {l.how ? <small>{t(l.how)}</small> : null}
                    </span>
                  </li>
                ))}
              </ol>
            )}
            <div className="layers-actions">
              <a className="button" href="#work">
                {t("Where I built them")}
              </a>
              <a className="button button-ghost" href="#cv">
                {t("CV")}
              </a>
            </div>
          </div>
        </div>

        <div className="layers-stage" ref={stageRef}>
          <div className="layers-fit" style={{ width: PW * fit, height: PH * fit }} aria-hidden="true">
            <div
              className="layers-phone"
              style={{
                width: PW,
                height: PH,
                transform: `translate(-50%, -50%) scale(${sc.toFixed(4)}) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`,
              }}
            >
              {[-16, -13, -10, -7, -4].map((z, i) => (
                <div key={z} className="layers-edge" style={{ transform: `translateZ(${z}px)`, background: ["#07080b", "#111318", "#1a1d24", "#242832", "#2f3440"][i] }} />
              ))}
              <div className="layers-body">
                <div
                  className="layers-screen"
                  style={{
                    backgroundImage: `url(${g.src})`,
                    backgroundSize: g.size,
                    backgroundPosition: `${g.x}px ${g.y}px`,
                    opacity: 1 - 0.7 * e,
                  }}
                />
              </div>
              {layers.map((l, i) => {
                const top = Math.round(l.a * g.SH);
                const h = Math.round((l.b - l.a) * g.SH);
                const on = i === active;
                return (
                  <div
                    key={i}
                    className="layers-slice"
                    style={{
                      top: 10 + top,
                      height: h,
                      borderRadius: i === 0 ? "32px 32px 0 0" : i === layers.length - 1 ? "0 0 32px 32px" : 0,
                      transform: `translateZ(${Math.round(Z[i] * e)}px)${on ? " translateX(-10px)" : ""}`,
                      boxShadow: `0 0 0 1.5px rgba(142,162,255,${((on ? 1 : 0.5) * e).toFixed(2)}), 0 24px 40px rgba(0,0,0,${(0.45 * e).toFixed(2)})`,
                      backgroundImage: `url(${g.src})`,
                      backgroundSize: g.size,
                      backgroundPosition: `${g.x}px ${g.y - top}px`,
                    }}
                  />
                );
              })}
              {!narrow &&
                layers.map((l, i) => (
                  <span
                    key={`tag-${i}`}
                    className={`layers-tag${i === active ? " is-active" : ""}`}
                    style={{
                      top: 10 + Math.round(((l.a + l.b) / 2) * g.SH) - 12,
                      left: SCREEN_W + 28,
                      transform: `translateZ(${Math.round(Z[i] * e)}px)`,
                      opacity: e,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                ))}
            </div>
          </div>
          <p className="layers-caption" aria-hidden="true">
            {active >= 0 && (layers[active]?.how ?? layers[active]?.label)
              ? t((layers[active].how ?? layers[active].label) as string)
              : inOutro
                ? pickedName
                : ""}
          </p>
        </div>

        {!reduced && (
          <nav className="layers-steps" aria-label={t("Apps in this section")}>
            {FEATURED.map((f, i) => (
              <button key={f.slug} type="button" aria-current={step === i ? "step" : undefined} onClick={() => goTo(i)}>
                <bdi>{f.slug === "makers-market" ? "Maker's Market" : PICKS.find((x) => x.slug === f.slug)?.name}</bdi>
              </button>
            ))}
            <button type="button" aria-current={step === SEGS ? "step" : undefined} onClick={() => goTo(SEGS)}>
              {t("Any app")}
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
