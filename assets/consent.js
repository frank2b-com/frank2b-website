/* frank2b: Einwilligung für Microsoft Clarity (Besucheranalyse mit Cookies).
   Clarity wird erst geladen, wenn Besucher zustimmen. Ohne CLARITY_ID erscheint kein Banner. */
(function () {
  var CLARITY_ID = 'zrvqeabrm5';
  var KEY = 'f2b-consent';
  var MAX_AGE = 1000 * 60 * 60 * 24 * 180; // nach 6 Monaten erneut fragen
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    title: 'Cookies for site analytics',
    text: 'With your consent I use Microsoft Clarity to see how this site is used (clicks, scrolling, anonymised session recordings), so I can improve it. Visitor numbers without cookies are counted either way.',
    more: 'Privacy policy', href: '/en/privacy/', yes: 'Accept', no: 'Decline', settings: 'Cookie settings'
  } : {
    title: 'Cookies für die Besucheranalyse',
    text: 'Mit eurer Einwilligung nutze ich Microsoft Clarity, um zu sehen, wie die Seite genutzt wird (Klicks, Scrollen, anonymisierte Sitzungsaufzeichnungen), und sie zu verbessern. Besucherzahlen ohne Cookies werden in jedem Fall gezählt.',
    more: 'Datenschutzerklärung', href: '/datenschutz/', yes: 'Akzeptieren', no: 'Ablehnen', settings: 'Cookie-Einstellungen'
  };

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && v.t && Date.now() - v.t < MAX_AGE) return v.s;
    } catch (e) {}
    return null;
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify({s: s, t: Date.now()})); } catch (e) {} }

  function loadClarity() {
    if (!CLARITY_ID || window.__f2bClarity) return;
    window.__f2bClarity = true;
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('consentv2', {ad_Storage: 'denied', analytics_Storage: 'granted'});
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(CLARITY_ID);
    document.head.appendChild(s);
  }

  function revoke() {
    if (window.clarity) window.clarity('consentv2', {ad_Storage: 'denied', analytics_Storage: 'denied'});
    ['_clck', '_clsk', 'CLID', 'MUID'].forEach(function (c) {
      document.cookie = c + '=; Max-Age=0; path=/';
      document.cookie = c + '=; Max-Age=0; path=/; domain=.' + location.hostname.replace(/^www\./, '');
    });
  }

  var banner = null;
  function hide() { if (banner) { banner.remove(); banner = null; } }
  function decide(s) {
    var before = read();
    save(s);
    hide();
    if (s === 'granted') loadClarity();
    else if (before === 'granted' || window.__f2bClarity) { revoke(); location.reload(); }
  }

  function show() {
    if (banner || !CLARITY_ID) return;
    banner = document.createElement('div');
    banner.className = 'f2b-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-labelledby', 'f2b-consent-t');
    var h = document.createElement('p'); h.className = 'f2b-consent-t'; h.id = 'f2b-consent-t'; h.textContent = T.title;
    var p = document.createElement('p'); p.textContent = T.text + ' ';
    var a = document.createElement('a'); a.href = T.href; a.textContent = T.more; p.appendChild(a);
    var row = document.createElement('div'); row.className = 'f2b-consent-b';
    var no = document.createElement('button'); no.type = 'button'; no.className = 'btn sec'; no.textContent = T.no;
    var yes = document.createElement('button'); yes.type = 'button'; yes.className = 'btn sec'; yes.textContent = T.yes;
    no.addEventListener('click', function () { decide('denied'); });
    yes.addEventListener('click', function () { decide('granted'); });
    row.appendChild(no); row.appendChild(yes);
    banner.appendChild(h); banner.appendChild(p); banner.appendChild(row);
    document.body.appendChild(banner);
  }

  function addFooterLink() {
    if (!CLARITY_ID) return;
    var priv = document.querySelector('footer a[href="' + T.href + '"]');
    if (!priv || document.querySelector('.f2b-consent-link')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'f2b-consent-link'; b.textContent = T.settings;
    b.addEventListener('click', function () { hide(); show(); var f = banner && banner.querySelector('button'); if (f) f.focus(); });
    priv.parentNode.insertBefore(document.createTextNode(' · '), priv.nextSibling);
    priv.parentNode.insertBefore(b, priv.nextSibling.nextSibling);
  }

  function init() {
    addFooterLink();
    var s = read();
    if (s === 'granted') loadClarity();
    else if (s === null) show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
