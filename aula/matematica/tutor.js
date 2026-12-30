/* ════════════════════════════════════════════════════════════
   AULA · Matematica · il tutor «una domanda alla volta», comune a tutte le tappe.
   var T = TUTOR.crea(area, { altro: fn, allenati: 'url#allenati' });
   T.avvia({ testata: html, passi: [...], fine: html }, scorriA);
   Ogni passo: { titolo, testo, ctx?: html, tipo: 'num'|'frac'|'scelta'|'multi'|'esp',
     opzioni?: [[valore, etichetta]], primi?: [..] (per multi/esp),
     verifica(v) → {ok, msg}, aiuti: [html], rivela() → html, spiega: html, lav?: html }
   Nessun invio, nessun salvataggio.
   ════════════════════════════════════════════════════════════ */
window.TUTOR = (function () {
  'use strict';
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function crea(area, opz) {
    opz = opz || {};
    var TT = null;
    function lavagna() { return TT.lav.length ? '<div class="tt-lav"><p class="tt-et">La tua lavagna</p>' + TT.lav.map(function (x) { return '<p class="mm-lav">' + x + '</p>'; }).join('') + '</div>' : ''; }
    function campo(p) {
      var ok = '<button type="submit" class="fz-btn">Controlla</button>';
      if (p.tipo === 'esp') return '<div class="mm-esp">' + p.primi.map(function (q) { return '<span class="mm-e"><b>' + q + '</b><input type="number" inputmode="numeric" min="0" max="30" data-p="' + q + '" aria-label="Esponente di ' + q + '"/></span>'; }).join('<span class="mm-per" aria-hidden="true">·</span>') + '</div>' + ok;
      if (p.tipo === 'multi') return '<div class="tt-sc" role="group" aria-labelledby="tt-q">' + p.primi.map(function (q) { return '<button type="button" class="fz-chip" data-m="' + q + '" aria-pressed="' + (TT.sel.indexOf(q) >= 0) + '">' + q + '</button>'; }).join('') + '<button type="button" class="fz-chip" data-m="0" aria-pressed="false">nessuno</button></div>' + ok;
      if (p.tipo === 'scelta') return '<div class="tt-sc" role="group" aria-labelledby="tt-q">' + p.opzioni.map(function (o) { return '<button type="button" class="fz-btn sec" data-v="' + esc(o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>';
      if (p.tipo === 'frac') return '<div class="tt-fi"><label for="tt-n">Numeratore</label><input id="tt-n" type="text" inputmode="numeric" autocomplete="off" aria-describedby="tt-q"/><span class="fz-barra" aria-hidden="true"></span><label for="tt-d">Denominatore</label><input id="tt-d" type="text" inputmode="numeric" autocomplete="off"/></div>' + ok;
      return '<div class="tt-num"><label for="tt-r">La tua risposta</label><input id="tt-r" type="text" inputmode="' + (p.testo_libero || p.segno || (typeof p.atteso === 'bigint' && p.atteso < BigInt(0)) ? 'text' : 'numeric') + '" autocomplete="off" aria-describedby="tt-q"/></div>' + ok;
    }
    function valore(p) {
      if (p.tipo === 'esp') { var v = {}; Array.prototype.forEach.call(area.querySelectorAll('[data-p]'), function (x) { v[x.dataset.p] = parseInt(x.value, 10) || 0; }); return v; }
      if (p.tipo === 'multi') return TT.sel.slice();
      if (p.tipo === 'frac') return { n: area.querySelector('#tt-n').value, d: area.querySelector('#tt-d').value };
      return area.querySelector('#tt-r').value;
    }
    function disegna(primo) {
      var t = TT.t, n = t.passi.length, h = '<div class="tt-testata"><p class="tt-et">L\'esercizio</p>' + t.testata + '</div>';
      if (TT.i >= n) {
        var tot = TT.soli + TT.aiutati;
        if (opz.fatto) opz.fatto(TT);
        h += lavagna() + '<div class="tt-fine"><p class="tt-et">Fatto!</p>' + (t.fine || '') + '<p class="tt-stat">Passi fatti senza aiuto: ' + TT.soli + ' su ' + tot + (TT.aiutati ? ' (con aiuto: ' + TT.aiutati + ')' : '') + '.' + (TT.aiutati > tot / 2 ? ' Rifallo da capo con calma: la seconda volta sarà più facile.' : (TT.aiutati === 0 ? ' Ottimo lavoro!' : '')) + '</p><div class="fz-azioni">' + (opz.altro ? '<button type="button" class="fz-btn" id="tt-altro">Un altro esercizio</button>' : '') + '<button type="button" class="fz-btn sec" id="tt-rifai">Rifallo da capo</button>' + (opz.allenati ? '<a class="fz-btn sec" href="' + opz.allenati + '" style="text-decoration:none;display:inline-flex;align-items:center">Prova da solo, senza guida</a>' : '') + '</div></div>';
        area.innerHTML = h; var b = area.querySelector('#tt-altro') || area.querySelector('#tt-rifai'); if (!primo) b.focus(); return;
      }
      var p = t.passi[TT.i], fatti = Math.min(TT.i + (TT.ok ? 1 : 0), n);
      h += '<div class="tt-prog"><span>Passo ' + (TT.i + 1) + ' di ' + n + '</span><div class="tt-bar" role="img" aria-label="Fatti ' + fatti + ' passi su ' + n + '"><i style="width:' + Math.round(100 * fatti / n) + '%"></i></div></div>' + lavagna();
      h += '<div class="tt-card"><p class="tt-n">Passo ' + (TT.i + 1) + ' · ' + esc(p.titolo) + '</p><p class="tt-q" id="tt-q">' + p.testo + '</p>' + (p.ctx ? '<div class="tt-ctx">' + p.ctx + '</div>' : '');
      if (!TT.ok) {
        h += '<form class="mm-tf" novalidate>' + campo(p) + '</form><p class="fz-fb" id="tt-fb" role="status"></p><p class="tt-aiuto" id="tt-aiuto-t"></p>';
        h += '<div class="fz-azioni">' + (p.aiuti && p.aiuti.length ? '<button type="button" class="fz-btn sec" id="tt-aiuto">Suggerimento</button>' : '') + '<button type="button" class="fz-btn sec" id="tt-mostra">Mostrami la risposta</button></div>';
      } else {
        h += '<p class="fz-fb ' + TT.classe + '" id="tt-fb" role="status">' + TT.fb + '</p><div class="fz-azioni"><button type="button" class="fz-btn" id="tt-avanti">' + (TT.i + 1 >= n ? 'Vedi il risultato' : 'Avanti') + '</button></div>';
      }
      area.innerHTML = h + '</div>';
      if (TT.ok) area.querySelector('#tt-avanti').focus();
      else if (!primo) { var f = area.querySelector('input') || area.querySelector('[data-v]'); if (f) f.focus(); }
    }
    function chiudi(p, aiutato, msg, cls) {
      if (p.lav) TT.lav.push(p.lav);
      if (aiutato) TT.aiutati++; else TT.soli++;
      TT.ok = true; TT.fb = msg; TT.classe = cls;
      disegna(false);
    }
    function controlla(p, v) {
      var r = p.verifica(v);
      if (r.ok) { chiudi(p, TT.usato, 'Esatto! ' + (p.spiega || ''), 'si'); return; }
      TT.tent++;
      var fb = area.querySelector('#tt-fb'); fb.className = 'fz-fb no';
      fb.innerHTML = (r.msg || 'Non ancora. ' + (p.aiuti && p.aiuti[0] ? p.aiuti[0] : 'Ricontrolla il calcolo.')) + (TT.tent >= 2 && p.aiuti && p.aiuti.length ? ' Prova con il suggerimento.' : '');
    }
    area.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var p = TT && TT.t.passi[TT.i]; if (!p || TT.ok) return;
      controlla(p, valore(p));
    });
    area.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !TT) return;
      var p = TT.t.passi[TT.i];
      if (b.dataset.v !== undefined && p && !TT.ok) { controlla(p, b.dataset.v); return; }
      if (b.dataset.m !== undefined && p && !TT.ok) {
        var q = +b.dataset.m;
        if (q === 0) TT.sel = [];
        else { var k = TT.sel.indexOf(q); if (k >= 0) TT.sel.splice(k, 1); else TT.sel.push(q); }
        Array.prototype.forEach.call(area.querySelectorAll('[data-m]'), function (x) { var v = +x.dataset.m; x.setAttribute('aria-pressed', v === 0 ? String(q === 0) : String(TT.sel.indexOf(v) >= 0)); });
        return;
      }
      if (b.id === 'tt-aiuto' && p) {
        TT.usato = true;
        var k2 = Math.min(TT.aiuto, p.aiuti.length - 1);
        area.querySelector('#tt-aiuto-t').innerHTML = 'Suggerimento ' + (k2 + 1) + ': ' + p.aiuti[k2];
        TT.aiuto++;
        if (TT.aiuto >= p.aiuti.length) { b.textContent = 'Hai visto tutti i suggerimenti'; b.disabled = true; } else b.textContent = 'Un altro suggerimento';
        return;
      }
      if (b.id === 'tt-mostra' && p) { chiudi(p, true, (TT.i + 1 < TT.t.passi.length ? 'La risposta di questo passo è ' : 'La risposta è ') + p.rivela() + '. ' + (p.spiega || ''), 'mezzo'); return; }
      if (b.id === 'tt-avanti') { TT.i++; TT.ok = false; TT.tent = 0; TT.aiuto = 0; TT.usato = false; TT.sel = []; disegna(false); return; }
      if (b.id === 'tt-altro' && opz.altro) { opz.altro(); return; }
      if (b.id === 'tt-rifai') { avvia(TT.def, false); return; }
    });
    function avvia(def, scorriA) {
      TT = { def: def, t: typeof def === 'function' ? def() : def, i: 0, ok: false, tent: 0, aiuto: 0, usato: false, soli: 0, aiutati: 0, lav: [], sel: [] };
      disegna(true);
      if (scorriA) scorriA.scrollIntoView();
    }
    function errore(msg) { TT = null; area.innerHTML = '<p class="fz-err" role="alert">' + esc(msg) + '</p>'; }
    return { avvia: avvia, errore: errore, stato: function () { return TT; } };
  }
  /* perché un numero non va: «16 divide 16 (16 : 16 = 1), ma non divide 8: 8 è più piccolo di 16.» */
  function divisione(n, r) { n = Math.abs(Number(n)); r = Number(r); return n < r ? n + ' è più piccolo di ' + r : n + ' : ' + r + ' = ' + Math.floor(n / r) + (n % r ? ' con resto ' + n % r : ''); }
  function elenca(L) { return L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' e ' + L[L.length - 1]; }
  function nessuno(L) { return L.length < 2 ? L.join('') : L.map(function (n) { return 'né ' + n; }).join(' '); }
  function nonDivide(r, nums) {
    r = Number(r); nums = nums.map(function (n) { return Math.abs(Number(n)); }).filter(function (n, i, L) { return L.indexOf(n) === i; });
    if (r <= 0) return 'Scrivi un numero maggiore di 0.';
    var si = nums.filter(function (n) { return n % r === 0; }), no = nums.filter(function (n) { return n % r; });
    return r + (si.length ? ' divide ' + elenca(si.map(function (n) { return n + ' (' + divisione(n, r) + ')'; })) + ', ma' : '') + ' non divide ' + nessuno(no) + ': ' + no.map(function (n) { return divisione(n, r); }).join('; ') + '.';
  }
  /* «12 si divide per 4 (12 : 4 = 3), ma non si divide per 8: 12 : 8 = 1 con resto 4.» */
  function nonMultiplo(r, nums) {
    r = Number(r); nums = nums.map(function (n) { return Math.abs(Number(n)); }).filter(function (n, i, L) { return L.indexOf(n) === i; });
    if (r <= 0) return 'Scrivi un numero maggiore di 0.';
    var si = nums.filter(function (n) { return r % n === 0; }), no = nums.filter(function (n) { return r % n; });
    return r + (si.length ? ' si divide per ' + elenca(si.map(function (n) { return n + ' (' + divisione(r, n) + ')'; })) + ', ma' : '') + ' non si divide ' + (no.length < 2 ? 'per ' + no[0] : no.map(function (n) { return 'né per ' + n; }).join(' ')) + ': ' + no.map(function (n) { return divisione(r, n); }).join('; ') + '.';
  }
  /* il suggerimento per «il numero più grande che li divide»: si parte dai divisori del più piccolo */
  function aiutoDivisori(x, y) {
    x = Math.abs(Number(x)); y = Math.abs(Number(y)); var a = Math.min(x, y), b = Math.max(x, y), L = [];
    for (var i = 1; i <= a; i++) if (a % i === 0) L.push(i);
    return 'Parti dal numero più piccolo, ' + a + '. Si divide per: ' + L.join(', ') + '. Quali di questi dividono anche ' + b + '? Prendi il più grande.';
  }
  return { crea: crea, nonDivide: nonDivide, nonMultiplo: nonMultiplo, aiutoDivisori: aiutoDivisori };
})();

