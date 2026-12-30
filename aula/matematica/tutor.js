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
      if (p.tipo === 'campi') return '<div class="gu-campi">' + p.campi.map(function (c, i) { return '<div class="gu-campo"><label for="tt-c' + i + '">' + c.et + '</label>' + (c.opz ? '<select id="tt-c' + i + '" data-c="' + i + '"><option value="">scegli</option>' + c.opz.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') + '</select>' : '<input id="tt-c' + i + '" data-c="' + i + '" type="text" inputmode="' + (c.att < 0 ? 'text' : 'numeric') + '" autocomplete="off"/>') + '</div>'; }).join('') + '</div>' + ok;
      if (p.tipo === 'scompo') {
        var x = p.n, righe = TT.col.map(function (q) { var r = '<tr><td>' + x + '</td><td>' + q + '</td></tr>'; x /= q; return r; }).join('');
        return '<table class="gu-col"><caption class="vh">Le divisioni fatte finora</caption><tbody>' + righe + '<tr class="ora"><td>' + x + '</td><td>?</td></tr></tbody></table><p class="mm-p" id="tt-sc-d">Per quale numero primo si divide <strong>' + x + '</strong>? Toccalo.</p><div class="tt-sc" role="group" aria-labelledby="tt-sc-d">' + p.primi.map(function (q) { return '<button type="button" class="fz-chip" data-sc="' + q + '">' + q + '</button>'; }).join('') + '</div>';
      }
      if (p.tipo === 'scelta') return '<div class="tt-sc" role="group" aria-labelledby="tt-q">' + p.opzioni.map(function (o) { return '<button type="button" class="fz-btn sec" data-v="' + esc(o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>';
      if (p.tipo === 'frac') return '<div class="tt-fi"><label for="tt-n">Numeratore</label><input id="tt-n" type="text" inputmode="numeric" autocomplete="off" aria-describedby="tt-q"/><span class="fz-barra" aria-hidden="true"></span><label for="tt-d">Denominatore</label><input id="tt-d" type="text" inputmode="numeric" autocomplete="off"/></div>' + ok;
      return '<div class="tt-num"><label for="tt-r">La tua risposta</label><input id="tt-r" type="text" inputmode="' + (p.testo_libero || p.segno || (typeof p.atteso === 'bigint' && p.atteso < BigInt(0)) ? 'text' : 'numeric') + '" autocomplete="off" aria-describedby="tt-q"/></div>' + ok;
    }
    function valore(p) {
      if (p.tipo === 'esp') { var v = {}; Array.prototype.forEach.call(area.querySelectorAll('[data-p]'), function (x) { v[x.dataset.p] = parseInt(x.value, 10) || 0; }); return v; }
      if (p.tipo === 'multi') return TT.sel.slice();
      if (p.tipo === 'campi') return Array.prototype.map.call(area.querySelectorAll('[data-c]'), function (x) { return x.value; });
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
      else if (!primo) { var f = area.querySelector('input') || area.querySelector('select') || area.querySelector('[data-v]') || area.querySelector('[data-sc]'); if (f) f.focus(); }
    }
    function chiudi(p, aiutato, msg, cls) {
      if (p.lavNuova) TT.lav = [];   /* parte finita: sulla lavagna resta solo il suo risultato */
      if (p.lav) TT.lav.push(p.lav);
      if (aiutato) TT.aiutati++; else TT.soli++;
      TT.ok = true; TT.fb = msg; TT.classe = cls;
      disegna(false);
    }
    function controlla(p, v) {
      var r = p.verifica(v);
      if (r.ok) { chiudi(p, TT.usato, 'Esatto! ' + (p.spiega || ''), 'si'); return; }
      TT.tent++;
      if (p.tipo === 'campi') Array.prototype.forEach.call(area.querySelectorAll('[data-c]'), function (x) { var no = (r.no || []).indexOf(+x.dataset.c) >= 0; x.classList.toggle('no', no); x.classList.toggle('si', !no); x.setAttribute('aria-invalid', String(no)); });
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
      if (b.dataset.sc !== undefined && p && !TT.ok) {
        var d = +b.dataset.sc, resta = TT.col.reduce(function (a, c) { return a / c; }, p.n);
        if (resta % d) { TT.tent++; var fs = area.querySelector('#tt-fb'); fs.className = 'fz-fb no'; fs.innerHTML = nonDivide(d, [resta]) + ' Provane un altro.'; return; }
        TT.col.push(d);
        if (resta === d) { controlla(p, TT.col.slice()); return; }
        disegna(true); var fk = area.querySelector('#tt-fb'); fk.className = 'fz-fb si'; fk.innerHTML = resta + ' : ' + d + ' = ' + resta / d + '. Continua.'; var bs = area.querySelector('[data-sc="' + d + '"]'); if (bs) bs.focus(); return;
      }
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
      if (b.id === 'tt-avanti') { TT.i++; TT.ok = false; TT.tent = 0; TT.aiuto = 0; TT.usato = false; TT.sel = []; TT.col = []; disegna(false); return; }
      if (b.id === 'tt-altro' && opz.altro) { opz.altro(); return; }
      if (b.id === 'tt-rifai') { avvia(TT.def, false); return; }
    });
    function avvia(def, scorriA) {
      TT = { def: def, t: PASSI.arricchisci(typeof def === 'function' ? def() : def), i: 0, ok: false, tent: 0, aiuto: 0, usato: false, soli: 0, aiutati: 0, lav: [], sel: [], col: [] };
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

/* ════════════════════════════════════════════════════════════
   AULA · Matematica · i passi guidati comuni a tutte le tappe.
   Regola: nella spiegazione ogni passo chiede UNA cosa sola, e nessun passaggio resta sottinteso.
   ════════════════════════════════════════════════════════════ */
window.PASSI = (function () {
  'use strict';
  var REGOLE = 'Un numero si divide per 2 se finisce con una cifra pari. Per 3 se la somma delle sue cifre si divide per 3. Per 5 se finisce con 0 o con 5.';
  function tx(n) { return String(n).replace('-', '−'); }
  function intero(v) { v = String(v == null ? '' : v).replace(/[\s.]/g, '').replace(/[−–]/g, '-'); return /^[+-]?\d+$/.test(v) ? parseInt(v, 10) : null; }
  function mfr(n, d) { return d === 1 ? mn(n) : '<mfrac><mrow>' + mn(n) + '</mrow><mn>' + d + '</mn></mfrac>'; }
  function mn(n) { return n < 0 ? '<mo>−</mo><mn>' + -n + '</mn>' : '<mn>' + n + '</mn>'; }
  function math(s) { return '<math><mrow>' + s + '</mrow></math>'; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function primi(n) { var L = [], p = 2; n = Math.abs(n); while (p * p <= n) { if (n % p) p++; else { L.push(p); n /= p; } } if (n > 1) L.push(n); return L; }
  /* la prova di divisibilità, detta a parole */
  function prova(n, p) {
    n = Math.abs(n); var s = String(n), u = s.slice(-1), ok = n % p === 0;
    if (p === 2) return s + ' finisce con ' + u + (ok ? ', è pari: sì' : ', è dispari: no');
    if (p === 5) return s + ' finisce con ' + u + (ok ? ': sì' : ': no');
    if (p === 3) { var c = s.split('').reduce(function (a, b) { return a + +b; }, 0); return s.length === 1 ? s + (ok ? ' si divide per 3: sì' : ' non si divide per 3: no') : s.split('').join(' + ') + ' = ' + c + (ok ? ', si divide per 3: sì' : ', non si divide per 3: no'); }
    return n < p ? s + ' è più piccolo di ' + p + ': no' : s + ' : ' + p + ' = ' + Math.floor(n / p) + (ok ? ': sì' : ' con resto ' + n % p + ': no');
  }
  function num(o) {
    return { tipo: 'num', atteso: o.att, segno: o.att < 0, titolo: o.tit, testo: o.testo, ctx: o.ctx, aiuti: o.aiuti || [], spiega: o.spiega || '', lav: o.lav,
      verifica: function (v) { var x = intero(v); if (x === null) return { ok: false, msg: 'Scrivi un numero intero, senza parole né unità.' }; return x === o.att ? { ok: true } : { ok: false, msg: o.msg ? o.msg(x) : null }; },
      rivela: function () { return tx(o.att); } };
  }
  /* un aiuto per fare il conto: lo spezza in due conti più facili, senza dire il risultato */
  function aiutoConto(op, a, b) {
    if (a < 0 || b < 0) return '';
    var spezza = function (n) { var k = Math.pow(10, String(n).length - 1), hi = Math.floor(n / k) * k; return [hi, n - hi]; }, s;
    if (op === '+') { if (b < 10) return 'Parti da ' + a + ' e vai avanti di ' + b + '.'; s = spezza(b); return s[1] ? 'Fallo in due volte. Prima ' + a + ' + ' + s[0] + ' = ' + (a + s[0]) + '. Poi ' + (a + s[0]) + ' + ' + s[1] + '.' : ''; }
    if (op === '−') { if (b > a) return ''; if (b < 10) return 'Parti da ' + a + ' e torna indietro di ' + b + '.'; s = spezza(b); return s[1] ? 'Fallo in due volte. Prima ' + a + ' − ' + s[0] + ' = ' + (a - s[0]) + '. Poi ' + (a - s[0]) + ' − ' + s[1] + '.' : ''; }
    if (op === '×' || op === '·') {
      if (a < 2 || b < 2) return a === 0 || b === 0 ? 'Un numero per 0 fa sempre 0.' : 'Moltiplicare per 1 non cambia il numero.';
      if (a <= 10 && b <= 10) return 'È una tabellina: conta di ' + b + ' in ' + b + ', per ' + a + ' volte.';
      var g = b > 10 ? b : a, f = b > 10 ? a : b; s = spezza(g);
      if (!s[1]) { var z = String(g).length - 1, c = g / Math.pow(10, z); return c === 1 ? 'Per ' + g + ': aggiungi ' + (z === 1 ? 'uno zero' : z + ' zeri') + ' a ' + f + '.' : 'Prima ' + f + ' ' + op + ' ' + c + ' = ' + f * c + '. Poi aggiungi ' + (z === 1 ? 'uno zero' : z + ' zeri') + '.'; }
      return 'Spezza ' + g + ' in ' + s[0] + ' + ' + s[1] + '. ' + f + ' ' + op + ' ' + s[0] + ' = ' + f * s[0] + ' e ' + f + ' ' + op + ' ' + s[1] + ' = ' + f * s[1] + '. Ora somma: ' + f * s[0] + ' + ' + f * s[1] + '.';
    }
    if (op === ':') {
      if (!b || a % b) return ''; if (b === 1) return 'Dividere per 1 non cambia il numero.';
      var q = a / b; if (q <= 10) return 'Cerca il numero che manca: ' + b + ' × ? = ' + a + '.';
      s = spezza(q); return s[1] ? 'Fallo in due volte. ' + b + ' × ' + s[0] + ' = ' + b * s[0] + '. Restano ' + (a - b * s[0]) + '. Quante volte ci sta ancora ' + b + '? Poi somma a ' + s[0] + '.' : 'Cerca il numero che manca: ' + b + ' × ? = ' + a + '. Finisce con uno zero.';
    }
    return '';
  }
  /* aggiunge l'aiuto per il conto a tutti i passi che chiedono «quanto fa A op B?» */
  function arricchisci(t) {
    t.passi.forEach(function (p) {
      if (p.tipo !== 'num' || p.conto) return; p.conto = true;
      var m = String(p.testo).replace(/<[^>]*>/g, '').match(/(?:^|[^\d,()−·×:+] |\()(\d+) ([+−×·:]) (\d+)\?/); if (!m) return;
      var h = aiutoConto(m[2], +m[1], +m[3]); if (!h) return;
      p.aiuti = (p.aiuti || []).slice(); p.aiuti.splice(p.aiuti.length ? 1 : 0, 0, h);
    });
    return t;
  }
  function msgDiv(n, g) { return function (x) { return x === n * g ? 'Hai moltiplicato: qui si divide.' : 'Fai la prova con la moltiplicazione: ' + tx(x) + ' · ' + g + ' = ' + tx(x * g) + ', invece deve fare ' + tx(n) + '.'; }; }

  /* ── ridurre ai minimi termini: per quale numero? sopra, sotto, si può ancora? ── */
  function quale(a, b, volta, ctx) {
    var A = Math.abs(a), g = gcd(A, b), p = g > 1 ? primi(g)[0] : 0, C = [2, 3, 5, 7, 11], f = a + '/' + b;
    if (p && C.indexOf(p) < 0) C.push(p);
    var fino = C.filter(function (q) { return p ? q <= p : q <= 7; });
    return { tipo: 'scelta', titolo: volta ? 'Si può semplificare ancora?' : 'Si può semplificare?', ctx: ctx || math(mfr(a, b)),
      testo: 'Prova questi numeri in ordine. Qual è il primo che divide sia ' + A + ' sia ' + b + '? Se non ce n\'è nessuno, scegli «nessuno».',
      opzioni: C.map(function (q) { return [String(q), String(q)]; }).concat([['0', 'nessuno']]), atteso: String(p),
      verifica: function (v) {
        v = +v; if (v === p) return { ok: true };
        if (!v) return { ok: false, msg: 'Uno c\'è. Prova i numeri uno alla volta, cominciando dal 2.' };
        if (A % v === 0 && b % v === 0) return { ok: false, msg: 'Sì, ' + v + ' li divide tutti e due. Ma andiamo in ordine: ci riesce anche un numero più piccolo. Quale?' };
        return { ok: false, msg: TUTOR.nonDivide(v, [A, b]) };
      },
      aiuti: [REGOLE, 'Proviamo insieme. ' + fino.map(function (q) { return 'Per ' + q + ': ' + prova(A, q) + (A % q ? '' : '; ' + prova(b, q)) + '.'; }).join(' ') + (p ? '' : ' Anche con i numeri più grandi non ci si riesce.')],
      rivela: function () { return p ? String(p) : 'nessuno'; },
      spiega: p ? 'Sia ' + A + ' sia ' + b + ' si dividono per ' + p + '.' : 'Nessun numero maggiore di 1 li divide tutti e due: ' + tx(f) + ' è ridotta ai minimi termini.', p: p };
  }
  function semplifica(n, d, o) {
    o = o || {}; var P = [], a = n, b = d, div = [], C = function (x, y) { return o.ctx ? o.ctx(math(mfr(x, y))) : math(mfr(x, y)); };
    if (n === 0 || d === 1) return P;
    for (var k = 0; k < 40; k++) {
      if (a % b === 0) { /* 36/12: basta la divisione */
        P.push(num({ att: a / b, tit: 'Fai la divisione', testo: 'Una frazione è una divisione: il numero sopra diviso il numero sotto. Qui la divisione è esatta. Quanto fa ' + tx(a) + ' : ' + b + '?', ctx: C(a, b), aiuti: a < 0 ? ['Il segno meno resta. Calcola ' + -a + ' : ' + b + '.'] : [a === b ? 'Sopra e sotto c\'è lo stesso numero: quante volte ' + b + ' sta in ' + a + '?' : 'Conta quante volte ' + b + ' sta in ' + a + '.'], spiega: tx(a) + '/' + b + ' è uguale a ' + tx(a / b) + ': è un numero intero.', msg: msgDiv(a, b), lav: o.lavFine || (o.senzaLav ? '' : math(mfr(a, b) + '<mo>=</mo>' + mn(a / b))) }));
        break;
      }
      var q = quale(a, b, k, C(a, b)), p = q.p; P.push(q);
      if (!p) { if (div.length > 1) q.spiega += ' In tutto hai diviso per ' + div.join(' · ') + ' = ' + div.reduce(function (x, y) { return x * y; }, 1) + ': è il MCD di ' + Math.abs(n) + ' e ' + d + '.'; if (o.lavFine) q.lav = o.lavFine; break; }
      var a2 = a / p, b2 = b / p, ult = b2 === 1; div.push(p);
      P.push(num({ att: a2, tit: 'Dividi sopra per ' + p, testo: 'Comincia dal numero sopra. Quanto fa ' + tx(a) + ' : ' + p + '?', ctx: C(a, b), aiuti: a < 0 ? ['Il segno meno resta. Calcola ' + -a + ' : ' + p + '.', aiutoConto(':', -a, p)] : [p + ' × ? = ' + a], spiega: tx(a) + ' : ' + p + ' = ' + tx(a2) + '.', msg: msgDiv(a, p) }));
      P.push(num({ att: b2, tit: 'Dividi sotto per ' + p, testo: 'Ora il numero sotto. Si divide per lo stesso numero, così la frazione vale uguale. Quanto fa ' + b + ' : ' + p + '?', ctx: C(a, b), aiuti: [p + ' × ? = ' + b], spiega: b + ' : ' + p + ' = ' + b2 + '. ' + tx(a) + '/' + b + ' diventa ' + tx(a2) + '/' + b2 + (ult ? ', cioè ' + tx(a2) + ': sotto c\'è 1, quindi è un numero intero.' : '.'), msg: msgDiv(b, p), lav: ult && o.lavFine ? o.lavFine : o.senzaLav ? '' : math(mfr(a, b) + '<mo>=</mo>' + mfr(a2, b2)) }));
      a = a2; b = b2; if (ult) break;
    }
    return P;
  }
  /* ── il mcm: si provano i multipli del numero più grande ── */
  function mcm(a, b, o) {
    o = o || {}; var G = Math.max(a, b), p = Math.min(a, b), m = a * b / gcd(a, b), L = [], x;
    if (m / G > 14) return null;
    for (x = G; x <= m || L.length < 4; x += G) L.push(x);
    var prv = L.filter(function (y) { return y <= m; }).map(function (y) { return y + ' : ' + p + ' = ' + Math.floor(y / p) + (y % p ? ' con resto ' + y % p + ', no' : ', sì'); });
    return { tipo: 'scelta', titolo: o.tit || 'Il denominatore comune', ctx: o.ctx,
      testo: (o.prima || 'Sotto ci sono due numeri diversi, ' + a + ' e ' + b + '. Serve un numero che si divide per tutti e due.') + ' Ecco i multipli di ' + G + '. Qual è il primo che si divide anche per ' + p + '?',
      opzioni: L.map(function (y) { return [String(y), String(y)]; }), atteso: String(m),
      verifica: function (v) { v = +v; if (v === m) return { ok: true }; return { ok: false, msg: v % p ? v + ' : ' + p + ' = ' + Math.floor(v / p) + ' con resto ' + v % p + ': non va bene. ' + (v < m ? 'Prova il multiplo dopo.' : 'Prova con i primi della fila.') : v + ' va bene, ma nella fila ce n\'è uno più piccolo. Con numeri piccoli i conti sono più facili.' }; },
      aiuti: ['Prova uno alla volta, cominciando da ' + G + '. Dividi per ' + p + ': il resto deve essere 0.', 'Le prove: ' + prv.join('; ') + '.'],
      rivela: function () { return String(m); }, spiega: m + ' è il più piccolo numero che si divide sia per ' + a + ' sia per ' + b + '. Si chiama mcm.', lav: o.lav };
  }
  /* ── una operazione tra due frazioni, tutta spiegata ── */
  function operazione(op, x, y, r, o) {
    var P = [], cx = function (s) { return (o.sola && s ? '' : o.ctx) + (s ? '<div class="gu-riga2">' + math(s) + '</div>' : ''); }, mo = function (s) { return '<mo>' + s + '</mo>'; }, par = function (s, n) { return n < 0 ? mo('(') + s + mo(')') : s; };
    var fz = function (n, d) { return d === 1 ? '<mfrac><mrow>' + mn(n) + '</mrow><mn>1</mn></mfrac>' : mfr(n, d); }, pt = function (n) { return n < 0 ? '(' + tx(n) + ')' : String(n); };
    function chiudi(n, d) {
      var S = n === 0 || d === 1 ? [] : semplifica(n, d, { ctx: function (h) { return (o.sola ? '' : o.ctx) + '<div class="gu-riga2">' + h + '</div>'; }, senzaLav: true, lavFine: o.lav });
      if (!S.length) { var u = P[P.length - 1]; u.lav = o.lav; if (n === 0 && d !== 1) u.spiega += ' Sopra c\'è 0: la frazione vale 0.'; else if (d === 1 && u.sotto) u.spiega += ' Sotto c\'è 1: il risultato è il numero intero ' + tx(n) + '.'; }
      return P.concat(S);
    }
    if (x.d === 1 && y.d === 1 && r.d === 1) {
      P.push(num({ att: r.n, tit: 'Fai il calcolo', testo: 'Sono due numeri interi. Quanto fa ' + tx(x.n) + ' ' + op + ' ' + pt(y.n) + '?', ctx: cx(), aiuti: ['Il conto è quello di sempre: ' + tx(x.n) + ' ' + op + ' ' + pt(y.n) + '.'], spiega: tx(x.n) + ' ' + op + ' ' + pt(y.n) + ' = ' + tx(r.n) + '.' }));
      return chiudi(r.n, 1);
    }
    if (op === '+' || op === '−') {
      var piu = op === '+', m = x.d * y.d / gcd(x.d, y.d), a = x.n * m / x.d, b = y.n * m / y.d, t = piu ? a + b : a - b, riga = function (n1, d1, n2, d2) { return fz(n1, d1) + mo(op) + par(fz(n2, d2), n2); };
      if (x.d !== y.d && x.d !== 1 && y.d !== 1) P.push(mcm(x.d, y.d, { ctx: cx(riga(x.n, x.d, y.n, y.d)) }) || num({ att: m, tit: 'Il denominatore comune', testo: 'Sotto ci sono due numeri diversi. Qual è il mcm di ' + x.d + ' e ' + y.d + '?', ctx: cx(riga(x.n, x.d, y.n, y.d)), aiuti: ['Scrivi i multipli di ' + Math.max(x.d, y.d) + ' e fermati al primo che si divide per ' + Math.min(x.d, y.d) + '.'], spiega: 'Il denominatore comune è ' + m + '.', msg: function (v) { return TUTOR.nonMultiplo(v, [x.d, y.d]); } }));
      [[x, 'prima', a], [y, 'seconda', b]].forEach(function (z) {
        var f = z[0], k = m / f.d; if (k === 1) return;
        P.push(num({ att: z[2], tit: f.d === 1 ? 'Il numero intero diventa frazione' : 'Cambia la ' + z[1] + ' frazione', testo: (f.d === 1 ? tx(f.n) + ' si può scrivere ' + tx(f.n) + '/1. Per avere ' + m + ' sotto, si moltiplica per ' + m + '.' : 'Da ' + f.d + ' si arriva a ' + m + ' moltiplicando per ' + k + '.') + ' Fai lo stesso sopra: quanto fa ' + tx(f.n) + ' × ' + k + '?', ctx: cx(fz(f.n, f.d) + mo('=') + '<mfrac><mo>?</mo><mn>' + m + '</mn></mfrac>'), aiuti: ['Sopra e sotto si moltiplica per lo stesso numero: così la frazione vale uguale.'], spiega: tx(f.n) + (f.d === 1 ? '' : '/' + f.d) + ' è uguale a ' + tx(z[2]) + '/' + m + '.', msg: function (v) { return v === f.n ? 'Il numero sopra è rimasto uguale. Hai moltiplicato sotto per ' + k + ': fai lo stesso sopra.' : 'Calcola ' + tx(f.n) + ' × ' + k + '.'; } }));
      });
      P.push(num({ att: t, tit: (piu ? 'Somma' : 'Sottrai') + ' i numeri sopra', testo: 'Sotto c\'è lo stesso numero, ' + m + ': resta così. Si ' + (piu ? 'sommano' : 'sottraggono') + ' solo i numeri sopra. Quanto fa ' + tx(a) + ' ' + op + ' ' + pt(b) + '?', ctx: cx(riga(a, m, b, m)), aiuti: ['Il numero sotto, ' + m + ', non si ' + (piu ? 'somma' : 'sottrae') + '. Lavora solo sopra.'], spiega: 'Ottieni ' + tx(t) + '/' + m + '.', msg: function (v) { return 'Ricontrolla ' + tx(a) + ' ' + op + ' ' + pt(b) + '.' + (v === 2 * m ? ' Il numero sotto non entra nel conto.' : ''); } }));
      return chiudi(t, m);
    }
    var w = y;
    if (op === ':') {
      var s = y.n < 0 ? -1 : 1; w = { n: s * y.d, d: s * y.n };
      P.push({ tipo: 'frac', titolo: 'Capovolgi la seconda frazione', testo: 'Per dividere si capovolge la seconda frazione, poi si moltiplica.' + (y.d === 1 ? ' ' + tx(y.n) + ' si può scrivere ' + tx(y.n) + '/1.' : '') + ' Scambia sopra e sotto: che cosa diventa ' + tx(y.n) + '/' + y.d + '?', ctx: cx(fz(x.n, x.d) + mo(':') + par(fz(y.n, y.d), y.n)),
        verifica: function (v) { var n = intero(v.n), d = String(v.d).trim() === '' ? 1 : intero(v.d); if (n === null || d === null || d === 0) return { ok: false, msg: 'Scrivi un numero sopra e uno sotto.' }; if (d < 0) { n = -n; d = -d; } if (n === w.n && d === w.d) return { ok: true }; return { ok: false, msg: n === y.n && d === y.d ? 'È rimasta uguale: il numero sopra va sotto e quello sotto va sopra.' : n * x.n === d * x.d || (n === x.n && d === x.d) ? 'Si capovolge la seconda frazione, non la prima.' : 'Il numero sopra va sotto, e quello sotto va sopra: ' + tx(y.n) + ' e ' + y.d + ' si scambiano di posto.' }; },
        aiuti: ['Il numero sopra è ' + tx(y.n) + ': va sotto. Il numero sotto è ' + y.d + ': va sopra.'], rivela: function () { return tx(w.n) + '/' + w.d; }, spiega: 'Ora si moltiplica: ' + tx(x.n) + '/' + x.d + ' × ' + tx(w.n) + '/' + w.d + '.' });
    }
    var N = x.n * w.n, D = x.d * w.d, R = fz(x.n, x.d) + mo('×') + par(fz(w.n, w.d), w.n);
    P.push(num({ att: N, tit: 'Moltiplica sopra', testo: (op === '×' && (x.d === 1 || y.d === 1) ? 'Un numero intero ha 1 sotto. ' : '') + 'Si moltiplica sopra per sopra. Quanto fa ' + tx(x.n) + ' × ' + pt(w.n) + '?', ctx: cx(R), aiuti: ['Guarda solo i due numeri sopra: ' + tx(x.n) + ' e ' + tx(w.n) + '.'], spiega: 'Sopra va ' + tx(N) + '.' }));
    var ps = num({ att: D, tit: 'Moltiplica sotto', testo: 'Ora sotto per sotto. Quanto fa ' + x.d + ' × ' + w.d + '?', ctx: cx(R), aiuti: ['Guarda solo i due numeri sotto: ' + x.d + ' e ' + w.d + '.'], spiega: 'Ottieni ' + tx(N) + '/' + D + '.' }); ps.sotto = true; P.push(ps);
    return chiudi(N, D);
  }
  /* ── scomporre in numeri primi, una divisione alla volta ── */
  function scomponi(n, o) {
    var F = primi(n), C = [2, 3, 5, 7, 11, 13], x = n; F.forEach(function (p) { if (C.indexOf(p) < 0) C.push(p); });
    var cat = F.map(function (p) { var r = x + ' : ' + p + ' = ' + x / p; x /= p; return r; });
    return { tipo: 'scompo', n: n, primi: C, titolo: 'Scomponi ' + n, testo: 'Dividi ' + n + ' per un numero primo alla volta, fino ad arrivare a 1.',
      verifica: function (L) { return { ok: Array.isArray(L) && L.reduce(function (a, b) { return a * b; }, 1) === n }; },
      aiuti: [REGOLE, 'Le divisioni: ' + cat.join('; ') + '.'], rivela: function () { return n + ' = ' + o.testo; }, spiega: F.length > 1 ? 'Metti in fila i numeri per cui hai diviso: ' + n + ' = ' + F.join(' · ') + (o.testo !== F.join(' · ') ? ' = ' + o.testo : '') + '.' : n + ' è un numero primo: si divide solo per 1 e per se stesso.', lav: n + ' = ' + o.testo };
  }
  /* ── moltiplicare monomi: prima i numeri, poi una lettera alla volta ── */
  function campi(o) {
    return { tipo: 'campi', campi: o.campi, titolo: o.tit, testo: o.testo, ctx: o.ctx, aiuti: o.aiuti || [], spiega: o.spiega, lav: o.lav, rivela: function () { return o.ris; },
      verifica: function (v) {
        var no = [], msg = '';
        o.campi.forEach(function (c, i) { var ok = c.opz ? v[i] === c.att : intero(v[i]) === c.att; if (!ok) { no.push(i); msg = msg || (c.opz ? (v[i] ? c.msg : 'Scegli anche il segno.') : intero(v[i]) === null ? 'Riempi tutte le caselle con un numero intero.' : c.msg); } });
        return no.length ? { ok: false, msg: msg, no: no } : { ok: true };
      } };
  }
  function lettereDi(A, L) { var V = {}; L.forEach(function (m) { Object.keys(m.e || {}).forEach(function (k) { if (m.e[k]) V[k] = 1; }); }); return Object.keys(V).sort(); }
  /* fattori L (monomi interi) → le caselle: i numeri e gli esponenti delle lettere ripetute */
  function caselle(A, L) {
    var tot = L.reduce(function (s, m) { return s * m.c; }, 1), par = function (n) { return n < 0 ? '(' + tx(n) + ')' : String(n); }, conto = L.map(function (m, i) { return i ? par(m.c) : tx(m.c); }).join(' · '), sole = [];
    var neg = L.filter(function (m) { return m.c < 0; }).length, C = [{ et: 'I numeri: ' + conto + ' =', att: tot, msg: 'Guarda i numeri: calcola ' + conto + '.' + (neg ? ' Meno per meno fa più. Meno per più fa meno.' : '') }];
    lettereDi(A, L).forEach(function (k) {
      var E = L.filter(function (m) { return m.e && m.e[k]; }).map(function (m) { return m.e[k]; });
      if (E.length < 2) { sole.push(k); return; }
      C.push({ et: 'Esponente di ' + k + ': ' + E.join(' + ') + ' =', att: E.reduce(function (a, b) { return a + b; }, 0), msg: 'Guarda la ' + k + ': gli esponenti si sommano, ' + E.join(' + ') + '. Una lettera senza esponente ha esponente 1.' });
    });
    return { campi: C, sole: sole, uno: L.some(function (m) { return Math.abs(m.c) === 1 && lettereDi(A, [m]).length; }) };
  }
  /* il passo «quanto fa a · b?» tra monomi; null se ci sono coefficienti frazionari */
  function prodotto(A, L, ris, o) {
    if (L.some(function (m) { return m.d && m.d !== 1; })) return null;
    var K = caselle(A, L);
    return campi({ tit: o.tit, testo: o.testo, ctx: o.ctx, lav: o.lav, ris: A.testoMono(ris), campi: K.campi,
      aiuti: ['Prima moltiplica i numeri davanti alle lettere.' + (K.uno ? ' Se davanti a una lettera non c\'è un numero, vale 1. Se c\'è solo il meno, vale −1.' : ''), K.campi.length > 1 ? 'Poi le lettere uguali: gli esponenti si sommano. Una lettera senza esponente ha esponente 1.' : ''].filter(Boolean),
      spiega: o.spiega + (K.sole.length ? ' ' + (K.sole.length === 1 ? 'La ' + K.sole[0] + ' c\'è una volta sola: si ricopia.' : 'Le lettere ' + K.sole.join(' e ') + ' ci sono una volta sola: si ricopiano.') : '') });
  }
  /* somma di numeri con il segno: si fa due numeri alla volta */
  function segni(L) {
    if (L.length > 2) { var r = L[0] + L[1]; return 'Due numeri alla volta. Prima ' + tx(L[0]) + (L[1] < 0 ? ' − ' + -L[1] : ' + ' + L[1]) + ' = ' + tx(r) + '. Poi parti da ' + tx(r) + '.'; }
    var a = L[0], b = L[1], g = Math.max(Math.abs(a), Math.abs(b)), p = Math.min(Math.abs(a), Math.abs(b)), s = Math.abs(a) >= Math.abs(b) ? a : b;
    return (a < 0) === (b < 0) ? 'I due segni sono uguali: somma ' + Math.abs(a) + ' e ' + Math.abs(b) + ', e tieni il segno ' + (a < 0 ? 'meno' : 'più') + '.' : g === p ? 'Sono lo stesso numero, uno con il più e uno con il meno: si annullano.' : 'I due segni sono diversi: calcola ' + g + ' − ' + p + ', e tieni il segno del numero più grande, che è ' + (s < 0 ? 'meno' : 'più') + '.';
  }
  /* la semplificazione scritta per esteso, un numero primo alla volta: [[p, a, b, a2, b2], …] */
  function giri(n, d) { if (n && d > 1 && n % d === 0) return [[d, n, d, n / d, 1]]; var R = [], a = n, b = d; primi(gcd(n, d)).forEach(function (p) { R.push([p, a, b, a / p, b / p]); a /= p; b /= p; }); return R; }
  function righe(n, d) { return giri(n, d).map(function (g) { return 'Per ' + g[0] + ': ' + tx(g[1]) + ' : ' + g[0] + ' = ' + tx(g[3]) + ' e ' + g[2] + ' : ' + g[0] + ' = ' + g[4] + ' → ' + tx(g[3]) + '/' + g[4]; }).join('<br>'); }
  var COME = 'Cerca un numero che divide sia sopra sia sotto: prova 2, 3, 5, 7… Dividi tutti e due. Ripeti finché non ce ne sono più.';
  return { giri: giri, righe: righe, COME: COME, segni: segni, num: num, intero: intero, semplifica: semplifica, mcm: mcm, operazione: operazione, scomponi: scomponi, campi: campi, caselle: caselle, prodotto: prodotto, aiutoConto: aiutoConto, arricchisci: arricchisci, primi: primi, REGOLE: REGOLE };
})();
