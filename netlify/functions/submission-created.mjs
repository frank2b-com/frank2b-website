// Wird von Netlify automatisch nach jeder bestaetigten Formular-Einsendung aufgerufen.
// Schickt neuen Newsletter-Abonnenten eine Bestaetigungsmail ueber Brevo.
// Benoetigt die Umgebungsvariable BREVO_API_KEY (in Netlify hinterlegt, nie im Code).

const CAL = "https://calendly.com/frank2b/30min";
const LI = "https://www.linkedin.com/in/frank-ellerkamm/";
const SENDER = { name: "Frank Ellerkamm | frank2b", email: "frank@frank2b.com" };

const LOGO = "https://frank2b.com/brand/frank2b-icon-signatur.png";
const sig = (home, homeLabel) =>
  `<table cellpadding="0" cellspacing="0" border="0"><tr>` +
  `<td style="padding-right:12px;vertical-align:middle"><img src="${LOGO}" width="72" height="30" alt="frank2b"></td>` +
  `<td style="border-left:2px solid #E8590C;padding-left:12px;vertical-align:middle">` +
  `Frank Ellerkamm | frank2b<br>building business. opening doors.<br>` +
  `+43 677 63463661 | <a href="mailto:frank@frank2b.com">frank@frank2b.com</a><br>` +
  `<a href="${home}">${homeLabel}</a> | <a href="${LI}">LinkedIn</a></td></tr></table>`;

const MAILS = {
  de: {
    subject: "Danke für deine Anmeldung zum frank2b-Newsletter",
    html:
      `<p>Hallo,</p>` +
      `<p>danke, dass du dich für den frank2b-Newsletter angemeldet hast. Deine Anmeldung ist gut angekommen.</p>` +
      `<p>Im Newsletter teile ich ab und zu, was ich beim Aufbau von B2B-Vertrieb erlebe: wie Unternehmen neue Händler, Firmenkunden und Partner gewinnen, Beispiele aus meinen Projekten und kurze Tipps aus der Praxis. Kein Spam, und abmelden kannst du dich jederzeit.</p>` +
      `<p>Falls du gerade ein konkretes Vertriebsthema hast, <a href="${CAL}">buch dir hier gerne 30 Minuten</a> für ein erstes Kennenlernen.</p>` +
      `<p>Du hast dich gar nicht selbst angemeldet? Dann antworte einfach kurz auf diese Mail und ich lösche deine Adresse.</p>` +
      `<p>Viele Grüße<br>Frank</p>` +
      sig("https://frank2b.com", "Zur Homepage"),
  },
  en: {
    subject: "Thanks for signing up for the frank2b newsletter",
    html:
      `<p>Hi,</p>` +
      `<p>thanks for signing up for the frank2b newsletter. Your sign-up has arrived safely.</p>` +
      `<p>Every now and then I share what I see while building B2B sales: how companies win new retailers, business customers and partners, examples from my projects and short practical tips. No spam, and you can unsubscribe at any time.</p>` +
      `<p>If you have a specific sales topic right now, <a href="${CAL}">feel free to book 30 minutes here</a> to get to know each other.</p>` +
      `<p>You didn't sign up yourself? Just reply briefly to this e-mail and I will delete your address.</p>` +
      `<p>Best regards<br>Frank</p>` +
      sig("https://frank2b.com/en/", "Website"),
  },
};

export const handler = async (event) => {
  let payload;
  try {
    payload = JSON.parse(event.body).payload;
  } catch {
    return { statusCode: 200, body: "no payload" };
  }
  if (!payload || payload.form_name !== "newsletter") return { statusCode: 200, body: "skip" };

  const data = payload.data || {};
  const email = String(data.email || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || data.einwilligung !== "ja") {
    return { statusCode: 200, body: "invalid" };
  }
  const key = process.env.BREVO_API_KEY;
  if (!key) {
    console.log("BREVO_API_KEY fehlt, keine Bestaetigungsmail gesendet");
    return { statusCode: 200, body: "no key" };
  }
  const m = MAILS[data.sprache === "en" ? "en" : "de"];
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": key, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: SENDER,
      replyTo: { email: "frank@frank2b.com", name: "Frank Ellerkamm" },
      to: [{ email }],
      subject: m.subject,
      htmlContent: m.html,
      tags: ["newsletter-willkommen"],
    }),
  });
  if (!res.ok) console.log("Brevo-Fehler", res.status, await res.text());
  return { statusCode: 200, body: "ok" };
};
