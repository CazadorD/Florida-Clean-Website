import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent, type ReactNode, type RefObject } from "react";
import { Link } from "react-router";
import { BUSINESS } from "@/react-app/lib/business";
import { HOME_COPY, type HomeCopy, type Lang } from "@/react-app/lib/homeCopy";
import { LEGAL_PATHS } from "@/react-app/components/SiteShell";
import "@/react-app/landing.css";

const PROMO = "SUNRINSE15";
const IMG = "/images/landing";
const OWN = "/images/owner-project";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Icon({ d, w = 2, children }: { d?: string; w?: number; children?: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d ? <path d={d} /> : children}
    </svg>
  );
}

const Globe = () => <Icon><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></Icon>;

function LangSwitch({ t }: { t: HomeCopy }) {
  const s = t.switchTo;
  return (
    <Link className="lang" to={s.href} hrefLang={s.hrefLang} lang={s.hrefLang} aria-label={s.aria}>
      <Globe /><span className="ll">{s.label}</span><span className="ls">{s.short}</span>
    </Link>
  );
}

function Compare({ before, after, beforeAlt, afterAlt, label, square, t }: {
  before: string; after: string; beforeAlt: string; afterAlt: string; label: string; square?: boolean; t: HomeCopy;
}) {
  const [x, setX] = useState(50);
  return (
    <div className={square ? "cmp sq" : "cmp"} style={{ "--x": `${x}%` } as CSSProperties}>
      <img className="ca" src={after} alt={afterAlt} loading="lazy" decoding="async" />
      <img className="cb" src={before} alt={beforeAlt} loading="lazy" decoding="async" />
      <span className="cl" />
      <span className="ck"><Icon w={3} d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></span>
      <span className="ct b">{t.before}</span>
      <span className="ct a">{t.after}</span>
      <input type="range" min={0} max={100} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label={label} />
    </div>
  );
}

