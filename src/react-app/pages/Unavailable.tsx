import { useLocation } from "react-router";
import SiteShell from "@/react-app/components/SiteShell";

export default function Unavailable() {
  const es = useLocation().pathname.startsWith("/es");
  const home = es ? "/es" : "/";
  return (
    <SiteShell lang={es ? "es" : "en"} title={es ? "Página no encontrada | Florida SunRinse" : "Page not found | Florida SunRinse"}
      description={es ? "Esta página no existe." : "This page does not exist."} switchHref={es ? "/" : "/es"}>
      <section className="lg-hero nf">
        <div className="wrap">
          <p className="kick">404</p>
          <h1>{es ? "Esta página no existe" : "Page not found"}</h1>
          <p className="upd">{es ? "Limpiamos entradas de auto, aceras, casas y cercas en Tampa, Riverview, Brandon y Apollo Beach." : "We clean driveways, sidewalks, houses and fences in Tampa, Riverview, Brandon and Apollo Beach."}</p>
          <a className="btn" href={`${es ? "/es" : ""}/#quote`}>{es ? "Cotización gratis + 15% OFF" : "Free quote + 15% off"}</a>
          <a className="btn line" href={home}>{es ? "Ir al inicio" : "Go to the home page"}</a>
        </div>
      </section>
    </SiteShell>
  );
}
