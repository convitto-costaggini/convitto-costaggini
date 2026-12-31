/* ════════════════════════════════════════════════════════
   PULIZIA DELL'APP — il sito non è più installabile come app.
   Su chi aveva già la versione precedente: toglie il service worker,
   cancella le copie salvate e la preferenza dell'invito.
   Non mostra nulla e non salva nulla.
   ════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  try {
    if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistrations) {
      navigator.serviceWorker.getRegistrations().then(function (rs) {
        rs.forEach(function (r) { r.unregister(); });
      }).catch(function () {});
    }
    if (window.caches && caches.keys) {
      caches.keys().then(function (k) {
        k.forEach(function (n) { if (/^convitto-/.test(n)) caches.delete(n); });
      }).catch(function () {});
    }
    localStorage.removeItem('convitto-app-v1');
  } catch (e) {}
})();

/* ════════════════════════════════════════════════════════
   ANTISPAM INTERNO (lato sito)
   Ai moduli pubblici che inviano i dati al gestionale (indirizzo
   script.google.com) e alle funzioni richiesta-accesso e iscrizione-alumni
   del database aggiunge il campo "tMs": i millisecondi trascorsi
   dall'apertura della pagina all'invio. Gestionale e funzioni lo usano per
   riconoscere gli invii istantanei dei bot (vedi AntispamInterno.gs).
   Non raccoglie nulla sul visitatore, non usa cookie né servizi esterni,
   non cambia il comportamento dei moduli. Se qualcosa va storto, l'invio
   parte comunque com'era.
   ════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  try {
    var t0 = Date.now();
    var fetchOriginale = window.fetch;
    if (typeof fetchOriginale !== 'function') return;
    window.fetch = function (input, init) {
      try {
        var url = (typeof input === 'string') ? input : ((input && input.url) || '');
        var destinazione = url.indexOf('script.google.com/') !== -1 ||
          /\/functions\/v1\/(richiesta-accesso|iscrizione-alumni)(\?|$)/.test(url);
        if (destinazione &&
            init && typeof init.body === 'string' && init.body.charAt(0) === '{') {
          var dati = JSON.parse(init.body);
          // Solo moduli pubblici: niente richieste dell'area admin (adminToken)
          // né del totem (token).
          if (dati && typeof dati === 'object' && !Array.isArray(dati) &&
              !dati.adminToken && !dati.token && dati.tMs === undefined) {
            dati.tMs = Date.now() - t0;
            init = Object.assign({}, init, { body: JSON.stringify(dati) });
          }
        }
      } catch (e) {}
      return fetchOriginale.call(this, input, init);
    };
  } catch (e) {}
})();

/* ═══════════════════════════════════════════════════════════════
   QUIZ: LA DOMANDA NUOVA SI VEDE DALL'INIZIO
   Quando si preme «Prossima» la domanda cambia, la pagina si accorcia e lo
   schermo resterebbe in fondo, sul piè di pagina. Regola unica per tutti i
   quiz: se il pulsante premuto sparisce perché il riquadro è stato
   ridisegnato, si torna all'inizio di quel riquadro.
   Non interviene se la pagina si sposta già da sola, se l'inizio si vede già
   o se, dopo una risposta, il riquadro è ancora ben visibile.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (!window.MutationObserver || !Element.prototype.closest) return;
  var AVANTI = /^\W*(prossim|avanti|successiv|passo successivo|sezione successiva|decisione successiva|domanda successiva|ultim|continua|vedi il|vediamo|risultato|concludi|chiudi l|fine|fatto|ho finito|com'è andata|inizia|comincia|si comincia|via|gioca|si parte|partiamo|riprova|rifai|ricomincia|rigioca|un altr|nuov|ancora)/i;
  var giaMossa = false, attesa = null, giro = 0, nativo = Element.prototype.scrollIntoView;
  /* se il quiz porta da sé lo schermo nel punto giusto, qui non si fa nulla */
  Element.prototype.scrollIntoView = function (o) {
    if (!(o && typeof o === 'object' && o.block === 'nearest')) giaMossa = true;
    return nativo.apply(this, arguments);
  };
  function visibile(e) { return e.isConnected && e.getClientRects().length > 0; }
  /* quanto spazio occupa in alto la barra fissa del sito */
  function sottoLaBarra() {
    var y = 0;
    document.elementsFromPoint(innerWidth / 2, 4).forEach(function (e) {
      for (; e && e !== document.body; e = e.parentElement) {
        var p = getComputedStyle(e).position;
        if (p === 'fixed' || p === 'sticky') { var b = e.getBoundingClientRect().bottom; if (b < innerHeight * 0.4) y = Math.max(y, b); }
      }
    });
    return y;
  }
  /* se cambiano le risposte e anche la domanda appena sopra, l'inizio è la domanda */
  function conLaDomanda(r, cambi) {
    var y = r.getBoundingClientRect().top, su = r;
    for (var p = r.parentElement; p && p !== document.body && p.tagName !== 'MAIN'; p = p.parentElement) {
      if (y - p.getBoundingClientRect().top > 220) break;
      if (cambi.some(function (c) { return c.type === 'childList' && p.contains(c.target) && !su.contains(c.target); })) su = p;
    }
    return su;
  }
  function controlla(cambi) {
    var a = attesa; if (!a || visibile(a.b)) return;
    chiudi();
    if (giaMossa) return;
    var r = null; for (var i = 0; i < a.su.length; i++) if (visibile(a.su[i])) { r = a.su[i]; break; }
    if (!r || r === document.body || r.tagName === 'MAIN') return;
    r = conLaDomanda(r, cambi);
    var q = r.getBoundingClientRect(), alto = sottoLaBarra(), basso = innerHeight;
    if (q.top >= alto - 4 && q.top < basso * 0.6) return;                       /* l'inizio si vede già */
    /* una scelta o una risposta: ci si sposta solo se il riquadro è finito quasi tutto sopra lo schermo */
    if (!a.avanti && (q.top >= alto || q.bottom > alto + (basso - alto) * 0.4)) return;
    allInizio(r);
    /* su un telefono lento uno scorrimento ancora in corso può riportare in fondo: si ricontrolla, finché nessuno tocca lo schermo */
    var n = ++giro;
    [160, 420].forEach(function (ms) {
      setTimeout(function () { if (n === giro && !giaMossa && visibile(r) && r.getBoundingClientRect().top < sottoLaBarra() - 4) allInizio(r); }, ms);
    });
  }
  /* se la domanda è corta, il piè di pagina resta sotto lo schermo invece di riempirlo */
  function allInizio(r) {
    var f = document.querySelector('body > footer') || document.querySelector('footer');
    if (f && !r.contains(f)) {
      f.style.marginTop = '';
      var base = parseFloat(getComputedStyle(f).marginTop) || 0;
      var manca = innerHeight - sottoLaBarra() - 14 - (f.getBoundingClientRect().top - r.getBoundingClientRect().top);
      if (manca > 0) f.style.marginTop = Math.ceil(base + manca) + 'px';
    }
    window.scrollTo({ top: Math.max(0, r.getBoundingClientRect().top + window.pageYOffset - sottoLaBarra() - 14), behavior: 'instant' });
  }
  function chiudi() { if (attesa) { attesa.oss.disconnect(); clearTimeout(attesa.t); attesa = null; } }
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (t) { window.addEventListener(t, function () { giro++; }, { capture: true, passive: true }); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button,[role="button"],[onclick]');
    chiudi(); giaMossa = false; giro++;
    if (!b || b.closest('header,nav,footer,dialog,[role="dialog"]')) return;
    var su = []; for (var p = b.parentElement; p; p = p.parentElement) su.push(p);
    var oss = new MutationObserver(controlla);
    attesa = { b: b, su: su, avanti: AVANTI.test((b.textContent || '').trim()), oss: oss, t: setTimeout(chiudi, 3000) };
    oss.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
  }, true);
})();
