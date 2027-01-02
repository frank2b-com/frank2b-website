/* Projekt-Check: Antworten -> Vorschlag (Baustein) + zwei Tipps. Läuft nur im Browser.
   ACHTUNG: Preise stehen auch auf /zusammenarbeit/ und /en/working-together/. Immer gemeinsam ändern. */
(function () {
  var EN = document.documentElement.lang === 'en';
  var T1 = EN ? '/en/guide/first-ten-retailers/' : '/ratgeber/erste-zehn-haendler/';
  var T2 = EN ? '/en/guide/retailer-terms/' : '/ratgeber/haendlerkonditionen/';
  var T3 = EN ? '/en/guide/repeat-orders/' : '/ratgeber/nachbestellungen/';

  var MOD = EN ? {
    evaluate: ['Evaluate', '€299', 'one-off, fixed price', ['Product and margin check for retail', 'Suitable channels and target customers', 'Clear next steps']],
    build: ['Build', 'from €790', 'one-off', ['Retailer terms and price list', 'Outreach copy', 'Further sales documents optional']],
    execute: ['Execute', '€990', 'one-off, fixed price', ['Up to 3 suitable retailers', 'Direct outreach and first conversations', 'Handover with a personal intro']],
    partnership: ['Partnership', 'from €499', 'per month, plus commission', ['Retainer: small fixed amount plus commission', 'New retailers and regions', 'Expanding existing partnerships']]
  } : {
    evaluate: ['Evaluate', '299 €', 'einmalig, Festpreis', ['Produkt und Marge im Händler-Check', 'Passende Kanäle und Zielkunden', 'Klare nächste Schritte']],
    build: ['Build', 'ab 790 €', 'einmalig', ['Händlerkonditionen und Preisliste', 'Texte für die Ansprache', 'Weitere Unterlagen optional']],
    execute: ['Execute', '990 €', 'einmalig, Festpreis', ['Bis zu 3 passende Händler', 'Direkte Ansprache und erste Gespräche', 'Übergabe mit persönlichem Intro']],
    partnership: ['Partnership', 'ab 499 €', 'im Monat, plus Provision', ['Retainer: kleiner Fixbetrag plus Provision', 'Neue Händler und Regionen', 'Bestehende Partner ausbauen']]
  };

  var WHY = EN ? {
    neu: 'Before we approach anyone, we check whether product, margin and channel fit together. That saves you detours.',
    neuReady: 'Your price list and product documents are in place. So we can go straight to talking to customers.',
    konditionen: 'Without clear terms, the first conversation gets stuck quickly. So we build your tools first.',
    kontakte: 'You are ready, what is missing is the right contacts. That is exactly where I step in.',
    kontakteOhne: 'You want contacts, but there is no trade price list yet. Buyers ask for it early on. So we build that first, then I open doors.',
    nachbestellung: 'Your retailers are there, now it is about sell-through and repeat orders. That takes someone who stays on it.',
    laufend: 'You need someone who works in your sales continuously, not just a one-off project.',
    unklar: 'That is perfectly fine. We take a look at product, margin and channels, then you know what comes next.'
  } : {
    neu: 'Bevor wir jemanden ansprechen, prüfen wir, ob Produkt, Marge und Kanal zusammenpassen. Das erspart dir Umwege.',
    neuReady: 'Preisliste und Produktunterlagen stehen schon. Dann können wir direkt mit Kunden ins Gespräch gehen.',
    konditionen: 'Ohne klare Konditionen stockt das erste Gespräch schnell. Deshalb bauen wir zuerst dein Rüstzeug.',
    kontakte: 'Du bist bereit, dir fehlen nur die richtigen Kontakte. Genau da packe ich an.',
    kontakteOhne: 'Du willst Kontakte, aber es gibt noch keine Händlerpreisliste. Danach wird früh gefragt. Deshalb bauen wir zuerst die, danach öffne ich Türen.',
    nachbestellung: 'Deine Händler sind da, jetzt geht es um Abverkauf und Nachbestellungen. Dafür braucht es jemanden, der dranbleibt.',
    laufend: 'Du brauchst jemanden, der laufend in deinem Vertrieb mitarbeitet, nicht nur ein einmaliges Projekt.',
    unklar: 'Das ist völlig in Ordnung. Wir schauen uns Produkt, Marge und Kanäle an, dann weißt du, was als Nächstes kommt.'
  };

  var NEXT = EN ? {
    evaluate: 'Possible next step: Build, if terms are missing, or straight to Execute.',
    build: 'Possible next step: Execute. I approach the first retailers.',
    execute: 'Possible next step: Partnership, if I should stay on it.',
    partnership: 'Not ready for something ongoing? We can also start with a single module.'
  } : {
    evaluate: 'Danach möglich: Build, falls Konditionen fehlen, oder direkt Execute.',
    build: 'Danach möglich: Execute. Ich spreche die ersten Händler an.',
    execute: 'Danach möglich: Partnership, wenn ich dranbleiben soll.',
    partnership: 'Noch nicht bereit für etwas Laufendes? Wir können auch mit einem einzelnen Baustein starten.'
  };

  /* [Titel, Text, Link, Linktext] */
  var TIP = EN ? {
    marge: ['Work your margin backwards', 'Take your shop price and deduct VAT, the retail margin (often 30 to 50%), production, shipping and packaging. What remains is what you earn per unit in retail.', T2 + '#calculate', 'See the worked example'],
    liste: ['Start where your customers are', 'Look at your shop data: where do your customers live? Look for retailers there first, because the demand already exists.', T1 + '#choose', 'How to choose retailers'],
    angebot: ['Put your terms on one page', 'Trade prices, minimum order, delivery time and payment terms. The same for everyone, so you do not negotiate from scratch each time.', T2 + '#checklist', 'To the checklist'],
    kontakt: ['Fewer retailers, but the right ones', 'Start with your 15 to 20 best matches. Keep the first message readable in 30 seconds and plan two reminders from the start.', T1 + '#first-contact', 'To the sample message'],
    schulung: ['Train the sales staff', '20 to 30 minutes are enough. Nobody likes to recommend something they cannot explain.', T3 + '#training', 'What belongs in the training'],
    anruf: ['Call before the shelf is empty', 'Once after 3 to 4 weeks: how is it going? And again after 6 to 8 weeks with a look at stock and a suggestion for the repeat order.', T3 + '#start', 'To the schedule'],
    firmen: ['Ask companies that already buy from you', 'Look through your orders for company addresses. Ask what they use your product for and who decides there. That shows you who else it suits.'],
    partner: ['Look for the same customers, not the same product', 'Good partners serve your target group but sell something different. Write down in one sentence what the partner gets out of it.'],
    firmenangebot: ['Make buying easy for companies', 'One page is enough: price by quantity, delivery time, payment terms and a direct contact person.']
  } : {
    marge: ['Rechne deine Marge rückwärts', 'Nimm deinen Shoppreis und zieh Umsatzsteuer, Händlerspanne (oft 30 bis 50 %), Herstellung, Versand und Verpackung ab. Was übrig bleibt, verdienst du pro Stück im Handel.', T2 + '#rechnen', 'Zum Rechenbeispiel'],
    liste: ['Starte dort, wo deine Kunden sind', 'Schau in deine Shopdaten: Wo wohnen deine Kundinnen und Kunden? Such dort zuerst Händler, denn die Nachfrage ist schon da.', T1 + '#auswaehlen', 'So wählst du Händler aus'],
    angebot: ['Bring deine Konditionen auf eine Seite', 'Händlerpreise, Mindestbestellmenge, Lieferzeit und Zahlungsziel. Für alle gleich, dann verhandelst du nicht jedes Mal neu.', T2 + '#checkliste', 'Zur Checkliste'],
    kontakt: ['Weniger Händler, dafür die richtigen', 'Starte mit deinen 15 bis 20 passendsten. Die erste Nachricht ist in 30 Sekunden gelesen, und zweimal Nachfassen planst du gleich mit ein.', T1 + '#erstkontakt', 'Zur Mustermail'],
    schulung: ['Schul das Verkaufspersonal', '20 bis 30 Minuten reichen. Niemand empfiehlt gern etwas, das er nicht erklären kann.', T3 + '#schulung', 'Was in die Schulung gehört'],
    anruf: ['Ruf an, bevor das Regal leer ist', 'Einmal nach 3 bis 4 Wochen: Wie läuft es? Und nach 6 bis 8 Wochen mit Blick auf den Bestand und einem Vorschlag für die Nachbestellung.', T3 + '#start', 'Zum Zeitplan'],
    firmen: ['Frag Firmen, die schon bei dir kaufen', 'Such in deinen Bestellungen nach Firmenadressen. Frag nach, wofür sie dein Produkt nutzen und wer dort entscheidet. So siehst du, zu wem es noch passt.'],
    partner: ['Such dieselben Kunden, nicht dasselbe Produkt', 'Gute Partner bedienen deine Zielgruppe, verkaufen aber etwas anderes. Schreib in einem Satz auf, was der Partner davon hat.'],
    firmenangebot: ['Mach Firmen den Einkauf leicht', 'Eine Seite genügt: Preis je Menge, Lieferzeit, Zahlungsziel und ein direkter Ansprechpartner.']
  };

  var TXT = EN ? {
    small: 'A smaller start for your budget: Evaluate for €299. That already gives you clear next steps.',
    monthly: 'You would like a monthly model: that is Partnership, from €499 per month plus commission. We can talk about it in the call.',
    scope: 'For business customers and cooperation partners, we agree the exact scope in the intro call.'
  } : {
    small: 'Kleiner Einstieg für dein Budget: Evaluate um 299 €. Auch damit hast du klare nächste Schritte.',
    monthly: 'Du möchtest ein monatliches Modell: Das ist Partnership, ab 499 € im Monat plus Provision. Das besprechen wir gern im Call.',
    scope: 'Bei Firmenkunden und Kooperationspartnern legen wir den genauen Umfang im Erstgespräch fest.'
  };

  /* stand: Schlüssel, wen/hat: Listen von Schlüsseln, budget: Schlüssel */
  function suggest(stand, wen, hat, budget) {
    var has = function (k) { return hat.indexOf(k) > -1; };
    var wants = function (k) { return wen.indexOf(k) > -1; };
    var known = hat.length > 0, noList = known && !has('preise');
    var onlyOther = wen.length > 0 && wen.every(function (k) { return k === 'firmen' || k === 'partner'; });
    var mod, why = stand, tips;

    if (stand === 'neu') {
      if (has('preise') && has('unterlagen')) { mod = 'execute'; why = 'neuReady'; tips = ['liste', 'kontakt']; }
      else { mod = 'evaluate'; tips = [has('preise') ? 'kontakt' : 'marge', 'liste']; }
    } else if (stand === 'konditionen') { mod = 'build'; tips = ['marge', 'angebot']; }
    else if (stand === 'kontakte') {
      if (noList && !onlyOther) { mod = 'build'; why = 'kontakteOhne'; tips = ['angebot', 'liste']; }
      else { mod = 'execute'; tips = ['liste', 'kontakt']; }
    } else if (stand === 'nachbestellung') { mod = 'partnership'; tips = ['anruf', 'schulung']; }
    else if (stand === 'laufend') { mod = 'partnership'; tips = [has('haendler') ? 'anruf' : 'liste', 'kontakt']; }
    else { mod = 'evaluate'; why = 'unklar'; tips = ['marge', 'liste']; }

    if (onlyOther && stand !== 'nachbestellung') {
      tips = wants('firmen') && wants('partner') ? ['firmen', 'partner'] : wants('firmen') ? ['firmen', 'firmenangebot'] : ['partner', 'firmen'];
    }
    var notes = [];
    if (budget === 'klein' && mod !== 'evaluate') notes.push(TXT.small);
    if (budget === 'monat' && mod !== 'partnership') notes.push(TXT.monthly);
    if (onlyOther && mod === 'execute') notes.push(TXT.scope);
    return {
      key: mod, mod: MOD[mod], why: WHY[why], next: NEXT[mod], notes: notes,
      tips: tips.map(function (k) { return TIP[k]; })
    };
  }
  window.f2bCheck = suggest;

  var f = document.getElementById('f'); if (!f) return;
  var $ = function (id) { return document.getElementById(id); };
  var res = $('res'), err = $('err'), btn = f.querySelector('button[type=submit]');
  var t = new Date(); $('s').min = new Date(t.getTime() - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

  function picked(n) { return [].slice.call(f.querySelectorAll('input[name="_' + n + '"]:checked')); }
  function keys(n) { return picked(n).map(function (i) { return i.dataset.k; }); }
  function li(ul, s) { var e = document.createElement('li'); e.textContent = s; ul.appendChild(e); }

  /* „Noch nichts davon“ und die anderen Antworten schließen sich aus */
  f.addEventListener('change', function (e) {
    if (e.target.name !== '_vorhanden' || !e.target.checked) return;
    picked('vorhanden').forEach(function (i) {
      if (i !== e.target && (i.dataset.k === 'nichts') !== (e.target.dataset.k === 'nichts')) i.checked = false;
    });
  });

  function show(r) {
    $('r-mod').textContent = r.mod[0]; $('r-price').textContent = r.mod[1]; $('r-unit').textContent = r.mod[2];
    $('r-why').textContent = r.why; $('r-next').textContent = r.next;
    $('r-list').textContent = ''; r.mod[3].forEach(function (s) { li($('r-list'), s); });
    $('r-notes').textContent = '';
    r.notes.forEach(function (s) { var p = document.createElement('p'); p.textContent = s; $('r-notes').appendChild(p); });
    $('r-tips').textContent = '';
    r.tips.forEach(function (x) {
      var l = document.createElement('li'), b = document.createElement('b'), p = document.createElement('p');
      b.textContent = x[0]; p.textContent = x[1]; l.appendChild(b); l.appendChild(p);
      if (x[2]) { var a = document.createElement('a'); a.href = x[2]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = x[3]; l.appendChild(a); }
      $('r-tips').appendChild(l);
    });
    f.hidden = true; res.hidden = false; $('r-h').focus({preventScroll: true}); res.scrollIntoView({block: 'start'});
  }

  f.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!f.reportValidity()) return;
    if (f.elements['bot-field'].value) return;
    ['stand', 'wen', 'vorhanden'].forEach(function (n) { f.elements[n].value = picked(n).map(function (i) { return i.value; }).join(', '); });
    var r = suggest(keys('stand')[0], keys('wen'), keys('vorhanden'), f.elements.budget.selectedOptions[0].dataset.k || '');
    var d = {access_key: 'dab11794-0c93-44b5-9b9d-b8a1b5e0a846', from_name: 'frank2b Website', botcheck: ''};
    new FormData(f).forEach(function (v, k) { if (k.charAt(0) !== '_' && k !== 'form-name' && k !== 'bot-field') d[k] = v; });
    d.vorschlag = r.mod[0] + ' (' + r.mod[1] + ')';
    d.tipps = r.tips.map(function (x) { return x[0]; }).join(' | ');
    d.subject = 'Neuer Projekt-Check: ' + (d.firma || d.name || d.email); d.replyto = d.email;
    btn.disabled = true; err.classList.remove('show');
    try {
      var x = await fetch('https://api.web3forms.com/submit', {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(d)});
      if (!x.ok) throw 0;
      show(r); f.reset();
    } catch (_) { err.classList.add('show'); }
    btn.disabled = false;
  });
})();
