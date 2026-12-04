// Cloudflare Pages Function. Benoetigt die Umgebungsvariable BREVO_API_KEY
// (in Cloudflare unter Settings > Variables and Secrets als Secret hinterlegt, nie im Code).
const TO = { email: "frank@frank2b.com", name: "Frank Ellerkamm" };
const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const okMail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
async function brevo(env, body) {
  const r = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) console.log("Brevo-Fehler", r.status, await r.text());
  return r.ok;
}
const res = (status, msg) => new Response(msg, { status, headers: { "content-type": "text/plain; charset=utf-8" } });

const LABELS = { name: "Name", firma: "Unternehmen", email: "E-Mail", wen: "Gesuchte Geschäftskunden", bereiche: "Bereiche", tempo: "Tempo", start: "Start", budget: "Budget", nachricht: "Nachricht", sprache: "Sprache" };
export async function onRequestPost({ request, env }) {
  const f = await request.formData();
  if (f.get("bot-field")) return res(200, "ok");
  const email = String(f.get("email") || "").trim();
  if (!okMail(email)) return res(400, "invalid");
  if (!env.BREVO_API_KEY) return res(500, "not configured");
  const rows = Object.entries(LABELS)
    .filter(([k]) => f.get(k))
    .map(([k, l]) => `<tr><td style="padding:4px 12px 4px 0;color:#666;vertical-align:top">${l}</td><td style="padding:4px 0">${esc(f.get(k)).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  const ok = await brevo(env, {
    sender: { name: "frank2b Website", email: "frank@frank2b.com" },
    to: [TO],
    replyTo: { email, name: String(f.get("name") || email) },
    subject: `Neuer Projekt-Check: ${String(f.get("firma") || f.get("name") || email)}`,
    htmlContent: `<p>Neuer Projekt-Check von frank2b.com:</p><table>${rows}</table>`,
    tags: ["projekt-check"],
  });
  return ok ? res(200, "ok") : res(502, "send failed");
}
