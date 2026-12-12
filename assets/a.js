/* frank2b: eigene, cookielose Besuchsmessung. Speichert nichts auf dem Gerät
   (keine Cookies, kein localStorage) und erkennt Besucher nicht wieder. */
(function () {
  if (navigator.webdriver || /bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent)) return;
  var EP = '/api/e';
  var v = Math.random().toString(36).slice(2) + Date.now().toString(36);
  var activeMs = 0, since = document.hidden ? 0 : Date.now(), maxScroll = 0, internal = false;

  function send(o) {
    o.v = v; o.p = location.pathname;
    var body = JSON.stringify(o);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(EP, new Blob([body], {type: 'text/plain'}))) return;
    } catch (e) {}
    try { fetch(EP, {method: 'POST', body: body, keepalive: true, headers: {'content-type': 'text/plain'}}); } catch (e) {}
  }
  function refHost() {
    try {
      var u = new URL(document.referrer);
      return u.hostname === location.hostname ? '(intern)' : u.hostname.replace(/^www\./, '');
    } catch (e) { return ''; }
  }
  function scrollPct() {
    var d = document.documentElement, h = Math.max(d.scrollHeight, document.body ? document.body.scrollHeight : 0);
    if (!h) return 0;
    return Math.min(100, Math.round((window.scrollY + window.innerHeight) / h * 100));
  }
  function tick() { if (since) { activeMs += Date.now() - since; since = Date.now(); } }
  function end() {
    tick();
    send({t: 'end', d: Math.round(activeMs / 1000), s: maxScroll, x: internal ? 0 : 1});
  }

  var utm = new URLSearchParams(location.search).get('utm_source') || '';
  send({t: 'view', r: utm ? 'utm:' + utm : refHost(), l: document.documentElement.lang || '', w: window.innerWidth});
  maxScroll = scrollPct();

  window.addEventListener('scroll', function () { var s = scrollPct(); if (s > maxScroll) maxScroll = s; }, {passive: true});
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { end(); since = 0; } else { since = Date.now(); }
  });
  window.addEventListener('pagehide', function () { if (!document.hidden) end(); });

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('a,button') : null;
    if (!el) return;
    var href = el.getAttribute('href') || '';
    var label = (el.getAttribute('data-track') || el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    var target = 'button';
    if (el.tagName === 'A') {
      if (/calendly\.com/i.test(href)) target = 'calendly';
      else if (/wa\.me|whatsapp/i.test(href)) target = 'whatsapp';
      else if (/linkedin\.com/i.test(href)) target = 'linkedin';
      else if (/^mailto:/i.test(href)) target = 'mail';
      else if (/^tel:/i.test(href)) target = 'telefon';
      else if (href.charAt(0) === '#') target = 'anker ' + href;
      else {
        try {
          var u = new URL(href, location.href);
          if (u.hostname === location.hostname) { target = u.pathname; if (u.pathname !== location.pathname) internal = true; }
          else target = 'extern ' + u.hostname;
        } catch (e) { target = 'link'; }
      }
    }
    send({t: 'click', k: label, g: target});
  }, true);

  document.addEventListener('submit', function (ev) {
    var f = ev.target;
    send({t: 'form', f: (f.getAttribute('id') || f.getAttribute('name') || f.getAttribute('aria-label') || 'formular').slice(0, 40)});
  }, true);
})();
