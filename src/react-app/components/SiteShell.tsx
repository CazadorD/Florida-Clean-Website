import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { BUSINESS } from "@/react-app/lib/business";
import { HOME_COPY, type Lang } from "@/react-app/lib/homeCopy";
import "@/react-app/landing.css";

// Header, footer and mobile call bar for pages other than the landing page,
// in the same look as the landing page. Section links go back to the landing page.
export const LEGAL_PATHS = {
  en: { privacy: "/privacy", terms: "/terms" },
  es: { privacy: "/es/privacidad", terms: "/es/terminos" },
} as const;

export function LpLogo() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="lp-logo-s"><circle cx="32" cy="32" r="30" /></clipPath></defs><g clipPath="url(#lp-logo-s)"><rect width="64" height="64" fill="#E0F5F8" /><circle cx="32" cy="34" r="13" fill="#F98A3C" /><g stroke="#F98A3C" strokeWidth="3" strokeLinecap="round"><path d="M32 8v5M13 18l4 3.5M51 18l-4 3.5M7 33h5M52 33h5" /></g><path d="M0 38 C10 32 20 32 32 38 C44 44 54 44 64 38 V64 H0Z" fill="#0A5F78" /><path d="M0 46 C10 41 20 41 32 46 C44 51 54 51 64 46" fill="none" stroke="#fff" strokeWidth="2.5" opacity=".8" /></g><circle cx="32" cy="32" r="30" fill="none" stroke="#fff" strokeWidth="2.5" /></svg>
  );
}

const Globe = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
);

export default function SiteShell({ lang, title, description, switchHref, children }: {
  lang: Lang; title: string; description: string; switchHref: string; children: ReactNode;
}) {
  const t = HOME_COPY[lang];
  const home = lang === "es" ? "/es" : "/";
  const legal = LEGAL_PATHS[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [t.htmlLang, title, description]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenuOpen(false); burgerRef.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const s = t.switchTo;
  const sw = (
    <Link className="lang" to={switchHref} hrefLang={s.hrefLang} lang={s.hrefLang} aria-label={s.aria}>
      <Globe /><span className="ll">{s.label}</span><span className="ls">{s.short}</span>
    </Link>
  );
  const sec = (id: string) => `${home === "/" ? "" : home}/#${id}`;

  return (
    <div className="lp sub" lang={t.htmlLang}>
      <div className="strip">
        <p className="sl"><b>{t.strip.b}</b> {t.strip.text} <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>
        <p className="ss"><b>{t.stripShort.b}</b> {t.stripShort.text}</p>
        {sw}
      </div>

      <header className="nav">
        <div className="wrap">
          <Link className="brand" to={home} aria-label={t.homeAria}><LpLogo />Florida SunRinse</Link>
          <nav className={menuOpen ? "links open" : "links"} id="menu" aria-label={t.sectionsAria}>
            {(["work", "services", "how", "contact"] as const).map((id) => <a key={id} href={sec(id)}>{t.nav[id]}</a>)}
            <a className="mphone" href={BUSINESS.phoneHref}>{t.call} {BUSINESS.phone}</a>
          </nav>
          {sw}
          <a className="phone" href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          <a className="btn" href={sec("quote")}>{t.navCta.main}<span className="hs">{t.navCta.extra}</span></a>
          <button ref={burgerRef} className="burger" type="button" aria-expanded={menuOpen} aria-controls="menu" aria-label={t.menu} onClick={() => setMenuOpen((o) => !o)}><span /><span /><span /></button>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer>
        <div className="wrap">
          <div>
            <Link className="brand" to={home}>Florida SunRinse</Link>
            <p>{t.footer.operated} {BUSINESS.legalName}.</p>
          </div>
          <nav aria-label={t.footer.aria}><a href={sec("services")}>{t.footer.services}</a><a href={sec("work")}>{t.footer.work}</a><a href={sec("quote")}>{t.footer.quote}</a></nav>
          <div className="legal"><span>© {new Date().getFullYear()} Florida SunRinse</span><Link to={legal.privacy}>{t.footer.privacy}</Link><Link to={legal.terms}>{t.footer.terms}</Link></div>
        </div>
      </footer>

      <div className="bar">
        <a className="btn line" href={BUSINESS.phoneHref}>{t.bar.call}</a>
        <a className="btn" href={BUSINESS.smsHref}>{t.bar.text}</a>
      </div>
    </div>
  );
}
