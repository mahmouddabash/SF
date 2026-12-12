// POST /api/commission — receives the commission form and emails it to the artist.
//
// Setup (Cloudflare dashboard → this Pages project → Settings → Variables and Secrets, Production):
//   RESEND_API_KEY  (secret)  API key from resend.com. With Resend's free test sender,
//                             mail can only go to the address the Resend account was made with,
//                             so create that account with the artist's email.
//   TO_EMAIL        (optional) where requests go. Default: safiyahxf@gmail.com
//   FROM_EMAIL      (optional) sender. Default: Resend's test sender, which needs no domain.
// Without RESEND_API_KEY the endpoint answers 503 and the page offers email / Instagram instead.

const LIMITS = { name: 100, contact: 150, type: 60, deliver: 60, city: 200, notes: 1500, lang: 2 };
const TYPES = ["Commissioned piece", "From a photo", "Buy an available piece", "Other",
  "عمل حسب الطلب", "رسمة من صورة", "شراء لوحة متاحة", "أخرى"];
const DELIVERS = ["Delivery", "Pickup", "Digital file", "توصيل", "استلام شخصي", "ملف رقمي"];
const MAX_BODY = 8 * 1024;
const MIN_FILL_MS = 3000;          // a person takes longer than this to fill the form
const RATE = { max: 5, windowSec: 600 }; // per visitor IP, per Cloudflare location

const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});

const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const isEmail = s => /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/.test(s);
const isPhone = s => /^\+?[\d\s\-()]{7,20}$/.test(s);

async function overLimit(request) {
  if (typeof caches === "undefined" || !caches.default) return false;
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const key = new Request("https://rate-limit.internal/commission/" + encodeURIComponent(ip));
  const hit = await caches.default.match(key);
  const count = hit ? parseInt(await hit.text(), 10) || 0 : 0;
  if (count >= RATE.max) return true;
  await caches.default.put(key, new Response(String(count + 1), {
    headers: { "cache-control": `max-age=${RATE.windowSec}` },
  }));
  return false;
}

export async function onRequestPost({ request, env }) {
  // Same-site only: the form on this site, not someone else's page.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return json(403, { error: "origin" });

  const len = parseInt(request.headers.get("content-length") || "0", 10);
  if (len > MAX_BODY) return json(413, { error: "too_large" });

  let data;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return json(413, { error: "too_large" });
    data = JSON.parse(raw);
  } catch { return json(400, { error: "bad_json" }); }
  if (!data || typeof data !== "object") return json(400, { error: "bad_json" });

  // Bots: hidden field filled, or submitted impossibly fast. Answer "ok" so they learn nothing.
  if (data.website) return json(200, { ok: true });
  const started = Number(data.started);
  if (!started || Date.now() - started < MIN_FILL_MS) return json(200, { ok: true });

  const f = {};
  for (const k of Object.keys(LIMITS)) f[k] = String(data[k] ?? "").trim().slice(0, LIMITS[k]);
  if (!f.name) return json(422, { error: "name" });
  if (!isEmail(f.contact) && !isPhone(f.contact)) return json(422, { error: "contact" });
  if (!TYPES.includes(f.type)) f.type = "Other";
  if (!DELIVERS.includes(f.deliver)) f.deliver = "—";
  const lang = f.lang === "ar" ? "ar" : "en";

  if (await overLimit(request)) return json(429, { error: "rate" });
  if (!env.RESEND_API_KEY) return json(503, { error: "not_configured" });

  const rows = [
    ["Name", f.name], ["Contact", f.contact], ["Type", f.type],
    ["Receiving", f.deliver], ["City / address", f.city || "—"],
    ["Language", lang === "ar" ? "Arabic" : "English"],
  ];
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222">
    <h2 style="font-weight:600">New commission request</h2>
    <table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) =>
      `<tr><td style="color:#777;vertical-align:top">${k}</td><td><b>${esc(v)}</b></td></tr>`).join("")}</table>
    <p style="color:#777;margin:18px 0 6px">Details</p>
    <div style="white-space:pre-wrap;border-left:3px solid #34557A;padding:8px 12px">${esc(f.notes || "—")}</div>
    <p style="color:#999;font-size:12px;margin-top:24px">Sent from the commission form on safiyahfathy.pages.dev</p></div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nDetails:\n${f.notes || "—"}`;

  const email = {
    from: env.FROM_EMAIL || "Unspoken Emotions <onboarding@resend.dev>",
    to: [env.TO_EMAIL || "safiyahxf@gmail.com"],
    subject: `Commission request — ${f.name}`.replace(/[\r\n]/g, " "),
    html, text,
  };
  if (isEmail(f.contact)) email.reply_to = f.contact;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify(email),
    });
    if (!r.ok) {
      console.log("resend error", r.status, (await r.text()).slice(0, 300));
      return json(502, { error: "send_failed" });
    }
  } catch (e) {
    console.log("resend unreachable", String(e));
    return json(502, { error: "send_failed" });
  }
  return json(200, { ok: true });
}

export const onRequest = () => json(405, { error: "method" });
