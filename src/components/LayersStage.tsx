import { useEffect, useRef, useState } from "react";
import { t } from "../i18n";
import { proApps } from "../content";
import "./layers.css";

/**
 * A scroll-driven stage: as the visitor scrolls, the AISU app's home screen comes apart into the
 * layers it is built from (app bar, stories, news feed, banners, tab bar), then goes back
 * together. Uses the real App Store screenshot, cropped to the phone's screen.
 */

const SHOT = "/pro/aisu-1.webp";
// The store image is 438 × 952 with the phone's screen at x 47–391, y 140–905.
const IMG = { w: 438, h: 952, x: 47, y: 140, sw: 344, sh: 765 };
const SCREEN_W = 260;
const S = SCREEN_W / IMG.sw;
const SCREEN_H = Math.round(IMG.sh * S);
const BG = {
  size: `${Math.round(IMG.w * S)}px ${Math.round(IMG.h * S)}px`,
  x: -Math.round(IMG.x * S),
  y: -Math.round(IMG.y * S),
};

const LAYERS = [
  { label: "App bar: notifications, profile, settings", a: 0, b: 0.11, z: 150 },
  { label: "Featured stories carousel", a: 0.11, b: 0.37, z: 105 },
  { label: "News feed, right to left in Arabic", a: 0.37, b: 0.73, z: 65 },
  { label: "Partner banners", a: 0.73, b: 0.85, z: 35 },
  { label: "Tab bar: five sections", a: 0.85, b: 1, z: 190 },
];

const smooth = (a: number, b: number, x: number) => {
  const k = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

function useStage() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const [fit, setFit] = useState(1);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener?.("change", onMq);

    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      const next = range > 0 ? Math.max(0, Math.min(1, -r.top / range)) : 0;
      setP(Math.round(next * 400) / 400);
      const phone = window.innerWidth < 900;
      setFit(Math.min(1, (window.innerHeight * (phone ? 0.5 : 0.82)) / 640, phone ? (window.innerWidth - 40) / 380 : 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      mq.removeEventListener?.("change", onMq);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return { ref, p, fit, reduced };
}

export function LayersStage() {
  const { ref, p, fit, reduced } = useStage();

  // e: how far apart the layers are (0 together, 1 fully apart).
  const e = reduced ? 0.75 : smooth(0.1, 0.38, p) * (1 - smooth(0.72, 0.92, p));
  const phases = [1 - smooth(0.1, 0.2, p), smooth(0.2, 0.3, p) * (1 - smooth(0.72, 0.8, p)), smooth(0.78, 0.86, p)];
  const active = !reduced && p >= 0.3 && p < 0.72 ? Math.min(4, Math.floor((p - 0.3) / 0.084)) : -1;
  const phase = (i: number) => ({
    opacity: phases[i],
    transform: `translateY(${Math.round((1 - phases[i]) * 30)}px)`,
    pointerEvents: phases[i] > 0.5 ? ("auto" as const) : ("none" as const),
  });

  const ry = (1 - e) * -14;
  const rx = e * 54;
  const rz = e * -38;
  const sc = (1 - 0.12 * e) * fit;

  return (
    <section ref={ref} className={`layers${reduced ? " is-still" : ""}`} aria-labelledby="layers-title">
      <div className="layers-sticky">
        <div className="layers-copy">
          <div className="layers-phase" style={phase(0)}>
            <p className="layers-eyebrow">{t("Flutter engineer · Apes Solutions")}</p>
            <h2 id="layers-title">{t("I build mobile apps that make it to the stores, and stay there.")}</h2>
            <p className="layers-lead">{t("Scroll, and one of them comes apart.")}</p>
          </div>
          <div className="layers-phase" style={phase(1)}>
            <p className="layers-eyebrow">{t("AISU · Arab Iron and Steel Union")}</p>
            <h2>{t("Every screen, built in layers.")}</h2>
            <ol className="layers-legend">
              {LAYERS.map((l, i) => (
                <li key={l.label} className={i === active ? "is-active" : undefined}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {t(l.label)}
                </li>
              ))}
            </ol>
            <p className="layers-note">{t("Flutter · Arabic right to left and English · interactive price charts")}</p>
          </div>
          <div className="layers-phase" style={phase(2)}>
            <p className="layers-eyebrow">{t("Built the same way, app after app")}</p>
            <h2>
              {proApps.length} {t("apps on the App Store and Google Play.")}
            </h2>
            <p className="layers-lead">{t("Spark is rated 4.8 on the App Store.")}</p>
            <div className="layers-actions">
              <a className="button" href="#work">
                {t("See all my apps")}
              </a>
              <a className="button button-ghost" href="#cv">
                {t("CV")}
              </a>
            </div>
          </div>
        </div>

        <div className="layers-stage" aria-hidden="true">
          <div
            className="layers-phone"
            style={{
              width: SCREEN_W + 20,
              height: SCREEN_H + 20,
              transform: `rotateY(${ry.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg) scale(${sc.toFixed(3)})`,
            }}
          >
            {[-16, -13, -10, -7, -4].map((z, i) => (
              <div key={z} className="layers-edge" style={{ transform: `translateZ(${z}px)`, background: ["#07080b", "#111318", "#1a1d24", "#242832", "#2f3440"][i] }} />
            ))}
            <div className="layers-body">
              <div
                className="layers-screen"
                style={{
                  backgroundImage: `url(${SHOT})`,
                  backgroundSize: BG.size,
                  backgroundPosition: `${BG.x}px ${BG.y}px`,
                  opacity: 1 - 0.7 * e,
                }}
              />
            </div>
            {LAYERS.map((l, i) => {
              const top = Math.round(l.a * SCREEN_H);
              const h = Math.round((l.b - l.a) * SCREEN_H);
              const on = i === active;
              return (
                <div
                  key={l.label}
                  className={`layers-slice${on ? " is-active" : ""}`}
                  style={{
                    top: 10 + top,
                    height: h,
                    borderRadius: i === 0 ? "32px 32px 0 0" : i === LAYERS.length - 1 ? "0 0 32px 32px" : 0,
                    transform: `translateZ(${Math.round(l.z * e)}px)`,
                    boxShadow: `0 0 0 1.5px rgba(142,162,255,${((on ? 1 : 0.5) * e).toFixed(2)}), 0 24px 40px rgba(0,0,0,${(0.45 * e).toFixed(2)})`,
                    backgroundImage: `url(${SHOT})`,
                    backgroundSize: BG.size,
                    backgroundPosition: `${BG.x}px ${BG.y - top}px`,
                  }}
                />
              );
            })}
            {LAYERS.map((l, i) => (
              <span
                key={`tag-${l.label}`}
                className={`layers-tag${i === active ? " is-active" : ""}`}
                style={{
                  top: 10 + Math.round(((l.a + l.b) / 2) * SCREEN_H) - 12,
                  left: SCREEN_W + 28,
                  transform: `translateZ(${Math.round(l.z * e)}px)`,
                  opacity: e,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            ))}
          </div>
          <p className="layers-caption">{active >= 0 ? t(LAYERS[active].label) : ""}</p>
        </div>

        <div className="layers-progress" aria-hidden="true">
          <span>
            <span style={{ width: `${Math.round(p * 100)}%` }} />
          </span>
          {p < 0.2 ? t("Scroll to take it apart") : p < 0.75 ? t("Layer by layer") : t("Back together")}
        </div>
      </div>
    </section>
  );
}
