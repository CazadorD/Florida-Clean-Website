import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent, type ReactNode, type RefObject } from "react";
import { Link } from "react-router";
import { BUSINESS } from "@/react-app/lib/business";
import "@/react-app/landing.css";

const PROMO = "SUNRINSE15";
const TOWNS = "Tampa, Riverview, Brandon and Apollo Beach";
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

function Compare({ before, after, beforeAlt, afterAlt, label, square }: {
  before: string; after: string; beforeAlt: string; afterAlt: string; label: string; square?: boolean;
}) {
  const [x, setX] = useState(50);
  return (
    <div className={square ? "cmp sq" : "cmp"} style={{ "--x": `${x}%` } as CSSProperties}>
      <img className="ca" src={after} alt={afterAlt} loading="lazy" decoding="async" />
      <img className="cb" src={before} alt={beforeAlt} loading="lazy" decoding="async" />
      <span className="cl" />
      <span className="ck"><Icon w={3} d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></span>
      <span className="ct b">Before</span>
      <span className="ct a">After</span>
      <input type="range" min={0} max={100} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label={label} />
    </div>
  );
}

const CHIPS: { value: string; label: string; icon: ReactNode }[] = [
  { value: "Driveway", label: "Driveway", icon: <Icon><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M9 20v-6h6v6" /></Icon> },
  { value: "Sidewalk or walkway", label: "Sidewalk", icon: <Icon d="M7 3l-3 18M17 3l3 18M12 4v3M12 10v3M12 16v3" /> },
  { value: "House washing", label: "House", icon: <Icon><path d="M3 21V9l9-6 9 6v12" /><path d="M3 21h18M9 21v-7h6v7" /></Icon> },
  { value: "Fence", label: "Fence", icon: <Icon d="M5 21V7l2-3 2 3v14M11 21V7l2-3 2 3v14M17 21V7l2-3 2 3v14M3 11h18M3 17h18" /> },
  { value: "Concrete sealing", label: "Sealing", icon: <Icon d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /> },
  { value: "Not sure yet", label: "Not sure", icon: <Icon><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01" /></Icon> },
];

const TILES = [
  { cls: "a", service: "Driveway", title: "Driveways", text: "Dirt, mold and dark buildup off the concrete. Oil and rust treated, with honest expectations up front.", go: "Quote my driveway" },
  { cls: "b", service: "House washing", title: "House washing", text: "Mildew and algae off your siding, with a method that is safe for its material.", go: "Quote my house" },
  { cls: "c", service: "Sidewalk or walkway", title: "Sidewalks", text: "Safer, less slippery paths, with care around landscaping.", go: "Quote my walkway" },
  { cls: "d", service: "Fence", title: "Fences", text: "Dirt, mildew and graying removed, one side or both.", go: "Quote my fence" },
  { cls: "e", service: "Concrete sealing", title: "Sealing", text: "A penetrating sealer helps clean concrete repel water and new stains. No gloss.", go: "Quote sealing" },
];

const SECTIONS = [
  { id: "work", label: "Our work" },
  { id: "services", label: "Services" },
  { id: "how", label: "How it works" },
  { id: "contact", label: "Contact" },
];

const CLEANS = ["Driveways", "Sidewalks", "House washing", "Fences", "Walkways", "Concrete sealing"];

type Status = "idle" | "sending" | "sent" | "error";

function QuoteForm({ picked, toggle, nameRef }: {
  picked: string[]; toggle: (v: string) => void; nameRef: RefObject<HTMLInputElement | null>;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const phoneRef = useRef<HTMLInputElement>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    if (!name) { setError("Enter your name."); setStatus("error"); nameRef.current?.focus(); return; }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Enter a valid phone number, with area code."); setStatus("error"); phoneRef.current?.focus(); return;
    }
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
          source: "Home page quote form",
          _gotcha: String(fd.get("_gotcha") ?? ""),
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) throw new Error(data?.error || "We couldn't send your request.");
      setStatus("sent");
    } catch (err) {
      const msg = err instanceof Error && err.message !== "Failed to fetch" ? err.message : "We couldn't send your request.";
      setError(`${msg} Please try again or call ${BUSINESS.phone}.`);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="thanks" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <h3>Got it. Thank you!</h3>
        <p>We will call or text you soon with your price. Your {PROMO} 15% off is saved with your request.</p>
        <p>Want it faster? Text us a photo at <a href={BUSINESS.smsHref}>{BUSINESS.phone}</a>.</p>
      </div>
    );
  }

  return (
    <form id="qform" noValidate onSubmit={submit}>
      <div className="f"><label htmlFor="q-name">Name</label><input ref={nameRef} id="q-name" name="name" autoComplete="name" required /></div>
      <div className="f"><label htmlFor="q-phone">Phone</label><input ref={phoneRef} id="q-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required /></div>
      <fieldset className="svcpick">
        <legend>What needs cleaning? <small>Pick one or more</small></legend>
        <div className="chips">
          {CHIPS.map((c) => (
            <label key={c.value} className="chip" data-service={c.value}>
              <input type="checkbox" name="services" value={c.value} checked={picked.includes(c.value)} onChange={() => toggle(c.value)} />
              {c.icon}<span>{c.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="f"><label htmlFor="q-zip">ZIP code</label><input id="q-zip" name="zipCode" inputMode="numeric" autoComplete="postal-code" /></div>
      <div className="hp" aria-hidden="true"><label htmlFor="q-gotcha">Leave this empty</label><input id="q-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" /></div>
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Claim 15% off"}
        <Icon w={2.6} d="M5 12h14M13 6l6 6-6 6" />
      </button>
      {status === "error" && error && <p className="err" role="alert">{error}</p>}
      <p className="applied"><b>{PROMO}</b> 15% off your first cleaning is applied</p>
    </form>
  );
}

function CopyCode() {
  const [label, setLabel] = useState("Copy");
  useEffect(() => {
    if (label === "Copy") return;
    const t = setTimeout(() => setLabel("Copy"), 2200);
    return () => clearTimeout(t);
  }, [label]);
  const copy = () => {
    (navigator.clipboard?.writeText(PROMO) ?? Promise.reject()).then(() => setLabel("Copied"), () => setLabel(`Code: ${PROMO}`));
  };
  return <button className="code" type="button" onClick={copy}>{PROMO}<small>{label}</small></button>;
}

function Carousel({ children }: { children: ReactNode[] }) {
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
        <button type="button" aria-label="Previous job" onClick={() => go(-1)}><Icon w={2.6} d="M15 6l-6 6 6 6" /></button>
        <span aria-live="polite">{i + 1} / {children.length}</span>
        <button type="button" aria-label="Next job" onClick={() => go(1)}><Icon w={2.6} d="M9 6l6 6-6 6" /></button>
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

export default function HomePage() {
  const [picked, setPicked] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [showTop, setShowTop] = useState(false);
  const [jump, setJump] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Smooth in-page scrolling with room for the sticky header, on this page only.
  useEffect(() => {
    const html = document.documentElement;
    const prev = { pad: html.style.scrollPaddingTop, beh: html.style.scrollBehavior };
    html.style.scrollPaddingTop = "90px";
    if (reducedMotion()) videoRef.current?.pause();
    else html.style.scrollBehavior = "smooth";
    return () => { html.style.scrollPaddingTop = prev.pad; html.style.scrollBehavior = prev.beh; };
  }, []);

  // Scrollspy for the menu, and the back-to-top button.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 130;
      let cur: string | null = null;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= y) cur = s.id;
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
    const t = setTimeout(() => nameRef.current?.focus({ preventScroll: true }), reducedMotion() ? 0 : 650);
    return () => clearTimeout(t);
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
    <div className="lp">
      <p className="strip"><b>15% OFF</b> your first cleaning. Free quotes in {TOWNS}. Call or text <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>

      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Florida SunRinse, home">
            <svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="lp-logo"><circle cx="32" cy="32" r="30" /></clipPath></defs><g clipPath="url(#lp-logo)"><rect width="64" height="64" fill="#E0F5F8" /><circle cx="32" cy="34" r="13" fill="#F98A3C" /><g stroke="#F98A3C" strokeWidth="3" strokeLinecap="round"><path d="M32 8v5M13 18l4 3.5M51 18l-4 3.5M7 33h5M52 33h5" /></g><path d="M0 38 C10 32 20 32 32 38 C44 44 54 44 64 38 V64 H0Z" fill="#0A5F78" /><path d="M0 46 C10 41 20 41 32 46 C44 51 54 51 64 46" fill="none" stroke="#fff" strokeWidth="2.5" opacity=".8" /></g><circle cx="32" cy="32" r="30" fill="none" stroke="#fff" strokeWidth="2.5" /></svg>
            Florida SunRinse
          </a>
          <nav className={menuOpen ? "links open" : "links"} id="menu" aria-label="Sections" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setMenuOpen(false); }}>
            {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`} className={active === s.id ? "on" : undefined}>{s.label}</a>)}
            <a className="mphone" href={BUSINESS.phoneHref}>Call {BUSINESS.phone}</a>
          </nav>
          <a className="phone" href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          <a className="btn" href="#quote">15% off<span className="hs">quote</span></a>
          <button ref={burgerRef} className="burger" type="button" aria-expanded={menuOpen} aria-controls="menu" aria-label="Menu" onClick={() => setMenuOpen((o) => !o)}><span /><span /><span /></button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div>
              <h1>Dirty driveway? <span>We fix that.</span></h1>
              <p className="lede">Pressure washing that brings your concrete, siding and fence back to life.</p>
              <ul className="facts"><li>15% off your first cleaning</li><li>Free, no-obligation quotes</li><li>Price agreed before we start</li><li>{TOWNS}</li></ul>
              <div className="acts">
                <a className="btn line" href={BUSINESS.phoneHref}>Call {BUSINESS.phone}</a>
                <a className="btn line" href={BUSINESS.smsHref}>Text us a photo</a>
              </div>
            </div>
            <div className="quote" id="quote" ref={quoteRef}>
              <div className="burst qb" aria-hidden="true"><div><b>15%</b>off<small>first cleaning</small></div></div>
              <div className="head">
                <h2>Free quote + 15% off</h2>
                <p>Your first cleaning, in a few quick taps. Prefer to talk? <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>
              </div>
              <QuoteForm picked={picked} toggle={toggle} nameRef={nameRef} />
            </div>
          </div>
          <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C240 100 480 100 720 60 C960 20 1200 20 1440 70 V120 H0Z" /></svg>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[0, 1].map((k) => ["Driveways", "Sidewalks", "House washing", "Fences", "Concrete sealing", "Walkways"].map((t) => <span key={`${k}${t}`}>{t}</span>))}
          </div>
        </div>

        <section className="hook" aria-labelledby="hook-h">
          <div className="wrap">
            <div>
              <Compare square before={`${IMG}/driveway-before-wide.jpg`} after={`${IMG}/house-driveway-after.jpg`} beforeAlt="Driveway before cleaning, stained and dark" afterAlt="The driveway after our cleaning" label="Drag to compare the driveway before and after" />
              <p className="hint" style={{ color: "#BFE3EA" }}>Drag the circle to compare</p>
            </div>
            <div>
              <h2 id="hook-h">Does yours look like <span>this?</span></h2>
              <p>Florida rain, heat and humidity turn concrete dark fast. We take it back to clean.</p>
              <div className="acts"><a className="btn" href="#quote">Get my free quote</a><a className="btn line" href={BUSINESS.smsHref}>Text us a photo</a></div>
            </div>
          </div>
        </section>

        <section className="proof" id="work" aria-labelledby="proof-h">
          <div className="wrap">
            <div className="phead"><h2 id="proof-h">Real results, right here in <span>Tampa Bay</span></h2><a className="btn" href="#quote">Claim my 15% off</a></div>
            <Carousel>
              {[
                <figure key="w1"><Compare before={`${OWN}/walkway-before-1280.jpg`} after={`${OWN}/walkway-after-1280.jpg`} beforeAlt="Front walkway before cleaning" afterAlt="The same walkway after cleaning" label="Drag to compare the front walkway" /><figcaption>Front walkway</figcaption></figure>,
                <figure key="w2"><Compare before={`${OWN}/walkway-before-corner-1280.jpg`} after={`${OWN}/walkway-after-wide-1280.jpg`} beforeAlt="Walkway corner before cleaning" afterAlt="The walkway corner after cleaning" label="Drag to compare the walkway corner" /><figcaption>Walkway corner</figcaption></figure>,
                <figure key="v"><div className="cmp"><video ref={videoRef} autoPlay muted loop playsInline preload="metadata" poster={`${IMG}/house-driveway-after.jpg`} aria-label="Video of a driveway we cleaned" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}><source src="/videos/driveway-after.mp4" type="video/mp4" /></video><span className="ct a">After, on video</span></div><figcaption>Driveway</figcaption></figure>,
              ]}
            </Carousel>
            <div className="mfoot"><p><Icon w={2.6} d="M9 6l-6 6 6 6M15 6l6 6-6 6" />Drag the circle on each photo to compare</p><p>Our own jobs. Results vary with the surface and type of staining.</p></div>
          </div>
        </section>

        <section className="services" id="services" aria-labelledby="svc-h">
          <div className="wrap">
            <h2 id="svc-h">What we clean</h2>
            <div className="tiles">
              {TILES.map((t) => (
                <a key={t.cls} className={`tile ${t.cls}`} href="#quote" onClick={(e) => pickService(e, t.service)}>
                  <h3>{t.title}</h3><p>{t.text}</p><span className="go">{t.go}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="cpn-sec" id="offer" aria-labelledby="cpn-h">
          <div className="wrap">
            <div className="coupon">
              <div className="cv"><b>15%</b><span>off</span></div>
              <div className="cx"><h2 id="cpn-h">15% off your first cleaning</h2><p>For new customers. Use this code when you request your quote:</p><CopyCode /></div>
              <div className="cy"><a className="btn" href="#quote">Claim my 15% off</a><a className="cphone" href={BUSINESS.phoneHref}>or call {BUSINESS.phone}</a></div>
            </div>
          </div>
        </section>

        <section className="how" id="how" aria-labelledby="how-h">
          <div className="wrap">
            <div className="howgrid">
              <figure className="howph"><img src={`${IMG}/stock-surface-cleaner.jpg`} alt="Pressure washing a sidewalk with a surface cleaner" loading="lazy" decoding="async" /></figure>
              <div>
                <h2 id="how-h">Easy as one, two, clean</h2>
                <div className="steps">
                  <div className="step"><b>1</b><h3>You tell us</h3><p>Name, phone and what needs cleaning. A photo by text helps.</p></div>
                  <div className="step"><b>2</b><h3>We follow up</h3><p>We may ask for photos or measurements, then send your price.</p></div>
                  <div className="step"><b>3</b><h3>We get it done</h3><p>You approve the price and we pick a time that works for you.</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="close" id="contact" aria-labelledby="close-h">
          <div className="fly">
            <div className="fly-txt">
              <p className="fly-kick">Ready for that first{"\u2011"}day shine?</p>
              <h2 id="close-h">Pressure <span>washing</span></h2>
              <ul className="fly-list">
                {CLEANS.map((t) => <li key={t}><Icon w={3.4} d="M4 12.5l5 5L20 6" />{t}</li>)}
              </ul>
              <div className="acts">
                <a className="btn" href="#quote">Claim my 15% off</a>
                <a className="btn line" href={BUSINESS.phoneHref}>Call {BUSINESS.phone}</a>
              </div>
            </div>
            <div className="fly-ph">
              <img src={`${IMG}/stock-driveway-cleaning.jpg`} alt="" loading="lazy" decoding="async" />
              <div className="fly-badge" aria-hidden="true"><b>15%</b><span>off</span><small>first cleaning</small></div>
            </div>
          </div>
          <div className="fly-bar">
            <a href={BUSINESS.phoneHref}><i><Icon w={2.4} d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></i><span><small>Call or text today</small>{BUSINESS.phone}</span></a>
            <p><span><small>Use code</small>{PROMO}</span></p>
            <p><span><small>Serving</small>Tampa, Riverview, Brandon, Apollo Beach</span></p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div>
            <a className="brand" href="#top">Florida SunRinse</a>
            <p>Operated by {BUSINESS.legalName}.</p>
          </div>
          <nav aria-label="Footer"><a href="#services">Services</a><a href="#work">Our work</a><a href="#quote">Free quote</a><Link to="/privacy">Privacy</Link><Link to="/terms">Terms of service</Link></nav>
        </div>
      </footer>

      <button className={showTop ? "totop show" : "totop"} type="button" aria-label="Back to top" onClick={toTop}><Icon w={3} d="M12 19V5M5 12l7-7 7 7" /></button>
      <div className="bar">
        <a className="btn line" href={BUSINESS.phoneHref}>Call</a>
        <a className="btn" href={BUSINESS.smsHref}>Text a photo</a>
      </div>
    </div>
  );
}