/* ════════════════════════════════════════════════════════════
   AULA · Matematica · la soluzione scritta, un passo alla volta (comune a tutte le pagine).
   SOLUZIONE.passi(intro, [[titolo, html], ...], risultato, nota?) → html
   SOLUZIONE.mostra(box, html): apre il primo passo; «Passo successivo» rivela gli altri,
   poi il risultato. Con un solo passo mostra tutto subito.
   ════════════════════════════════════════════════════════════ */
window.SOLUZIONE = (function () {
  'use strict';
  function passi(intro, lista, risultato, nota) {
    return (intro ? '<p class="tt-q">' + intro + '</p>' : '') + '<ol class="mm-sol mm-sol-passi" aria-live="polite">' + lista.map(function (p) {
      return '<li><p class="mm-sol-t"><strong>' + p[0] + '</strong></p>' + p[1] + '</li>';
    }).join('') + '</ol><div class="mm-sol-fine" tabindex="-1"><p class="mm-sol-ris">Risultato: <strong>' + risultato + '</strong></p>' + (nota ? '<p class="mm-p">' + nota + '</p>' : '') + '</div>';
  }
  function mostra(box, html) {
    box.innerHTML = '<div class="tt-fine"><p class="tt-et">La soluzione, passo per passo</p>' + html + '</div>';
    box.hidden = false;
    var li = box.querySelectorAll('.mm-sol-passi > li'), fine = box.querySelector('.mm-sol-fine'), k = 1;
    if (li.length < 2) return;
    Array.prototype.forEach.call(li, function (x, i) { if (i) x.hidden = true; });
    if (fine) fine.hidden = true;
    var az = document.createElement('div'), bt = document.createElement('button');
    az.className = 'fz-azioni'; bt.type = 'button'; bt.className = 'fz-btn';
    function etichetta() { bt.textContent = k < li.length ? 'Passo successivo (' + (k + 1) + ' di ' + li.length + ')' : 'Vedi il risultato'; }
    etichetta(); az.appendChild(bt); box.firstChild.appendChild(az);
    bt.addEventListener('click', function () {
      if (k < li.length) { li[k].hidden = false; k++; if (k < li.length || fine) etichetta(); else az.remove(); return; }
      if (fine) { fine.hidden = false; az.remove(); fine.focus(); }
    });
  }
  /* sp(titolo, perché, conto): un passo; spiegata(passi, risposta, prova, etichetta): tutta la soluzione con la prova in fondo */
  function sp(titolo, perche, conto) { return [titolo, '<p class="mm-p">' + perche + '</p>' + (conto ? '<p class="ri-conto">' + conto + '</p>' : '')]; }
  function spiegata(lista, risposta, prova, et) { return passi('', lista, risposta, prova ? '<strong>' + (et || 'Prova:') + '</strong> ' + prova : ''); }
  return { passi: passi, mostra: mostra, sp: sp, spiegata: spiegata };
})();

