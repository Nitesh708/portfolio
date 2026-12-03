// Sends a WhatsApp notification (Meta WhatsApp Cloud API) when the resume is opened.
// Secrets live in Netlify environment variables, never in the browser bundle:
//   WHATSAPP_TOKEN        permanent access token (System User)
//   WHATSAPP_PHONE_ID     phone number ID of the Cloud API sender number
//   WHATSAPP_TO           your own number, digits only with country code, e.g. 916266794162
//   WHATSAPP_TEMPLATE     approved template name with ONE body variable {{1}} (default: resume_download)
//   WHATSAPP_TEMPLATE_LANG template language code (default: en)

const clean = (v, max = 120) =>
  String(v ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  const { WHATSAPP_TOKEN, WHATSAPP_PHONE_ID, WHATSAPP_TO } = process.env;
  if (!WHATSAPP_TOKEN || !WHATSAPP_PHONE_ID || !WHATSAPP_TO) {
    return { statusCode: 500, body: "Notification not configured" };
  }

  let client = {};
  try {
    client = JSON.parse(event.body || "{}");
  } catch {
    /* ignore bad body */
  }

  // Location comes from Netlify's edge, so no third-party IP lookup is needed.
  let place = "Unknown";
  try {
    const geo = JSON.parse(
      Buffer.from(event.headers["x-nf-geo"] || "", "base64").toString("utf8")
    );
    place = [geo.city, geo.subdivision?.name, geo.country?.name]
      .filter(Boolean)
      .join(", ");
  } catch {
    /* no geo header (e.g. local dev) */
  }
  const ip = event.headers["x-nf-client-connection-ip"] || "";

  // Template variables can't contain newlines, so send one compact line.
  const summary = clean(
    `${place || "Unknown"} (${ip}) | ${clean(client.browser, 60)} | ${clean(
      client.language,
      10
    )} | ${clean(client.screen, 12)} | from ${clean(client.referrer || "direct", 40)} | ${new Date().toISOString()}`,
    900
  );

  const res = await fetch(
    `https://graph.facebook.com/v21.0/${WHATSAPP_PHONE_ID}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: WHATSAPP_TO,
        type: "template",
        template: {
          name: process.env.WHATSAPP_TEMPLATE || "resume_download",
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "en" },
          components: [
            { type: "body", parameters: [{ type: "text", text: summary }] },
          ],
        },
      }),
    }
  );

  if (!res.ok) {
    console.error("WhatsApp API error:", res.status, await res.text());
    return { statusCode: 502, body: "Failed to send" };
  }
  return { statusCode: 200, body: "ok" };
};
