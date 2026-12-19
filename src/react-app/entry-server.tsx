// Renders the public pages to HTML at build time (scripts/prerender.mjs),
// so search engines get the full page, with its own title and description.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { AppRoutes } from "@/react-app/App";
import { HOME_COPY } from "@/react-app/lib/homeCopy";
import { LEGAL_META } from "@/react-app/pages/Legal";

export const PAGES = [
  { path: "/", file: "index.html", lang: "en", alt: "/es", ...HOME_COPY.en },
  { path: "/es", file: "es.html", lang: "es", alt: "/", ...HOME_COPY.es },
  { path: "/privacy", file: "privacy.html", lang: "en", alt: "/es/privacidad", ...LEGAL_META.privacy.en },
  { path: "/es/privacidad", file: "es/privacidad.html", lang: "es", alt: "/privacy", ...LEGAL_META.privacy.es },
  { path: "/terms", file: "terms.html", lang: "en", alt: "/es/terminos", ...LEGAL_META.terms.en },
  { path: "/es/terminos", file: "es/terminos.html", lang: "es", alt: "/terms", ...LEGAL_META.terms.es },
].map(({ path, file, lang, alt, title, description }) => ({ path, file, lang, alt, title, description }));

export function render(path: string) {
  return renderToString(<StrictMode><StaticRouter location={path}><AppRoutes /></StaticRouter></StrictMode>);
}