// Values are sent with the lead and stay in English; labels come from the page copy.
const CHIPS: { value: string; icon: ReactNode }[] = [
  { value: "Driveway", icon: <Icon><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M9 20v-6h6v6" /></Icon> },
  { value: "Sidewalk or walkway", icon: <Icon d="M7 3l-3 18M17 3l3 18M12 4v3M12 10v3M12 16v3" /> },
  { value: "House washing", icon: <Icon><path d="M3 21V9l9-6 9 6v12" /><path d="M3 21h18M9 21v-7h6v7" /></Icon> },
  { value: "Fence", icon: <Icon d="M5 21V7l2-3 2 3v14M11 21V7l2-3 2 3v14M17 21V7l2-3 2 3v14M3 11h18M3 17h18" /> },
  { value: "Concrete sealing", icon: <Icon d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /> },
  { value: "Not sure yet", icon: <Icon><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01" /></Icon> },
];

const TILES = [
  { cls: "a", service: "Driveway" },
  { cls: "b", service: "House washing" },
  { cls: "c", service: "Sidewalk or walkway" },
  { cls: "d", service: "Fence" },
  { cls: "e", service: "Concrete sealing" },
];

const SECTION_IDS = ["work", "services", "how", "contact"] as const;

type Status = "idle" | "sending" | "sent" | "error";

function QuoteForm({ picked, toggle, nameRef, t }: {
  picked: string[]; toggle: (v: string) => void; nameRef: RefObject<HTMLInputElement | null>; t: HomeCopy;
}) {
  const f = t.form;
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const phoneRef = useRef<HTMLInputElement>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    if (!name) { setError(f.errName); setStatus("error"); nameRef.current?.focus(); return; }
    if (phone.replace(/\D/g, "").length < 10) { setError(f.errPhone); setStatus("error"); phoneRef.current?.focus(); return; }
    setStatus("sending"); setError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone,
          services: picked.join(", "),
          zipCode: String(fd.get("zipCode") ?? "").trim(),
          promoCode: PROMO,
          language: t.language,
          source: "Home page quote form",
          _gotcha: String(fd.get("_gotcha") ?? ""),
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      // The worker answers in English, so the Spanish page shows its own message.
      if (!res.ok || !data?.ok) throw new Error(t.htmlLang === "en" && data?.error ? data.error : f.errSend);
      setStatus("sent");
    } catch (err) {
      const msg = err instanceof Error && err.message !== "Failed to fetch" ? err.message : f.errSend;
      setError(`${msg} ${f.tryAgain(BUSINESS.phone)}`);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="thanks" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <h3>{f.thanksH}</h3>
        <p>{f.thanksP(PROMO)}</p>
        <p>{f.thanksFaster} <a href={BUSINESS.smsHref}>{BUSINESS.phone}</a>.</p>
      </div>
    );
  }

  return (
    <form id="qform" noValidate onSubmit={submit}>
      <div className="f"><label htmlFor="q-name">{f.name}</label><input ref={nameRef} id="q-name" name="name" autoComplete="name" required /></div>
      <div className="f"><label htmlFor="q-phone">{f.phone}</label><input ref={phoneRef} id="q-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required /></div>
      <fieldset className="svcpick">
        <legend>{f.legend} <small>{f.legendSmall}</small></legend>
        <div className="chips">
          {CHIPS.map((c) => (
            <label key={c.value} className="chip" data-service={c.value}>
              <input type="checkbox" name="services" value={c.value} checked={picked.includes(c.value)} onChange={() => toggle(c.value)} />
              {c.icon}<span>{t.chips[c.value]}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="f"><label htmlFor="q-zip">{f.zip}</label><input id="q-zip" name="zipCode" inputMode="numeric" autoComplete="postal-code" /></div>
      <div className="hp" aria-hidden="true"><label htmlFor="q-gotcha">{f.honeypot}</label><input id="q-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" /></div>
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? f.sending : f.submit}
        <Icon w={2.6} d="M5 12h14M13 6l6 6-6 6" />
      </button>
      {status === "error" && error && <p className="err" role="alert">{error}</p>}
      <p className="applied"><b>{PROMO}</b> {f.applied}</p>
    </form>
  );
}

function CopyCode({ t }: { t: HomeCopy }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const id = setTimeout(() => setState("idle"), 2200);
    return () => clearTimeout(id);
  }, [state]);
  const copy = () => {
    (navigator.clipboard?.writeText(PROMO) ?? Promise.reject()).then(() => setState("copied"), () => setState("failed"));
  };
  const label = state === "copied" ? t.coupon.copied : state === "failed" ? `${t.coupon.code} ${PROMO}` : t.coupon.copy;
  return <button className="code" type="button" onClick={copy}>{PROMO}<small>{label}</small></button>;
}

function Carousel({ children, t }: { children: ReactNode[]; t: HomeCopy }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const idx = () => {
    const m = ref.current; const first = m?.children[0] as HTMLElement | undefined;
    return m && first ? Math.round(m.scrollLeft / (first.offsetWidth + 12)) : 0;
  };
  const go = (d: number) => {
    const m = ref.current; if (!m) return;
    const items = [...m.children] as HTMLElement[];
    const n = Math.max(0, Math.min(items.length - 1, idx() + d));
    m.scrollTo({ left: items[n].offsetLeft - items[0].offsetLeft, behavior: reducedMotion() ? "auto" : "smooth" });
  };
  return (
    <>
      <div className="mosaic3" ref={ref} onScroll={() => setI(idx())}>{children}</div>
      <div className="mnav">
        <button type="button" aria-label={t.proof.prev} onClick={() => go(-1)}><Icon w={2.6} d="M15 6l-6 6 6 6" /></button>
        <span aria-live="polite">{i + 1} / {children.length}</span>
        <button type="button" aria-label={t.proof.next} onClick={() => go(1)}><Icon w={2.6} d="M9 6l6 6-6 6" /></button>
      </div>
    </>
  );
}

// Restart a one-shot CSS animation class on an element.
function replay(el: Element | null | undefined, cls: string) {
  if (!el) return;
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(cls);
}

function setMeta(name: string, attr: "name" | "property", value: string) {
  const el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) return () => {};
  const prev = el.content;
  el.content = value;
  return () => { el.content = prev; };
}

