import type { ReactNode } from "react";
import { Link } from "react-router";
import SiteShell, { LEGAL_PATHS } from "@/react-app/components/SiteShell";
import { BUSINESS } from "@/react-app/lib/business";
import type { Lang } from "@/react-app/lib/homeCopy";

type Section = { id: string; h: string; body: ReactNode };
type Doc = { kick: string; h: string; updatedLabel: string; updated: string; intro: ReactNode; tocH: string; sections: Section[]; askH: string; askP: string; call: string; text: string; title: string; description: string };

const P = BUSINESS.phone;
const tel = <a href={BUSINESS.phoneHref}>{P}</a>;

const privacy: Record<Lang, Doc> = {
  en: {
    title: "Privacy Policy | Florida SunRinse",
    description: "How Florida SunRinse collects, uses and protects the information you send us through our quote form, calls and texts.",
    kick: "Florida SunRinse", h: "Privacy policy", updatedLabel: "Last updated", updated: "December 18, 2026", tocH: "On this page",
    intro: <>This policy explains what information Florida SunRinse, operated by {BUSINESS.legalName} ("we", "us"), collects when you use floridasunrinse.com, call us or text us, and how we use it. We only ask for what we need to give you a quote and do the job.</>,
    sections: [
      { id: "collect", h: "Information we collect", body: <>
        <p><strong>Quote form.</strong> Your name, phone number, the services you select, your ZIP code if you add it, the language of the page you used and the promo code applied.</p>
        <p><strong>Detailed estimate form.</strong> If you use it, it can also include your email, street address, city, property type, approximate size, preferred timing and any notes you write.</p>
        <p><strong>Calls and texts.</strong> Your phone number, your messages and any photos you send us of the area to clean.</p>
        <p><strong>Basic technical data.</strong> Like any website, our host receives data such as your IP address, browser type and the pages requested, to deliver the site and protect it from spam and abuse. We do not use advertising cookies, tracking pixels or analytics that follow you to other sites.</p>
      </> },
      { id: "use", h: "How we use it", body: <ul>
        <li>To answer your request and prepare your price.</li>
        <li>To schedule, confirm and carry out the service, and to contact you about it.</li>
        <li>To apply promotions such as the 15% first-cleaning discount.</li>
        <li>To keep the business and tax records we are required to keep.</li>
        <li>To block spam and fraudulent requests.</li>
      </ul> },
      { id: "share", h: "Who receives it", body: <>
        <p>We do not sell or rent your information, and we do not share it for advertising. It only goes to the services we use to run the website and receive your request:</p>
        <ul>
          <li><strong>Cloudflare</strong> hosts the website, processes the form and delivers your request to our email.</li>
          <li><strong>Our email provider</strong> stores the message with your request.</li>
          <li><strong>ntfy</strong> sends a notification to our phone with your name, phone, ZIP code, services and language, so we can answer faster.</li>
          <li><strong>Google Fonts</strong> serves the fonts of the site, so Google receives your IP address when the page loads.</li>
          <li><strong>Phone carriers</strong> handle the calls and texts between you and us.</li>
        </ul>
        <p>We may also share information if the law requires it or to protect our rights and safety.</p>
      </> },
      { id: "texts", h: "Calls and text messages", body: <p>We use your phone number to answer your request and to coordinate your service. We do not add you to marketing lists without your permission. If you prefer that we stop texting you, just tell us. Your carrier's message and data rates may apply.</p> },
      { id: "keep", h: "How long we keep it", body: <p>We keep your information as long as we need it to answer you, provide the service and keep the records the law requires. Requests that do not turn into a job are deleted when we no longer need them.</p> },
      { id: "security", h: "Security", body: <p>The website uses an encrypted connection (HTTPS), and only we have access to the requests we receive. No system is 100% secure, so please do not send card numbers, Social Security numbers, ID documents or other sensitive information through the form or by text.</p> },
      { id: "choices", h: "Your choices", body: <p>You can ask us to tell you what information we have about you, to correct it or to delete it. Call or text {tel} and we will take care of it within a reasonable time. We may keep what we are required to keep by law, such as invoices.</p> },
      { id: "children", h: "Children", body: <p>Our services and this website are meant for adults. We do not knowingly collect information from children under 13.</p> },
      { id: "changes", h: "Changes to this policy", body: <p>If we change this policy, we will post the new version on this page and update the date at the top.</p> },
      { id: "contact", h: "Contact", body: <p>{BUSINESS.name}, operated by {BUSINESS.legalName}. Questions about your privacy: call or text {tel}.</p> },
    ],
    askH: "Questions about your information?", askP: "Call or text us and we'll help you.", call: "Call", text: "Text us",
  },
  es: {
    title: "Política de privacidad | Florida SunRinse",
    description: "Cómo Florida SunRinse recoge, usa y protege la información que nos envía por el formulario de cotización, llamadas y mensajes de texto.",
    kick: "Florida SunRinse", h: "Política de privacidad", updatedLabel: "Última actualización", updated: "18 de diciembre de 2026", tocH: "En esta página",
    intro: <>Esta política explica qué información recoge Florida SunRinse, operado por {BUSINESS.legalName} ("nosotros"), cuando usted usa floridasunrinse.com, nos llama o nos escribe por texto, y cómo la usamos. Solo pedimos lo necesario para darle una cotización y hacer el trabajo.</>,
    sections: [
      { id: "collect", h: "Información que recogemos", body: <>
        <p><strong>Formulario de cotización.</strong> Su nombre, teléfono, los servicios que seleccione, su código postal si lo añade, el idioma de la página que usó y el código de promoción aplicado.</p>
        <p><strong>Formulario de cotización detallada.</strong> Si lo usa, también puede incluir su correo electrónico, dirección, ciudad, tipo de propiedad, tamaño aproximado, cuándo prefiere el servicio y las notas que escriba.</p>
        <p><strong>Llamadas y mensajes de texto.</strong> Su número de teléfono, sus mensajes y las fotos que nos mande del área a limpiar.</p>
        <p><strong>Datos técnicos básicos.</strong> Como cualquier sitio web, nuestro proveedor de hosting recibe datos como su dirección IP, el tipo de navegador y las páginas que visita, para mostrar el sitio y protegerlo del spam y el abuso. No usamos cookies publicitarias, píxeles de seguimiento ni analíticas que lo sigan a otros sitios.</p>
      </> },
      { id: "use", h: "Cómo la usamos", body: <ul>
        <li>Para responder su solicitud y preparar su precio.</li>
        <li>Para programar, confirmar y hacer el servicio, y comunicarnos con usted sobre él.</li>
        <li>Para aplicar promociones como el 15% de descuento en la primera limpieza.</li>
        <li>Para guardar los registros de negocio e impuestos que la ley nos exige.</li>
        <li>Para bloquear spam y solicitudes fraudulentas.</li>
      </ul> },
      { id: "share", h: "Quién la recibe", body: <>
        <p>No vendemos ni alquilamos su información, y no la compartimos para publicidad. Solo llega a los servicios que usamos para operar el sitio y recibir su solicitud:</p>
        <ul>
          <li><strong>Cloudflare</strong> aloja el sitio, procesa el formulario y envía su solicitud a nuestro correo.</li>
          <li><strong>Nuestro proveedor de correo</strong> guarda el mensaje con su solicitud.</li>
          <li><strong>ntfy</strong> envía un aviso a nuestro teléfono con su nombre, teléfono, código postal, servicios e idioma, para responderle más rápido.</li>
          <li><strong>Google Fonts</strong> entrega las fuentes del sitio, por lo que Google recibe su dirección IP al cargar la página.</li>
          <li><strong>Las compañías telefónicas</strong> manejan las llamadas y mensajes entre usted y nosotros.</li>
        </ul>
        <p>También podemos compartir información si la ley lo exige o para proteger nuestros derechos y seguridad.</p>
      </> },
      { id: "texts", h: "Llamadas y mensajes de texto", body: <p>Usamos su número para responder su solicitud y coordinar su servicio. No lo añadimos a listas de mercadeo sin su permiso. Si prefiere que dejemos de escribirle, solo díganos. Pueden aplicarse las tarifas de mensajes y datos de su compañía telefónica.</p> },
      { id: "keep", h: "Cuánto tiempo la guardamos", body: <p>Guardamos su información mientras la necesitemos para responderle, hacer el servicio y mantener los registros que exige la ley. Las solicitudes que no se convierten en trabajo se borran cuando ya no las necesitamos.</p> },
      { id: "security", h: "Seguridad", body: <p>El sitio usa una conexión cifrada (HTTPS) y solo nosotros tenemos acceso a las solicitudes que recibimos. Ningún sistema es 100% seguro, así que no envíe números de tarjeta, de Seguro Social, documentos de identidad ni otra información delicada por el formulario o por texto.</p> },
      { id: "choices", h: "Sus opciones", body: <p>Puede pedirnos que le digamos qué información tenemos sobre usted, que la corrijamos o que la borremos. Llame o escriba al {tel} y lo atenderemos en un tiempo razonable. Podemos conservar lo que la ley nos obliga a guardar, como las facturas.</p> },
      { id: "children", h: "Menores de edad", body: <p>Nuestros servicios y este sitio están dirigidos a adultos. No recogemos a sabiendas información de menores de 13 años.</p> },
      { id: "changes", h: "Cambios a esta política", body: <p>Si cambiamos esta política, publicaremos la nueva versión en esta página y actualizaremos la fecha de arriba.</p> },
      { id: "contact", h: "Contacto", body: <p>{BUSINESS.name}, operado por {BUSINESS.legalName}. Preguntas sobre su privacidad: llame o escriba al {tel}.</p> },
    ],
    askH: "¿Preguntas sobre su información?", askP: "Llámenos o escríbanos y le ayudamos.", call: "Llamar", text: "Escribir",
  },
};

const terms: Record<Lang, Doc> = {
  en: {
    title: "Terms of Service | Florida SunRinse",
    description: "Terms for quotes, scheduling, the 15% first-cleaning offer, payment and results for Florida SunRinse exterior cleaning.",
    kick: "Florida SunRinse", h: "Terms of service", updatedLabel: "Last updated", updated: "December 18, 2026", tocH: "On this page",
    intro: <>These terms apply to the exterior cleaning services of Florida SunRinse, operated by {BUSINESS.legalName} ("we", "us"), in Tampa, Riverview, Brandon, Apollo Beach and nearby areas. By requesting a quote or booking a service, you agree to them. We wrote them in plain language so you know exactly what to expect.</>,
    sections: [
      { id: "services", h: "Our services", body: <p>We clean driveways, sidewalks and walkways, house siding and fences, and we seal concrete. We choose the method for each surface, such as pressure washing or low-pressure soft washing, to clean it without damaging it.</p> },
      { id: "quotes", h: "Quotes", body: <p>Quotes are free and based on the information and photos you send us or on our visit. A quote is valid for 30 days. If the area, surface or condition is different from what was described, we will tell you before starting and give you an updated price. No extra work is done without your approval.</p> },
      { id: "offer", h: "15% off your first cleaning", body: <ul>
        <li>The 15% discount (code SUNRINSE15) applies to the first service of new customers, once per household or property.</li>
        <li>It is taken off the quoted price of that first cleaning and cannot be combined with other discounts.</li>
        <li>It has no cash value and cannot be transferred.</li>
        <li>We may change or end the offer at any time, but we will honor quotes already sent with the discount for their 30 days.</li>
      </ul> },
      { id: "schedule", h: "Scheduling, weather and cancellations", body: <p>We may reschedule because of rain, storms or unsafe conditions, and we will contact you to choose a new date. If you need to cancel or reschedule, please let us know at least 24 hours in advance by calling or texting {tel}. If we arrive and cannot access the area or the water, we will agree on a new date with you.</p> },
      { id: "you", h: "What we need from you", body: <ul>
        <li>Access to the work area and to a working outdoor water spigot. The water used is billed on your normal water bill.</li>
        <li>Vehicles, furniture, potted plants, toys and other items moved away from the areas to be cleaned.</li>
        <li>Windows and doors closed, and pets kept inside during the service.</li>
        <li>Telling us about any known damage, loose paint, cracks, recent repairs, outdoor outlets or lights that are not sealed, or anything fragile near the work area.</li>
      </ul> },
      { id: "results", h: "Results", body: <p>We work to get every surface as clean as possible, but results depend on the surface and on the type and age of the stains. Some stains, such as old oil, rust, paint, burn marks or etching, may lighten without disappearing completely. Cleaning can make existing cracks, wear or old repairs more visible. We tell you what to expect before we start.</p> },
      { id: "conditions", h: "Pre-existing conditions", body: <p>We are not responsible for damage caused by pre-existing conditions, such as loose or failing paint, rotten or damaged wood, cracked or loose concrete or pavers, worn sealant, poorly sealed windows or doors, or loose fixtures. If we notice a problem before starting, we will tell you.</p> },
      { id: "plants", h: "Cleaning solutions and plants", body: <p>Some services use cleaning solutions. We rinse nearby plants and grass before and after applying them, but we cannot guarantee that very sensitive plants will not be affected.</p> },
      { id: "sealing", h: "Concrete sealing", body: <p>We only seal after cleaning, once the concrete is completely dry. Before we start, we tell you how long to keep foot and car traffic off. A sealer helps repel water and new stains, but it does not make the concrete stain-proof, and its life depends on sun, traffic and weather.</p> },
      { id: "payment", h: "Payment", body: <p>Payment is due when the work is finished, unless we agreed otherwise in writing. We accept the payment methods listed on your quote or invoice.</p> },
      { id: "satisfaction", h: "Satisfaction", body: <p>If something does not look right, tell us within 48 hours of the service and send photos. We will review it with you and, if it is within the agreed work, come back and fix it at no extra cost.</p> },
      { id: "damage", h: "Damage claims", body: <p>If you believe something was damaged during the service, tell us within 48 hours with photos, before any repair is made, so we can inspect it. To the extent the law allows, our responsibility for any claim is limited to the amount you paid for that service.</p> },
      { id: "photos", h: "Photos", body: <p>We may take before-and-after photos of the cleaned areas. We will only share them publicly, for example on our website or social media, if you agree, and we will not show house numbers, license plates or people.</p> },
      { id: "website", h: "Use of this website", body: <p>The information on this website is general. Prices are only given in a quote for your property. The text, photos and videos on this site belong to {BUSINESS.legalName} and may not be copied without permission.</p> },
      { id: "law", h: "Governing law", body: <p>These terms are governed by the laws of the State of Florida.</p> },
      { id: "changes", h: "Changes to these terms", body: <p>We may update these terms. The version posted on this page on the day you book is the one that applies to your service.</p> },
      { id: "contact", h: "Contact", body: <p>Questions about these terms: call or text {tel}. How we handle your information is explained in our <Link to={LEGAL_PATHS.en.privacy}>privacy policy</Link>.</p> },
    ],
    askH: "Questions before you book?", askP: "Call or text us and we'll explain anything.", call: "Call", text: "Text us",
  },
  es: {
    title: "Términos del servicio | Florida SunRinse",
    description: "Condiciones de cotización, programación, la oferta de 15% en la primera limpieza, pago y resultados de Florida SunRinse.",
    kick: "Florida SunRinse", h: "Términos del servicio", updatedLabel: "Última actualización", updated: "18 de diciembre de 2026", tocH: "En esta página",
    intro: <>Estos términos aplican a los servicios de limpieza exterior de Florida SunRinse, operado por {BUSINESS.legalName} ("nosotros"), en Tampa, Riverview, Brandon, Apollo Beach y áreas cercanas. Al pedir una cotización o reservar un servicio, usted los acepta. Los escribimos en lenguaje sencillo para que sepa exactamente qué esperar.</>,
    sections: [
      { id: "services", h: "Nuestros servicios", body: <p>Limpiamos entradas de auto (driveways), aceras y caminos, paredes exteriores de la casa y cercas, y sellamos concreto. Elegimos el método para cada superficie, como lavado a presión o lavado suave a baja presión, para limpiarla sin dañarla.</p> },
      { id: "quotes", h: "Cotizaciones", body: <p>Las cotizaciones son gratis y se basan en la información y las fotos que nos envía o en nuestra visita. Una cotización es válida por 30 días. Si el área, la superficie o su estado es diferente a lo descrito, se lo diremos antes de empezar y le daremos un precio actualizado. No hacemos trabajo extra sin su aprobación.</p> },
      { id: "offer", h: "15% de descuento en su primera limpieza", body: <ul>
        <li>El descuento de 15% (código SUNRINSE15) aplica al primer servicio de clientes nuevos, una vez por hogar o propiedad.</li>
        <li>Se descuenta del precio cotizado de esa primera limpieza y no se combina con otros descuentos.</li>
        <li>No tiene valor en efectivo y no se puede transferir.</li>
        <li>Podemos cambiar o terminar la oferta en cualquier momento, pero respetaremos las cotizaciones ya enviadas con el descuento durante sus 30 días.</li>
      </ul> },
      { id: "schedule", h: "Programación, clima y cancelaciones", body: <p>Podemos reprogramar por lluvia, tormentas o condiciones inseguras, y le contactaremos para escoger una nueva fecha. Si necesita cancelar o cambiar la fecha, avísenos con al menos 24 horas de anticipación llamando o escribiendo al {tel}. Si llegamos y no podemos acceder al área o al agua, acordaremos con usted una nueva fecha.</p> },
      { id: "you", h: "Lo que necesitamos de usted", body: <ul>
        <li>Acceso al área de trabajo y a una llave de agua exterior que funcione. El agua usada se cobra en su factura normal de agua.</li>
        <li>Autos, muebles, macetas, juguetes y otros objetos retirados de las áreas a limpiar.</li>
        <li>Ventanas y puertas cerradas, y mascotas adentro durante el servicio.</li>
        <li>Que nos avise de daños conocidos, pintura suelta, grietas, reparaciones recientes, enchufes o luces exteriores sin sellar, o cualquier cosa frágil cerca del área de trabajo.</li>
      </ul> },
      { id: "results", h: "Resultados", body: <p>Trabajamos para dejar cada superficie lo más limpia posible, pero los resultados dependen de la superficie y del tipo y la antigüedad de las manchas. Algunas manchas, como aceite viejo, óxido, pintura, quemaduras o corrosión, pueden aclararse sin desaparecer por completo. La limpieza puede hacer más visibles grietas, desgaste o reparaciones anteriores. Le decimos qué esperar antes de empezar.</p> },
      { id: "conditions", h: "Condiciones existentes", body: <p>No somos responsables por daños causados por condiciones que ya existían, como pintura suelta o en mal estado, madera podrida o dañada, concreto o adoquines agrietados o sueltos, sellador gastado, ventanas o puertas mal selladas, o accesorios flojos. Si notamos un problema antes de empezar, se lo diremos.</p> },
      { id: "plants", h: "Productos de limpieza y plantas", body: <p>Algunos servicios usan productos de limpieza. Enjuagamos las plantas y el césped cercanos antes y después de aplicarlos, pero no podemos garantizar que las plantas muy delicadas no se vean afectadas.</p> },
      { id: "sealing", h: "Sellado de concreto", body: <p>Solo sellamos después de limpiar, cuando el concreto está completamente seco. Antes de empezar, le decimos cuánto tiempo evitar el paso de personas y autos. El sellador ayuda a repeler el agua y las manchas nuevas, pero no hace el concreto a prueba de manchas, y su duración depende del sol, el tráfico y el clima.</p> },
      { id: "payment", h: "Pago", body: <p>El pago se hace al terminar el trabajo, salvo que hayamos acordado otra cosa por escrito. Aceptamos las formas de pago indicadas en su cotización o factura.</p> },
      { id: "satisfaction", h: "Satisfacción", body: <p>Si algo no se ve bien, avísenos dentro de las 48 horas después del servicio y envíenos fotos. Lo revisaremos con usted y, si es parte del trabajo acordado, volveremos a arreglarlo sin costo adicional.</p> },
      { id: "damage", h: "Reclamos por daños", body: <p>Si cree que algo se dañó durante el servicio, avísenos dentro de las 48 horas con fotos, antes de hacer cualquier reparación, para poder revisarlo. En la medida que la ley lo permita, nuestra responsabilidad por cualquier reclamo se limita a lo que usted pagó por ese servicio.</p> },
      { id: "photos", h: "Fotos", body: <p>Podemos tomar fotos de antes y después de las áreas limpiadas. Solo las compartiremos públicamente, por ejemplo en nuestro sitio o redes sociales, si usted está de acuerdo, y no mostraremos números de casa, placas de autos ni personas.</p> },
      { id: "website", h: "Uso de este sitio", body: <p>La información de este sitio es general. Los precios solo se dan en una cotización para su propiedad. Los textos, fotos y videos de este sitio pertenecen a {BUSINESS.legalName} y no se pueden copiar sin permiso.</p> },
      { id: "law", h: "Ley aplicable", body: <p>Estos términos se rigen por las leyes del Estado de Florida.</p> },
      { id: "changes", h: "Cambios a estos términos", body: <p>Podemos actualizar estos términos. La versión publicada en esta página el día que reserva es la que aplica a su servicio.</p> },
      { id: "contact", h: "Contacto", body: <p>Preguntas sobre estos términos: llame o escriba al {tel}. Cómo manejamos su información se explica en nuestra <Link to={LEGAL_PATHS.es.privacy}>política de privacidad</Link>.</p> },
    ],
    askH: "¿Preguntas antes de reservar?", askP: "Llámenos o escríbanos y le explicamos todo.", call: "Llamar", text: "Escribir",
  },
};

// Titles and descriptions for the pages built ahead of time (entry-server.tsx).
export const LEGAL_META = {
  privacy: { en: { title: privacy.en.title, description: privacy.en.description }, es: { title: privacy.es.title, description: privacy.es.description } },
  terms: { en: { title: terms.en.title, description: terms.en.description }, es: { title: terms.es.title, description: terms.es.description } },
};

function LegalPage({ doc, lang, switchHref }: { doc: Doc; lang: Lang; switchHref: string }) {
  return (
    <SiteShell lang={lang} title={doc.title} description={doc.description} switchHref={switchHref}>
      <section className="lg-hero">
        <div className="wrap">
          <p className="kick">{doc.kick}</p>
          <h1>{doc.h}</h1>
          <p className="upd">{doc.updatedLabel}: {doc.updated}</p>
        </div>
      </section>
      <div className="wrap lg">
        <aside className="lg-toc" aria-labelledby="toc-h">
          <p id="toc-h">{doc.tocH}</p>
          <ol>{doc.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.h}</a></li>)}</ol>
        </aside>
        <article className="lg-doc">
          <p className="lg-intro">{doc.intro}</p>
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}><span>{String(i + 1).padStart(2, "0")}</span>{s.h}</h2>
              {s.body}
            </section>
          ))}
          <div className="lg-ask">
            <div><h2>{doc.askH}</h2><p>{doc.askP}</p></div>
            <div className="acts">
              <a className="btn" href={BUSINESS.phoneHref}>{doc.call} {P}</a>
              <a className="btn line" href={BUSINESS.smsHref}>{doc.text}</a>
            </div>
          </div>
        </article>
      </div>
    </SiteShell>
  );
}

export function Privacy({ lang = "en" }: { lang?: Lang }) {
  return <LegalPage doc={privacy[lang]} lang={lang} switchHref={LEGAL_PATHS[lang === "en" ? "es" : "en"].privacy} />;
}

export function Terms({ lang = "en" }: { lang?: Lang }) {
  return <LegalPage doc={terms[lang]} lang={lang} switchHref={LEGAL_PATHS[lang === "en" ? "es" : "en"].terms} />;
}
