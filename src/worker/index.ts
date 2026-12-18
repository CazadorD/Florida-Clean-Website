import { Hono } from "hono";
import { EmailMessage } from "cloudflare:email";

const FROM = "quotes@floridasunrinse.com";
const TO = "mservicioselites@gmail.com";

const app = new Hono<{ Bindings: Env }>();

const clean = (v: unknown, max = 500) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

app.post("/api/quote", async (c) => {
  const body = await c.req.json<Record<string, unknown>>().catch(() => null);
  if (!body) return c.json({ ok: false, error: "Invalid request." }, 400);
  // Honeypot: bots fill the hidden field; pretend success.
  if (clean(body._gotcha)) return c.json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  if (!name || phone.replace(/\D/g, "").length < 10) return c.json({ ok: false, error: "Enter your name and a valid phone number." }, 400);
  const email = clean(body.email, 200);
  const city = clean(body.city, 120);

  // Only fields the visitor filled in; services and language are always shown.
  const lines = [
    ["Name", name], ["Phone", phone], ["Email", email],
    ["Address", clean(body.address, 300)], ["City", city], ["ZIP", clean(body.zipCode, 20)],
    ["Services", clean(body.services) || "(none selected)"], ["Property type", clean(body.propertyType)],
    ["Square footage", clean(body.squareFootage)], ["When", clean(body.urgency)],
    ["Promo code", clean(body.promoCode, 40)], ["Language", clean(body.language, 20) || "English"],
  ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  const message = String(body.message ?? "").trim().slice(0, 5000);
  const text = `New quote request from floridasunrinse.com\n\n${lines.join("\n")}\n${message ? `\nMessage:\n${message}\n` : ""}`;

  const where = city || clean(body.zipCode, 20);
  const subject = `Florida SunRinse estimate - ${name}${where ? ` - ${where}` : ""}${clean(body.language, 20) === "Spanish" ? " (Español)" : ""}`;
  const raw = [
    `From: Florida SunRinse Website <${FROM}>`,
    `To: ${TO}`,
    ...(email && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ? [`Reply-To: ${email}`] : []),
    `Subject: =?UTF-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@floridasunrinse.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    btoa(unescape(encodeURIComponent(text))).replace(/.{76}/g, "$&\r\n"),
  ].join("\r\n");

  // Optional WhatsApp alert through CallMeBot. It runs only when both secrets are set,
  // in the background, so a WhatsApp problem never blocks or breaks the email.
  const waKey = c.env.CALLMEBOT_APIKEY, waPhone = c.env.WHATSAPP_PHONE;
  if (waKey && waPhone) {
    const services = clean(body.services, 200);
    const wa = [
      "New Florida SunRinse lead",
      `Name: ${name}`, `Phone: ${phone}`,
      services && `Services: ${services}`,
      where && `Area: ${where}`,
      clean(body.promoCode, 40) && `Promo: ${clean(body.promoCode, 40)}`,
      clean(body.language, 20) === "Spanish" && "Idioma: Español",
    ].filter(Boolean).join("\n");
    const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(waPhone)}&text=${encodeURIComponent(wa)}&apikey=${encodeURIComponent(waKey)}`;
    c.executionCtx.waitUntil(
      fetch(url).then((r) => { if (!r.ok) console.error("whatsapp alert failed", r.status); })
        .catch((err) => console.error("whatsapp alert failed", err)),
    );
  }

  // Optional phone push alert through ntfy (free app). Runs only when the NTFY_TOPIC secret is set,
  // in the background, so it never blocks or breaks the email. Keep the topic name secret.
  const topic = c.env.NTFY_TOPIC;
  if (topic) {
    const services = clean(body.services, 200);
    const lang = clean(body.language, 20);
    const note = [
      `${name} - ${phone}`,
      services && `Services: ${services}`,
      where && `Area: ${where}`,
      clean(body.promoCode, 40) && `Promo: ${clean(body.promoCode, 40)}`,
      lang === "Spanish" && "Idioma: Español",
    ].filter(Boolean).join("\n");
    c.executionCtx.waitUntil(
      fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
        method: "POST",
        headers: {
          Title: "New quote request - Florida SunRinse", Priority: "high", Tags: "bell", Click: `tel:${phone.replace(/[^\d+]/g, "")}`,
          // ntfy.sh limits anonymous requests per IP, and Workers share IPs, so send with the owner's ntfy access token.
          ...(c.env.NTFY_TOKEN ? { Authorization: `Bearer ${c.env.NTFY_TOKEN}` } : {}),
        },
        body: note,
      }).then(async (r) => { if (!r.ok) console.error("ntfy alert failed", r.status, (await r.text().catch(() => "")).slice(0, 200)); })
        .catch((err) => console.error("ntfy alert failed", err)),
    );
  }

  try {
    await c.env.QUOTE_EMAIL.send(new EmailMessage(FROM, TO, raw));
  } catch (err) {
    console.error("send_email failed", err);
    return c.json({ ok: false, error: "We couldn't send your request. Please try again or call us." }, 502);
  }
  return c.json({ ok: true });
});

export default app;