export default function HomePage({ lang = "en" }: { lang?: Lang }) {
  const t = HOME_COPY[lang];
  const [picked, setPicked] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [showTop, setShowTop] = useState(false);
  const [jump, setJump] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Page language, title and descriptions follow the chosen language.
  useEffect(() => {
    const html = document.documentElement;
    const prev = { lang: html.lang, title: document.title };
    html.lang = t.htmlLang;
    document.title = t.title;
    const undo = [
      setMeta("description", "name", t.description),
      setMeta("og:title", "property", t.title),
      setMeta("og:description", "property", t.description),
    ];
    return () => { html.lang = prev.lang; document.title = prev.title; undo.forEach((u) => u()); };
  }, [t]);

  // Smooth in-page scrolling with room for the sticky header, on this page only.
  useEffect(() => {
    const html = document.documentElement;
    const prev = { pad: html.style.scrollPaddingTop, beh: html.style.scrollBehavior };
    html.style.scrollPaddingTop = "90px";
    if (reducedMotion()) videoRef.current?.pause();
    else html.style.scrollBehavior = "smooth";
    return () => { html.style.scrollPaddingTop = prev.pad; html.style.scrollBehavior = prev.beh; };
  }, []);

  // A refresh always starts at the top, with no animated scroll back down.
  // Arriving from another page with a #section link jumps straight to that section.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const id = window.location.hash.slice(1);
    if (nav?.type === "reload" || !id) {
      if (id) history.replaceState(null, "", window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      return;
    }
    const tm = setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" as ScrollBehavior }), 50);
    return () => clearTimeout(tm);
  }, []);

  // Scrollspy for the menu, and the back-to-top button.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 130;
      let cur: string | null = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      }
      setActive(cur);
      setShowTop(window.scrollY > 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenuOpen(false); burgerRef.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // After a service tile is clicked, put the cursor in Name once the scroll settles.
  useEffect(() => {
    if (!jump) return;
    const id = setTimeout(() => nameRef.current?.focus({ preventScroll: true }), reducedMotion() ? 0 : 650);
    return () => clearTimeout(id);
  }, [jump]);

  const toggle = (v: string) => setPicked((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]));

  const pickService = (e: MouseEvent, service: string) => {
    e.preventDefault();
    setPicked((p) => (p.includes(service) ? p : [...p, service]));
    const q = quoteRef.current;
    q?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    replay(q, "pulse");
    replay(q?.querySelector(`.chip[data-service="${service}"]`), "flash");
    setJump((n) => n + 1);
  };

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
    document.querySelector<HTMLElement>(".lp .brand")?.focus({ preventScroll: true });
  };

  return (
    <div className="lp" lang={t.htmlLang}>
      <div className="strip">
        <p className="sl"><b>{t.strip.b}</b> {t.strip.text} <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>
        <p className="ss"><b>{t.stripShort.b}</b> {t.stripShort.text}</p>
        <LangSwitch t={t} />
      </div>

      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#top" aria-label={t.homeAria}>
            <svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="lp-logo"><circle cx="32" cy="32" r="30" /></clipPath></defs><g clipPath="url(#lp-logo)"><rect width="64" height="64" fill="#E0F5F8" /><circle cx="32" cy="34" r="13" fill="#F98A3C" /><g stroke="#F98A3C" strokeWidth="3" strokeLinecap="round"><path d="M32 8v5M13 18l4 3.5M51 18l-4 3.5M7 33h5M52 33h5" /></g><path d="M0 38 C10 32 20 32 32 38 C44 44 54 44 64 38 V64 H0Z" fill="#0A5F78" /><path d="M0 46 C10 41 20 41 32 46 C44 51 54 51 64 46" fill="none" stroke="#fff" strokeWidth="2.5" opacity=".8" /></g><circle cx="32" cy="32" r="30" fill="none" stroke="#fff" strokeWidth="2.5" /></svg>
            Florida SunRinse
          </a>
          <nav className={menuOpen ? "links open" : "links"} id="menu" aria-label={t.sectionsAria} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setMenuOpen(false); }}>
            {SECTION_IDS.map((id) => <a key={id} href={`#${id}`} className={active === id ? "on" : undefined}>{t.nav[id]}</a>)}
            <a className="mphone" href={BUSINESS.phoneHref}>{t.call} {BUSINESS.phone}</a>
          </nav>
          <LangSwitch t={t} />
          <a className="phone" href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          <a className="btn" href="#quote">{t.navCta.main}<span className="hs">{t.navCta.extra}</span></a>
          <button ref={burgerRef} className="burger" type="button" aria-expanded={menuOpen} aria-controls="menu" aria-label={t.menu} onClick={() => setMenuOpen((o) => !o)}><span /><span /><span /></button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div>
              <h1>{t.h1.a} <span>{t.h1.b}</span></h1>
              <p className="lede">{t.lede}</p>
              <ul className="facts">{t.facts.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="acts">
                <a className="btn line" href={BUSINESS.phoneHref}>{t.call} {BUSINESS.phone}</a>
                <a className="btn line" href={BUSINESS.smsHref}>{t.textPhoto}</a>
              </div>
            </div>
            <div className="quote" id="quote" ref={quoteRef}>
              <div className="burst qb" aria-hidden="true"><div><b>15%</b>{t.burst.off}<small>{t.burst.small}</small></div></div>
              <div className="head">
                <h2>{t.quoteH}</h2>
                <p>{t.quoteP} <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>
              </div>
              <QuoteForm picked={picked} toggle={toggle} nameRef={nameRef} t={t} />
            </div>
          </div>
          <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C240 100 480 100 720 60 C960 20 1200 20 1440 70 V120 H0Z" /></svg>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[0, 1].map((k) => t.marquee.map((x) => <span key={`${k}${x}`}>{x}</span>))}
          </div>
        </div>

        <section className="hook" aria-labelledby="hook-h">
          <div className="wrap">
            <div>
              <Compare square t={t} before={`${IMG}/driveway-before-wide.jpg`} after={`${IMG}/house-driveway-after.jpg`} beforeAlt={t.hook.beforeAlt} afterAlt={t.hook.afterAlt} label={t.hook.label} />
              <p className="hint" style={{ color: "#BFE3EA" }}>{t.hook.hint}</p>
            </div>
            <div>
              <h2 id="hook-h">{t.hook.h} <span>{t.hook.hSpan}</span></h2>
              <p>{t.hook.p}</p>
              <div className="acts"><a className="btn" href="#quote">{t.hook.cta}</a><a className="btn line" href={BUSINESS.smsHref}>{t.textPhoto}</a></div>
            </div>
          </div>
        </section>

        <section className="proof" id="work" aria-labelledby="proof-h">
          <div className="wrap">
            <div className="phead"><h2 id="proof-h">{t.proof.h} <span>Tampa Bay</span></h2><a className="btn" href="#quote">{t.proof.cta}</a></div>
            <Carousel t={t}>
              {[
                <figure key="w1"><Compare t={t} before={`${OWN}/walkway-before-1280.jpg`} after={`${OWN}/walkway-after-1280.jpg`} beforeAlt={t.proof.w1.beforeAlt} afterAlt={t.proof.w1.afterAlt} label={t.proof.w1.label} /><figcaption>{t.proof.w1.cap}</figcaption></figure>,
                <figure key="w2"><Compare t={t} before={`${OWN}/walkway-before-corner-1280.jpg`} after={`${OWN}/walkway-after-wide-1280.jpg`} beforeAlt={t.proof.w2.beforeAlt} afterAlt={t.proof.w2.afterAlt} label={t.proof.w2.label} /><figcaption>{t.proof.w2.cap}</figcaption></figure>,
                <figure key="v"><div className="cmp"><video ref={videoRef} autoPlay muted loop playsInline preload="metadata" poster={`${IMG}/house-driveway-after.jpg`} aria-label={t.proof.videoAria} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}><source src="/videos/driveway-after.mp4" type="video/mp4" /></video><span className="ct a">{t.proof.videoTag}</span></div><figcaption>{t.proof.videoCap}</figcaption></figure>,
              ]}
            </Carousel>
            <div className="mfoot"><p><Icon w={2.6} d="M9 6l-6 6 6 6M15 6l6 6-6 6" />{t.proof.drag}</p><p>{t.proof.note}</p></div>
          </div>
        </section>

        <section className="services" id="services" aria-labelledby="svc-h">
          <div className="wrap">
            <h2 id="svc-h">{t.servicesH}</h2>
            <div className="tiles">
              {TILES.map((tile, n) => (
                <a key={tile.cls} className={`tile ${tile.cls}`} href="#quote" onClick={(e) => pickService(e, tile.service)}>
                  <h3>{t.tiles[n].title}</h3><p>{t.tiles[n].text}</p><span className="go">{t.tiles[n].go}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="cpn-sec" id="offer" aria-labelledby="cpn-h">
          <div className="wrap">
            <div className="coupon">
              <div className="cv"><b>15%</b><span>{t.coupon.off}</span></div>
              <div className="cx"><h2 id="cpn-h">{t.coupon.h}</h2><p>{t.coupon.p}</p><CopyCode t={t} /></div>
              <div className="cy"><a className="btn" href="#quote">{t.coupon.cta}</a><a className="cphone" href={BUSINESS.phoneHref}>{t.coupon.orCall} {BUSINESS.phone}</a></div>
            </div>
          </div>
        </section>

        <section className="how" id="how" aria-labelledby="how-h">
          <div className="wrap">
            <div className="howgrid">
              <figure className="howph"><img src={`${IMG}/stock-surface-cleaner.jpg`} alt={t.how.imgAlt} loading="lazy" decoding="async" /></figure>
              <div>
                <h2 id="how-h">{t.how.h}</h2>
                <div className="steps">
                  {t.how.steps.map((s, n) => <div className="step" key={s.h}><b>{n + 1}</b><h3>{s.h}</h3><p>{s.p}</p></div>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="close" id="contact" aria-labelledby="close-h">
          <div className="fly">
            <div className="fly-txt">
              <p className="fly-kick">{t.close.kick}</p>
              <h2 id="close-h">{t.close.h} <span>{t.close.hSpan}</span></h2>
              <ul className="fly-list">
                {t.close.list.map((x) => <li key={x}><Icon w={3.4} d="M4 12.5l5 5L20 6" />{x}</li>)}
              </ul>
              <div className="acts">
                <a className="btn" href="#quote">{t.close.cta}</a>
                <a className="btn line" href={BUSINESS.phoneHref}>{t.call} {BUSINESS.phone}</a>
              </div>
            </div>
            <div className="fly-ph">
              <img src={`${IMG}/stock-driveway-cleaning.jpg`} alt="" loading="lazy" decoding="async" />
              <div className="fly-badge" aria-hidden="true"><b>15%</b><span>{t.close.badgeOff}</span><small>{t.close.badgeSmall}</small></div>
            </div>
          </div>
          <div className="fly-bar">
            <a href={BUSINESS.phoneHref}><i><Icon w={2.4} d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></i><span><small>{t.close.callToday}</small>{BUSINESS.phone}</span></a>
            <p><span><small>{t.close.useCode}</small>{PROMO}</span></p>
            <p><span><small>{t.close.serving}</small>{t.close.towns}</span></p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div>
            <a className="brand" href="#top">Florida SunRinse</a>
            <p>{t.footer.operated} {BUSINESS.legalName}.</p>
          </div>
          <nav aria-label={t.footer.aria}><a href="#services">{t.footer.services}</a><a href="#work">{t.footer.work}</a><a href="#quote">{t.footer.quote}</a></nav>
          <div className="legal"><span>© {new Date().getFullYear()} Florida SunRinse</span><Link to={LEGAL_PATHS[lang].privacy}>{t.footer.privacy}</Link><Link to={LEGAL_PATHS[lang].terms}>{t.footer.terms}</Link></div>
        </div>
      </footer>

      <button className={showTop ? "totop show" : "totop"} type="button" aria-label={t.toTop} onClick={toTop}><Icon w={3} d="M12 19V5M5 12l7-7 7 7" /></button>
      <div className="bar">
        <a className="btn line" href={BUSINESS.phoneHref}>{t.bar.call}</a>
        <a className="btn" href={BUSINESS.smsHref}>{t.bar.text}</a>
      </div>
    </div>
  );
}