/* ════════════════════════════════════════════════════════════
   AULA · Matematica · «Ora prova tu»: una domanda risolta con i disegni, dopo la lezione.
   GUIDATA(box, domande) — domanda: { d, passi, o: [risposte], g: indice giusto, no: { indice: spiegazione }, sol: () => html }
   passo: { t: titolo, x: che cosa fare, fig: sel => disegno, dopo: che cosa si vede }
     · con n: si toccano n pezzi qualsiasi · con giusti: si toccano proprio quei pezzi (gli altri: sbaglio(k))
     · con b: si preme un pulsante e compare il disegno
   I disegni già fatti restano sullo schermo fino alla risposta.
   ════════════════════════════════════════════════════════════ */
window.GUIDATA = function (box, domande) {
  'use strict';
  var S, i = 0;
  function nuova() { S = { p: 0, fatto: false, sel: [], fine: [], msg: '', cls: '', ok: false, err: {}, sol: false }; }
  function quanti() { return S.sel.filter(Boolean).length; }
  function testaPasso(p, k) { return '<p class="tt-n">Passo ' + (k + 1) + ' di ' + domande[i].passi.length + ' · ' + p.t + '</p>'; }
  function disegna(fuoco) {
    var q = domande[i], h = '<div data-ascolta><p class="tt-q">' + q.d + '</p></div>', P = q.passi;
    P.slice(0, S.p).forEach(function (p, k) { if (S.fine[k] !== undefined) h += '<div class="gu-p fatto" data-ascolta>' + testaPasso(p, k) + '<div class="vo-no">' + S.fine[k] + '</div>' + '<p class="mm-p">' + p.dopo + '</p></div>'; });
    if (S.p < P.length) {
      var p = P[S.p];
      h += '<div class="gu-p" data-ascolta>' + testaPasso(p, S.p) + '<p class="mm-p">' + p.x + '</p>' + (p.b && !S.fatto ? '' : '<div class="vo-no">' + p.fig(S.sel, !S.fatto) + '</div>');
      if (S.fatto) h += '<p class="fz-fb si" role="status">' + p.dopo + '</p><div class="fz-azioni"><button type="button" class="fz-btn" data-g="avanti">Avanti</button></div>';
      else h += '<p class="fz-fb ' + S.cls + '" role="status">' + S.msg + '</p>' + (p.b ? '<div class="fz-azioni"><button type="button" class="fz-btn" data-g="fai">' + p.b + '</button></div>' : '');
      h += '</div>';
      if (!S.p && !S.fatto) h += '<div class="fz-azioni"><button type="button" class="fz-btn sec" data-g="salta">Salto i disegni e rispondo</button></div>';
    } else {
      h += '<div class="gu-p" data-ascolta><p class="tt-n">Ora rispondi</p><p class="mm-p"><strong>' + (q.f || q.d) + '</strong></p><div class="tt-sc" role="group" aria-label="Risposte">' + q.o.map(function (o, k) { return '<button type="button" class="fz-btn sec' + (S.ok && k === q.g ? ' giusta' : S.err[k] ? ' sbagliata' : '') + '" data-l="' + k + '"' + (S.ok || S.err[k] ? ' disabled' : '') + '>' + o + '</button>'; }).join('') + '</div><p class="fz-fb ' + S.cls + '" role="status">' + S.msg + '</p><div class="fz-azioni">';
      if (S.ok || S.msg) h += '<button type="button" class="fz-btn sec" data-g="sol"' + (S.sol ? ' hidden' : '') + '>Spiegami la soluzione</button>';
      if (!S.ok && S.fine.length < P.length) h += '<button type="button" class="fz-btn sec" data-g="disegni">Fammi vedere con i disegni</button>';
      if (S.ok) h += domande.length > 1 ? '<button type="button" class="fz-btn" data-g="altra">Un\'altra domanda</button>' : '<button type="button" class="fz-btn sec" data-g="altra">Rifai da capo</button>';
      h += '</div><div class="gu-sol vo-no" hidden></div></div>';
    }
    box.innerHTML = h;
    if (fuoco) { var e = box.querySelector(fuoco); if (e) e.focus(); }
  }
  function primo() { return S.p < domande[i].passi.length ? '.gu-p:not(.fatto) [data-k],[data-g="fai"]' : '[data-l]'; }
  function tocca(k) {
    var p = domande[i].passi[S.p]; if (S.fatto) return;
    if (p.giusti && p.giusti.indexOf(k) < 0) { S.msg = p.sbaglio(k); S.cls = 'no'; return disegna('[data-k="' + k + '"]'); }
    S.sel[k] = p.giusti ? true : !S.sel[k]; S.msg = ''; S.cls = '';
    var n = quanti(), tot = p.giusti ? p.giusti.length : p.n;
    if (n === tot) { S.fatto = true; return disegna('[data-g="avanti"]'); }
    if (n) S.msg = n + ' su ' + tot + ': continua.';
    disegna('[data-k="' + k + '"]');
  }
  box.addEventListener('click', function (ev) {
    var c = ev.target.closest('[data-k]'); if (c && box.contains(c)) return tocca(+c.dataset.k);
    var b = ev.target.closest('button'); if (!b) return;
    var q = domande[i], p = q.passi[S.p], a = b.dataset.g;
    if (a === 'fai') { S.fatto = true; return disegna('[data-g="avanti"]'); }
    if (a === 'avanti') { S.fine[S.p] = (p.ordine || p.fig)(S.sel, false); S.p++; S.fatto = false; S.sel = []; S.msg = ''; S.cls = ''; return disegna(primo()); }
    if (a === 'salta') { S.p = q.passi.length; return disegna(primo()); }
    if (a === 'disegni') { nuova(); return disegna(primo()); }
    if (a === 'altra') { i = (i + 1) % domande.length; nuova(); return disegna(primo()); }
    if (a === 'sol') { S.sol = true; b.hidden = true; SOLUZIONE.mostra(box.querySelector('.gu-sol'), q.sol()); return; }
    if (b.dataset.l !== undefined) {
      var k = +b.dataset.l; S.sol = false;
      if (k === q.g) { S.ok = true; S.cls = 'si'; S.msg = 'Esatto! ' + (q.si || ''); return disegna('[data-g="sol"]'); }
      S.err[k] = 1; S.cls = 'no'; S.msg = 'Non ancora. ' + q.no[k]; disegna('[data-l]:not([disabled])');
    }
  });
  box.addEventListener('keydown', function (ev) { var c = ev.target.closest('[data-k]'); if (c && c.localName !== 'button' && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); tocca(+c.dataset.k); } });
  nuova(); disegna();
  return { stato: function () { return S; }, domande: domande };
};
