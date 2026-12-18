interface Env {
  QUOTE_EMAIL: SendEmail;
  ASSETS: Fetcher;
  /** Optional: CallMeBot WhatsApp API key (wrangler secret). */
  CALLMEBOT_APIKEY?: string;
  /** Optional: WhatsApp number for lead alerts, e.g. +18135551234 (wrangler secret). */
  WHATSAPP_PHONE?: string;
  /** Optional: secret ntfy topic for phone push alerts (wrangler secret). */
  NTFY_TOPIC?: string;
}
