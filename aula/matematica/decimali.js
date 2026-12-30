/* ════════════════════════════════════════════════════════════
   AULA · Matematica · Tappa «I numeri decimali»
   Il caso del burro, la bilancia delle cifre, lo scontrino che si arrotonda, lo zero che (non) conta,
   il microscopio che non finisce mai; poi tutor, allenamento, servizio e missione.
   Un decimale è {n, s}: n intero, s cifre dopo la virgola (3,25 → n=325, s=2).
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var ID = 'decimali', URL = 'aula/matematica/decimali.html';
  var T = window.TB, $ = T.$, esc = T.esc, rnd = T.rnd, pesca = T.pesca, gcd = T.gcd, M = T.M, Q = T.Q;
  var P10 = [1, 10, 100, 1000, 10000, 100000, 1000000];
  var POS = ['unità', 'decimi', 'centesimi', 'millesimi', 'decimillesimi'];

  /* ── aritmetica sui decimali ── */
  function fmt(n, s) {
    var neg = n < 0, t = String(Math.abs(n));
    while (t.length <= s) t = '0' + t;
    var i = t.slice(0, t.length - s), d = t.slice(t.length - s);
    return (neg ? '−' : '') + i + (s ? ',' + d : '');
  }
  function F(x) { return fmt(x.n, x.s); }                       // x → testo con la virgola
  function scala(x, s) { return x.n * P10[s - x.s]; }
  function somma(a, b) { var s = Math.max(a.s, b.s); return { n: scala(a, s) + scala(b, s), s: s }; }
  function diff(a, b) { var s = Math.max(a.s, b.s); return { n: scala(a, s) - scala(b, s), s: s }; }
  function prod(a, b) { return { n: a.n * b.n, s: a.s + b.s }; }
  function tondo(x, to) { if (to >= x.s) return { n: x.n, s: x.s }; var f = P10[x.s - to]; return { n: Math.floor((x.n + f / 2) / f), s: to }; }
  function senzaZeri(x) { var n = x.n, s = x.s; while (s > 0 && n % 10 === 0) { n /= 10; s--; } return { n: n, s: s }; }
  function dec(s) { return T.leggiDec(s); }
  function str(x) { return fmt(x.n, x.s); }                    // stringa risposta
  function casuale(maxInt, s) { var n = rnd(P10[s] + 1, maxInt * P10[s]); if (s > 0 && n % 10 === 0) n++; return { n: n, s: s }; }
  function cifra(x, k) { /* cifra alla posizione k dopo la virgola (k>=1) */ var t = String(Math.abs(x.n)); while (t.length <= x.s) t = '0' + t; return +t.charAt(t.length - x.s + k - 1); }
  function leggi(x) { /* «3 unità e 25 centesimi» */
    var neg = x.n < 0, a = Math.abs(x.n), i = Math.floor(a / P10[x.s]), d = a % P10[x.s];
    if (!x.s || d === 0) return i + (i === 1 ? ' unità' : ' unità');
    return (i ? i + (i === 1 ? ' unità e ' : ' unità e ') : '') + d + ' ' + (d === 1 ? POS[x.s].replace(/i$/, 'o') : POS[x.s]);
  }
  var ROBE = [['farina', 'kg'], ['burro', 'kg'], ['zucchero', 'kg'], ['olio', 'L'], ['latte', 'L'], ['parmigiano', 'kg'], ['pomodori', 'kg'], ['panna', 'L']];
  var IL = { farina: 'La ', burro: 'Il ', zucchero: 'Lo ', olio: 'L\'', latte: 'Il ', parmigiano: 'Il ', pomodori: 'I ', panna: 'La ' };
  var UM = function (u) { return u; };

  /* ════════ LIM ════════ */
  T.lim('mt-lim', 'main');

  /* ════════ IL CASO: il burro ════════ */
  (function () {
    var A = $('dc-caso');
    var D = [
      { a: { n: 5, s: 1 }, b: { n: 25, s: 2 }, t: 'Il cuoco chiede <strong>0,5 kg</strong> di burro. Il garzone ne porta <strong>0,25 kg</strong>, perché «25 è più di 5». Chi ha ragione: il garzone porta più burro o meno burro di quello chiesto?',
        o: [['meno', 'Meno burro del richiesto'], ['piu', 'Più burro del richiesto'], ['uguale', 'Lo stesso']], u: ' kg', max: 1, g: 'meno',
        s: '0,5 kg sono 5 decimi, cioè 500 g. 0,25 kg sono 25 centesimi, cioè 250 g. Il garzone ha portato <strong>metà</strong> del burro: i numeri dopo la virgola non si leggono come numeri interi.' },
      { a: { n: 35, s: 1 }, b: { n: 350, s: 2 }, t: 'Sul bancone leggi <strong>3,5</strong> e sul display della bilancia <strong>3,50</strong>. Quel «0» in più cambia il peso?',
        o: [['cambia', 'Sì, pesa di più'], ['uguale', 'No, è lo stesso peso'], ['meno', 'Sì, pesa di meno']], u: '', max: 4, g: 'uguale',
        s: 'Uno zero <strong>in fondo</strong>, dopo la virgola, non cambia niente: 3,5 = 3,50 = 3,500. È come dire «3 euro e 50» o «3 euro e 5 decimi di euro». Lo zero che conta è quello nel <em>mezzo</em>: 3,05 è un altro numero.' },
      { a: { n: 19, s: 1 }, b: { n: 110, s: 2 }, t: 'Due vaschette di panna: una da <strong>1,9 L</strong> e una da <strong>1,10 L</strong>. Quale contiene più panna?',
        o: [['a', '1,9 L'], ['b', '1,10 L'], ['uguale', 'Hanno la stessa quantità']], u: ' L', max: 2, g: 'a',
        s: '1,10 L = 1,1 L: un litro e un decimo. 1,9 L è un litro e nove decimi. Per non sbagliare, porta i due numeri allo stesso numero di cifre: 1,90 contro 1,10.' }
    ];
    var i = 0, fatto = 0;
    function barra(x, et, max) { /* max: stessa scala per le due barre */ var v = x.n / P10[x.s]; return '<div class="db-riga"><span class="db-et">' + et + '</span><div class="db-barra" role="img" aria-label="' + et + ': ' + F(x) + '"><i style="width:' + (v / max * 100) + '%"></i></div></div>'; }
    function disegna(ris) {
      if (i >= D.length) {
        A.innerHTML = '<div class="tt-fine"><p class="tt-et">Caso chiuso</p><p class="tt-q">Il numero dopo la virgola ha un «peso» che dipende dal posto.</p><p class="tt-stat">Hai indovinato ' + fatto + ' su ' + D.length + '. Qui sotto c\'è la bilancia che mostra perché: ogni cifra vale dieci volte meno di quella alla sua sinistra.</p><div class="fz-azioni"><button type="button" class="fz-btn sec" id="dc-rifai">Rifai il caso</button></div></div>';
        return;
      }
      var d = D[i], h = '<div class="tt-prog"><span>Domanda ' + (i + 1) + ' di ' + D.length + '</span></div><p class="tt-q">' + d.t + '</p>';
      if (!ris) h += '<div class="tt-sc" role="group" aria-label="Scegli la risposta">' + d.o.map(function (o) { return '<button type="button" class="fz-btn sec" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
      else h += '<div class="db-barre">' + barra(d.a, F(d.a) + d.u, d.max) + barra(d.b, F(d.b) + d.u, d.max) + '</div><p class="fz-fb ' + (ris.ok ? 'si' : 'mezzo') + '" role="status">' + (ris.ok ? 'Esatto! ' : 'Quasi: ') + d.s + '</p><div class="fz-azioni"><button type="button" class="fz-btn" id="dc-avanti">' + (i + 1 >= D.length ? 'Chiudi il caso' : 'Avanti') + '</button></div>';
      A.innerHTML = h;
      if (ris) A.querySelector('#dc-avanti').focus();
    }
    A.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.v !== undefined) { var ok = b.dataset.v === D[i].g; if (ok) fatto++; disegna({ ok: ok }); return; }
      if (b.id === 'dc-avanti') { i++; disegna(); var x = A.querySelector('button'); if (x) x.focus(); return; }
      if (b.id === 'dc-rifai') { i = 0; fatto = 0; disegna(); }
    });
    disegna();
  })();

  /* ════════ LA BILANCIA DELLE CIFRE ════════ */
  (function () {
    var C = $('bl-cifre'), L = $('bl-lettura'), SF = $('bl-sfida');
    var NOMI = ['decine', 'unità', 'decimi', 'centesimi', 'millesimi'], V = [0, 3, 2, 5, 0], TG = null, fb = '';
    function valore() { var n = 0; V.forEach(function (c) { n = n * 10 + c; }); return { n: n, s: 3 }; }
    function disegna() {
      C.innerHTML = NOMI.map(function (nm, k) {
        return (k === 2 ? '<span class="bl-virg" aria-hidden="true">,</span>' : '') + '<div class="bl-c"><button type="button" class="bl-su" data-k="' + k + '" data-d="1" aria-label="Aumenta le ' + nm + '">▲</button><output class="bl-d" aria-label="' + nm + '">' + V[k] + '</output><button type="button" class="bl-giu" data-k="' + k + '" data-d="-1" aria-label="Diminuisci le ' + nm + '">▼</button><span class="bl-n" aria-hidden="true">' + nm + '</span></div>';
      }).join('');
      var x = senzaZeri(valore()), pezzi = [];
      [[0, 10], [1, 1], [2, 0.1], [3, 0.01], [4, 0.001]].forEach(function (p) { if (V[p[0]]) pezzi.push(V[p[0]] + ' ' + NOMI[p[0]]); });
      var tot = valore();
      var mm = '<mrow>' + [[0, '10'], [1, '1'], [2, '10'], [3, '100'], [4, '1000']].filter(function (p) { return V[p[0]]; }).map(function (p, j) { return (j ? '<mo>+</mo>' : '') + (p[0] < 2 ? '<mn>' + V[p[0]] * (p[0] === 0 ? 10 : 1) + '</mn>' : '<mfrac><mn>' + V[p[0]] + '</mn><mn>' + p[1] + '</mn></mfrac>'); }).join('') + '</mrow>';
      L.innerHTML = '<p class="bl-num" aria-live="polite">Il numero è <strong>' + F(x) + '</strong></p><p class="mm-p">' + (pezzi.length ? pezzi.join(' + ') : 'zero') + '</p>' + (pezzi.length ? M(mm + '<mo>=</mo><mn>' + F(x) + '</mn>') : '') + '<p class="mm-p">Si legge: <em>' + leggi(x) + '</em>.' + (tot.n && x.s < 3 ? ' (Gli zeri in fondo non servono: ' + fmt(tot.n, 3) + ' vale come ' + F(x) + '.)' : '') + '</p>';
      SF.innerHTML = (TG ? '<p class="mm-p"><strong>Sfida:</strong> componi <strong>' + F(TG) + '</strong> ' + (TG.disp || '') + '</p><div class="fz-azioni"><button type="button" class="fz-btn" id="bl-ver">Verifica</button><button type="button" class="fz-btn sec" id="bl-azz">Smetti la sfida</button></div>' : '<div class="fz-azioni"><button type="button" class="fz-btn sec" id="bl-sf">Mettimi alla prova: componi un numero</button></div>') + '<p class="fz-fb ' + (fb && fb.ok ? 'si' : 'no') + '" id="bl-fb" role="status">' + (fb ? fb.t : '') + '</p>';
    }
    C.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      var k = +b.dataset.k; V[k] = (V[k] + +b.dataset.d + 10) % 10; fb = ''; disegna();
      var n = C.querySelector('[data-k="' + k + '"][data-d="' + b.dataset.d + '"]'); if (n) n.focus();
    });
    SF.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.id === 'bl-sf') { var t = pesca([{ n: 407, s: 2 }, { n: 1205, s: 3 }, { n: 63, s: 2 }, { n: 5, s: 3 }, { n: 2090, s: 3 }, { n: 1008, s: 3 }, { n: 350, s: 2 }]); TG = t; TG.disp = '(' + leggi(t) + ')'; V = [0, 0, 0, 0, 0]; fb = ''; disegna(); return; }
      if (b.id === 'bl-azz') { TG = null; fb = ''; disegna(); return; }
      if (b.id === 'bl-ver') { var v = valore(); fb = T.ugualiDec(v, TG) ? { ok: true, t: 'Esatto! Hai composto ' + F(senzaZeri(v)) + '. Fai attenzione agli zeri nel mezzo: sono quelli che contano.' } : { ok: false, t: 'Non ancora: ora hai ' + F(senzaZeri(v)) + '. Controlla quali posti sono occupati e quali restano a zero.' }; if (fb.ok) TG = null; disegna(); }
    });
    disegna();
  })();

  /* ════════ LO SCONTRINO CHE SI ARROTONDA ════════ */
  (function () {
    var DOM = $('sc-dom'), SVG = $('sc-svg'), BTN = $('sc-btn'), FB = $('sc-fb');
    var S = { x: null, to: 2, ris: false };
    function nuovo() {
      var to = S.to; S.x = casuale(30, to + 1); S.x.n = S.x.n - (S.x.n % 10) + pesca([1, 2, 3, 4, 5, 5, 6, 7, 8, 9]); S.ris = false; FB.textContent = ''; FB.className = 'fz-fb'; disegna();
    }
    function disegna() {
      var x = S.x, to = S.to, f = P10[x.s - to], lo = Math.floor(x.n / f) * f, hi = lo + f, mid = lo + f / 2, nomi = ['all\'euro', 'ai decimi', 'ai centesimi'];
      var X = function (v) { return 40 + (v - lo) / f * 520; };
      DOM.innerHTML = 'Il totale dello scontrino viene <strong>' + F(x) + ' €</strong>, ma si paga arrotondando <strong>' + nomi[to] + '</strong>. Quale dei due numeri vicini è più vicino al totale?';
      var s = '<svg viewBox="0 0 600 150" role="img" aria-label="Retta dei numeri tra ' + fmt(lo, x.s) + ' e ' + fmt(hi, x.s) + ', con il totale ' + F(x) + ' e il punto di mezzo ' + fmt(mid, x.s) + '"><line x1="30" y1="80" x2="570" y2="80" stroke="currentColor" stroke-width="3"/>';
      [[lo, 'A'], [hi, 'B']].forEach(function (p) { s += '<line x1="' + X(p[0]) + '" y1="66" x2="' + X(p[0]) + '" y2="94" stroke="currentColor" stroke-width="3"/><text x="' + X(p[0]) + '" y="120" text-anchor="middle" font-size="19" font-weight="700" fill="currentColor">' + fmt(tondoVal(p[0], x.s, to), to) + '</text>'; });
      s += '<line x1="' + X(mid) + '" y1="70" x2="' + X(mid) + '" y2="90" stroke="#999" stroke-width="2" stroke-dasharray="3 3"/><text x="' + X(mid) + '" y="58" text-anchor="middle" font-size="14" fill="#666">metà</text>';
      s += '<circle cx="' + X(x.n) + '" cy="80" r="9" fill="#B5472B"/><text x="' + Math.min(540, Math.max(70, X(x.n))) + '" y="38" text-anchor="middle" font-size="20" font-weight="700" fill="#B5472B">' + F(x) + '</text></svg>';
      SVG.innerHTML = s;
      var A = fmt(tondoVal(lo, x.s, to), to), B = fmt(tondoVal(hi, x.s, to), to);
      BTN.innerHTML = S.ris ? '<button type="button" class="fz-btn" id="sc-altro">Un altro scontrino</button>' : '<button type="button" class="fz-btn sec" data-r="A">Più vicino a ' + A + '</button><button type="button" class="fz-btn sec" data-r="B">Più vicino a ' + B + '</button>';
    }
    function tondoVal(v, s, to) { return v / P10[s - to]; }
    BTN.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.id === 'sc-altro') { nuovo(); BTN.querySelector('button').focus(); return; }
      var x = S.x, to = S.to, r = tondo(x, to), vero = r.n * P10[x.s - to] >= Math.floor(x.n / P10[x.s - to]) * P10[x.s - to] + P10[x.s - to] ? 'B' : 'A';
      var f = P10[x.s - to], lo = Math.floor(x.n / f) * f, ultima = x.n - lo, giusto = ultima * 2 >= f ? 'B' : 'A';
      var ok = b.dataset.r === giusto; S.ris = true; disegna();
      FB.className = 'fz-fb ' + (ok ? 'si' : 'no');
      FB.innerHTML = (ok ? 'Esatto! ' : 'Non proprio. ') + 'La cifra da guardare è la prima dopo quella a cui arrotondi: <strong>' + (to === 0 ? cifra(x, 1) : cifra(x, to + 1)) + '</strong>. Se è <strong>5 o più</strong> si sale, se è meno di 5 si resta. Si paga: <strong>' + fmt(r.n, to) + ' €</strong>.';
      BTN.querySelector('button').focus();
    });
    $('sc-pos').addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      S.to = +b.dataset.p; Array.prototype.forEach.call(this.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); nuovo();
    });
    nuovo();
  })();

  /* ════════ LO ZERO CHE NON CONTA ════════ */
  (function () {
    var FG = $('zr-fig'), FB = $('zr-fb'), S = { t: '3,5', k: 0 };
    var BASE = { n: 35, s: 1 };
    function barra(txt, x) { var v = x.n / P10[x.s]; return '<div class="db-riga"><span class="db-et">' + txt + '</span><div class="db-barra" role="img" aria-label="' + txt + ' vale ' + F(x) + '"><i style="width:' + (v / 5 * 100) + '%"></i></div></div>'; }
    function mostra(x, nota) { FG.innerHTML = barra(F(BASE), BASE) + barra(fmt(x.n, x.s), x); FB.className = 'fz-fb ' + (T.ugualiDec(x, BASE) ? 'si' : 'no'); FB.innerHTML = nota; }
    $('zr-btn').addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      var k = b.dataset.z;
      if (k === 'fine') { S.k++; var x = { n: BASE.n * P10[S.k], s: 1 + S.k }; mostra(x, 'Uno zero in fondo: 3,5 diventa <strong>' + fmt(x.n, x.s) + '</strong>. Le due barre sono uguali: il valore non è cambiato. (Si aggiunge uno zero a ogni «taglio» più fine: decimi → centesimi → millesimi.)'); }
      if (k === 'mezzo') { var y = { n: 305, s: 2 }; S.k = 0; mostra(y, 'Uno zero <strong>subito dopo la virgola</strong>: 3,5 diventa <strong>3,05</strong>. Le barre ora sono diverse: 3,05 è molto più piccolo (3 unità e 5 <em>centesimi</em>, non 5 decimi).'); }
      if (k === 'sx') { S.k = 0; mostra({ n: 35, s: 1 }, 'Uno zero all\'inizio, <strong>03,5</strong>, non cambia nulla: gli zeri a sinistra dell\'intero, come in fondo a destra della virgola, sono «muti».'); }
      if (k === 'azz') { S.k = 0; FG.innerHTML = barra('3,5', BASE); FB.className = 'fz-fb'; FB.textContent = ''; }
    });
    FG.innerHTML = barra('3,5', BASE);
  })();

  /* ════════ IL MICROSCOPIO ════════ */
  (function () {
    var OUT = $('mc-out'), BT = $('mc-btn');
    var S = { lo: { n: 1, s: 1 }, hi: { n: 2, s: 1 }, giri: 0, trovati: [] };
    function ripristina() { S = { lo: { n: 1, s: 1 }, hi: { n: 2, s: 1 }, giri: 0, trovati: [] }; disegna(); }
    function disegna() {
      var fine = S.lo.s >= 9;
      OUT.innerHTML = '<p class="mm-p">Siamo tra <strong>' + F(S.lo) + '</strong> e <strong>' + F(S.hi) + '</strong>. Ingrandimenti fatti: <strong>' + S.giri + '</strong>.</p>' + (S.trovati.length ? '<p class="mm-p">Numeri trovati in mezzo: ' + S.trovati.map(function (x) { return '<span class="db-pill">' + F(x) + '</span>'; }).join(' ') + '</p>' : '') + (fine ? '<p class="fz-fb si" role="status">Lo schermo non ha più spazio, ma i numeri in mezzo non sono finiti: <strong>tra due decimali ce n\'è sempre un altro</strong>. Per questo non esiste «il decimale successivo» di 0,1.</p>' : '');
      BT.innerHTML = fine ? '<button type="button" class="fz-btn" data-m="r">Ricomincia</button>' : '<button type="button" class="fz-btn sec" data-m="s">Tieni la parte a sinistra</button><button type="button" class="fz-btn sec" data-m="d">Tieni la parte a destra</button>';
    }
    BT.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.m === 'r') { ripristina(); BT.querySelector('button').focus(); return; }
      var lo = { n: S.lo.n * 10, s: S.lo.s + 1 }, hi = { n: S.hi.n * 10, s: S.hi.s + 1 }, mid = { n: (lo.n + hi.n) / 2, s: lo.s };
      S.trovati.push(mid); if (S.trovati.length > 8) S.trovati.shift();
      if (b.dataset.m === 's') { S.lo = lo; S.hi = mid; } else { S.lo = mid; S.hi = hi; }
      S.giri++; disegna(); var x = BT.querySelector('button'); if (x) x.focus();
    });
    disegna();
  })();

  /* ════════ DOMANDE E TUTOR (stessa logica) ════════ */
  function grandezze(liv) { return liv === 1 ? { max: 20, s: [1, 2] } : liv === 2 ? { max: 60, s: [1, 2] } : { max: 200, s: [2, 3] }; }
  function sinistra(o) { return '<span class="vh">' + o + '</span>'; }
  var AIUTI = {
    confronta: ['Porta i due numeri allo <strong>stesso numero di cifre decimali</strong>, aggiungendo zeri in fondo.', 'Poi confronta come se fossero numeri interi senza virgola.'],
    arrotonda: ['Individua la cifra a cui arrotondi, poi guarda la cifra <strong>subito dopo</strong>.', 'Se è 0, 1, 2, 3, 4 la cifra resta; se è 5, 6, 7, 8, 9 sale di uno.'],
    somma: ['Scrivi in colonna: <strong>virgola sotto virgola</strong>, e aggiungi gli zeri che mancano.', 'Somma come se la virgola non ci fosse, poi rimettila nello stesso posto.'],
    diff: ['Scrivi in colonna: <strong>virgola sotto virgola</strong>, e aggiungi gli zeri che mancano.', 'Sottrai come se la virgola non ci fosse, poi rimettila nello stesso posto.'],
    ordina: ['Porta i tre numeri allo <strong>stesso numero di cifre decimali</strong>, aggiungendo zeri in fondo.', 'Poi confronta come se fossero numeri interi senza virgola.'],
    per10: ['Moltiplicare per 10, 100, 1000: la virgola si sposta a <strong>destra</strong> di 1, 2, 3 posti. Dividere: a sinistra.', 'Se mancano le cifre, aggiungi gli zeri.'],
    prodotto: ['Togli la virgola e moltiplica i due numeri come interi.', 'Poi rimetti la virgola: tante cifre decimali quante ne hanno i due fattori <strong>insieme</strong>.'],
    frdec: ['Cerca il numero per cui moltiplicare il denominatore per ottenere 10, 100 o 1000.', 'Moltiplica anche il numeratore per lo stesso numero.'],
    decfr: ['Ogni cifra decimale è un «dieci» al denominatore: 1 cifra → 10, 2 cifre → 100.', 'Poi riduci la frazione ai minimi termini.']
  };
  function numIntero(att, msgErr, aiuti, rivela, spiega) {
    return { tipo: 'num', atteso: att, verifica: function (v) { var x = T.intero(v); if (x === null) return { ok: false, msg: msgErr || 'Scrivi un numero intero.' }; return { ok: x === att }; }, aiuti: aiuti, rivela: function () { return rivela || String(att); }, spiega: spiega || '' };
  }
  function numDec(att, aiuti, spiega, rivela) {
    return { tipo: 'num', testo_libero: true, verifica: function (v) {
      var x = dec(v); if (!x) return { ok: false, msg: 'Scrivi un numero con la virgola, per esempio 6,25.' };
      if (T.ugualiDec(x, att)) return { ok: true };
      return { ok: false };
    }, aiuti: aiuti, rivela: function () { return F(senzaZeri(att)); }, spiega: spiega || '' };
  }
  function vInt(att, aiuti, rivela, spiega) { return numIntero(att, null, aiuti, rivela, spiega); }

  /* ════════ LE SOLUZIONI SPIEGATE ════════
     ogni passo: che cosa si fa, perché, e il conto su una riga a parte; in fondo la risposta e una prova */
  function sp(titolo, perche, c) { return [titolo, '<p class="mm-p">' + perche + '</p><p class="ri-conto">' + c + '</p>']; }
  function spiegata(lista, risposta, prova, et) { return SOLUZIONE.passi('', lista, risposta, '<strong>' + (et || 'Prova:') + '</strong> ' + prova); }
  function posti(n) { return n === 1 ? '1 posto' : n + ' posti'; }
  function cif(n) { return n === 0 ? 'nessuna cifra' : n === 1 ? '1 cifra' : n + ' cifre'; }
  function pari(x, s) { return fmt(scala(x, s), s); }
  function pareggia(L, s) {
    var corti = L.filter(function (x) { return x.s < s; });
    return corti.length
      ? sp('Pareggia le cifre', 'Tutti i numeri devono avere ' + cif(s) + ' dopo la virgola. Dove mancano, si aggiungono zeri in fondo: il valore non cambia.', corti.map(function (x) { return F(x) + ' = ' + pari(x, s); }).join('<br>'))
      : sp('Controlla le cifre', 'I numeri hanno già lo stesso numero di cifre dopo la virgola (' + s + '): non serve aggiungere zeri.', L.map(F).join('<br>'));
  }
  function rimetti(ris) {
    var z = senzaZeri(ris), t = fmt(ris.n, ris.s);
    return ris.n + ' → ' + t + (z.s < ris.s ? ', cioè ' + F(z) : '');
  }
  function solLeggi(x) {
    var i = Math.floor(x.n / P10[x.s]), d = x.n % P10[x.s], t = String(d), manca = x.s - t.length;
    return spiegata([
      sp('Scrivi la parte intera', i ? 'Le unità si scrivono prima della virgola.' : 'Non ci sono unità: prima della virgola si scrive 0.', i + ','),
      sp('Conta i posti dopo la virgola', 'Il nome dice quanti posti servono: decimi 1, centesimi 2, millesimi 3.', POS[x.s] + ' → ' + posti(x.s)),
      manca
        ? sp('Riempi i posti', t + ' ha ' + cif(t.length) + ', ma i posti sono ' + x.s + '. Davanti si ' + (manca === 1 ? 'mette uno zero, che tiene' : 'mettono ' + manca + ' zeri, che tengono') + ' il posto.', t + ' → ' + '0'.repeat(manca) + t)
        : sp('Riempi i posti', t + ' ha ' + cif(t.length) + ' e i posti sono ' + x.s + ': non serve aggiungere zeri.', t)
    ], 'si scrive ' + F(x) + '.', 'rileggi ' + F(x) + ': ' + leggi(x) + '.');
  }
  function solConfronta(a, b) {
    var s = Math.max(a.s, b.s), A = scala(a, s), B = scala(b, s), su = A >= B ? a : b, giu = A >= B ? b : a;
    return spiegata([
      pareggia([a, b], s),
      sp('Confronta', 'Ora sono tutti e due in ' + POS[s] + ': si confrontano come numeri interi.', A + (A > B ? ' &gt; ' : A < B ? ' &lt; ' : ' = ') + B)
    ], A === B ? 'sono uguali: ' + F(a) + ' = ' + F(b) + '.' : 'il più grande è ' + F(su) + '.',
      pari(su, s) + ' − ' + pari(giu, s) + ' = ' + fmt(Math.abs(A - B), s) + (A === B ? ': non c\'è nessuna differenza.' : '. Avanza qualcosa, quindi ' + F(su) + ' è davvero più grande.'));
  }
  function solOrdina(lista) {
    var s = Math.max.apply(null, lista.map(function (x) { return x.s; })), O = lista.slice().sort(function (a, b) { return scala(a, s) - scala(b, s); });
    return spiegata([
      pareggia(lista, s),
      sp('Metti in ordine', 'Ora sono tutti in ' + POS[s] + ': si confrontano come numeri interi, dal più piccolo.', O.map(function (x) { return scala(x, s); }).join(' &lt; '))
    ], 'il più piccolo è ' + F(O[0]) + '.', O.map(F).join(' &lt; ') + '.', 'In ordine:');
  }
  function solArrotonda(x, to, r, c) {
    var sale = c >= 5, giu = Math.floor(x.n / 10), nome = ['all\'unità', 'ai decimi', 'ai centesimi'][to], quale = ['delle unità', 'dei decimi', 'dei centesimi'][to];
    var G = fmt(giu, to), U = fmt(giu + 1, to), uno = fmt(1, to), nove = giu % 10 === 9;
    return spiegata([
      sp('Trova dove tagliare', 'Arrotondi ' + nome + ': tieni le cifre fino a quella ' + quale + ' e togli la cifra dopo.', 'tieni ' + G + '<br>togli ' + c),
      sp('Guarda la cifra che togli', 'Se è 0, 1, 2, 3 o 4 il numero resta com\'è. Se è 5, 6, 7, 8 o 9 l\'ultima cifra che tieni sale di uno.', c + ' → ' + (sale ? 'sale di uno' : 'resta com\'è')),
      sale
        ? sp('Scrivi il risultato', 'Si aggiunge 1 all\'ultima cifra.' + (nove ? ' Qui è un 9: 9 + 1 = 10, quindi si scrive 0 e si riporta 1 a sinistra.' : ''), G + ' + ' + uno + ' = ' + U)
        : sp('Scrivi il risultato', 'L\'ultima cifra che tieni non cambia.', F(x) + ' ≈ ' + G)
    ], F(x) + ' arrotondato ' + nome + ' è ' + fmt(r.n, to) + '.',
      F(x) + ' sta tra ' + G + ' e ' + U + (c === 5 ? ', proprio a metà: in questo caso, per regola, si sale.' : '. Da ' + G + ' dista ' + fmt(c, to + 1) + ', da ' + U + ' dista ' + fmt(10 - c, to + 1) + ': il più vicino è ' + fmt(r.n, to) + '.'));
  }
  function solSD(op, a, b, perche, risposta) {
    var piu = op === '+', s = Math.max(a.s, b.s), ris = piu ? somma(a, b) : diff(a, b), sg = piu ? ' + ' : ' − ', A = scala(a, s), B = scala(b, s);
    return spiegata([
      sp('Scegli l\'operazione', perche, F(a) + sg + F(b)),
      pareggia([a, b], s),
      sp('Calcola senza la virgola', 'Per ora la virgola non si guarda: si ' + (piu ? 'sommano' : 'sottraggono') + ' i ' + POS[s] + ', come numeri interi.', A + sg + B + ' = ' + ris.n),
      sp('Rimetti la virgola', 'I numeri in colonna hanno ' + cif(s) + ' dopo la virgola: anche il risultato.', rimetti(ris))
    ], risposta(F(senzaZeri(ris))), piu ? 'togli quello che hai aggiunto: ' + F(ris) + ' − ' + F(b) + ' = ' + F(a) + '.' : 'rimetti quello che hai tolto: ' + F(ris) + ' + ' + F(b) + ' = ' + F(a) + '.');
  }
  function solPer10(x, k, molt, ris, perche, risposta) {
    var P = P10[k], intere = F(x).split(',')[0].length, zeri = molt ? k > x.s : k >= intere;
    return spiegata([
      sp('Scegli l\'operazione', perche, F(x) + (molt ? ' × ' : ' : ') + P),
      sp('Decidi come va la virgola', P + ' ha ' + (k === 1 ? '1 zero' : k + ' zeri') + ': la virgola si sposta di ' + posti(k) + '. ' + (molt ? 'Moltiplicando il numero cresce, quindi va a destra.' : 'Dividendo il numero diventa più piccolo, quindi va a sinistra.'), posti(k) + ' a ' + (molt ? 'destra' : 'sinistra')),
      sp('Sposta la virgola', zeri ? 'Le cifre non bastano per tutti i posti: quelli vuoti si riempiono con zeri.' : 'Le cifre restano le stesse, nello stesso ordine: cambia solo il posto della virgola.' + (ris.s ? '' : ' Qui arriva in fondo, e allora non si scrive più.'), F(x) + (molt ? ' × ' : ' : ') + P + ' = ' + F(ris))
    ], risposta(F(ris)), 'torna indietro con l\'operazione contraria: ' + F(ris) + (molt ? ' : ' : ' × ') + P + ' = ' + F(x) + '.');
  }
  function solProdotto(a, b, cosa, u) {
    var ris = prod(a, b), euro = fmt(scala(ris, 2), 2), meno = b.n < P10[b.s];
    return spiegata([
      sp('Scegli l\'operazione', 'Il prezzo è per 1 ' + u + '. Si moltiplica per la quantità che compri.', F(a) + ' × ' + F(b)),
      sp('Calcola senza la virgola', 'Per ora la virgola non si guarda: si moltiplicano i numeri interi.', a.n + ' × ' + b.n + ' = ' + ris.n),
      sp('Conta le cifre dopo la virgola', F(a) + ' ha ' + cif(a.s) + ' dopo la virgola, ' + F(b) + (b.s ? ' ha ' + cif(b.s) : ' non ne ha') + '. Si sommano.', a.s + ' + ' + b.s + ' = ' + ris.s),
      sp('Rimetti la virgola', 'Nel risultato ci vuole lo stesso numero di cifre dopo la virgola: ' + ris.s + '.', ris.n + ' → ' + F(ris) + (ris.s < 2 ? ', cioè ' + euro + ' €' : ''))
    ], F(b) + ' ' + u + ' di ' + cosa + ' costano ' + euro + ' €.', 'Compri ' + (meno ? 'meno' : 'più') + ' di 1 ' + u + ', quindi devi spendere ' + (meno ? 'meno' : 'più') + ' di ' + fmt(scala(a, 2), 2) + ' €. Torna.', 'Ha senso?');
  }
  function solFrdec(num, d, k) {
    var P = P10[k], f = P / d, ris = { n: num * f, s: k }, z = senzaZeri(ris);
    return spiegata([
      f === 1
        ? sp('Guarda il denominatore', 'Per scrivere un decimale serve un denominatore 10, 100, 1000… Qui è già ' + P + '.', num + '/' + d)
        : sp('Porta il denominatore a ' + P, 'Per scrivere un decimale serve un denominatore 10, 100, 1000… Da ' + d + ' si arriva a ' + P + ' moltiplicando per ' + f + '.', d + ' × ' + f + ' = ' + P)
    ].concat(f === 1 ? [] : [sp('Moltiplica anche il numeratore', 'Sopra e sotto si moltiplica per lo stesso numero: così la frazione vale sempre uguale.', num + ' × ' + f + ' = ' + ris.n)]).concat([
      sp('Scrivi con la virgola', 'Il denominatore ' + P + ' ha ' + (k === 1 ? '1 zero' : k + ' zeri') + ': ' + (k === 1 ? 'serve ' : 'servono ') + cif(k) + ' dopo la virgola.', ris.n + '/' + P + ' = ' + F(ris) + (z.s < k ? ', cioè ' + F(z) : ''))
    ]), num + '/' + d + ' = ' + F(z) + '.', 'con la calcolatrice, ' + num + ' : ' + d + ' = ' + F(z) + '.');
  }
  function solDecfr(x) {
    var den = P10[x.s], g = gcd(x.n, den), nn = x.n / g, dd = den / g;
    return spiegata([
      sp('Scrivi la frazione', F(x) + ' ha ' + cif(x.s) + ' dopo la virgola: sono ' + POS[x.s] + ', quindi sotto va ' + den + '. Sopra va il numero senza la virgola.', F(x) + ' = ' + x.n + '/' + den),
      g === 1
        ? sp('Controlla se si riduce', 'Nessun numero, a parte 1, divide sia ' + x.n + ' sia ' + den + ': la frazione è già ai minimi termini.', x.n + '/' + den)
        : sp('Riduci', 'Il numero più grande che divide sia ' + x.n + ' sia ' + den + ' è ' + g + '. Si divide sopra e sotto per ' + g + '.', x.n + ' : ' + g + ' = ' + nn + '<br>' + den + ' : ' + g + ' = ' + dd)
    ], F(x) + ' = ' + nn + '/' + dd + '.', 'con la calcolatrice, ' + nn + ' : ' + dd + ' = ' + F(x) + '.');
  }

  /* passo «pareggia le cifre», uguale per confronto, somma e differenza */
  var AIUTO_PARI = ['Guarda il numero che ha più cifre dopo la virgola: l\'altro deve arrivare allo stesso numero.'];
  function quanteCifre(a, b) { return a.s === b.s ? F(a) + ' e ' + F(b) + ' ne hanno già lo stesso numero.' : F(a) + ' ne ha ' + a.s + ', ' + F(b) + ' ne ha ' + b.s + '.'; }
  function spiegaPari(a, b, s) { var c = a.s < b.s ? a : b; return a.s === b.s ? 'Le hanno già: non serve aggiungere zeri.' : F(c) + ' diventa <strong>' + pari(c, s) + '</strong>: gli zeri in fondo non cambiano il valore.'; }
  function lavPari(a, b, s) { return [a, b].filter(function (x) { return a.s === b.s || x.s < s; }).map(function (x) { return M('<mn>' + F(x) + '</mn>' + (x.s < s ? '<mo>=</mo><mn>' + pari(x, s) + '</mn>' : '')); }).join(''); }

  var Gen = {};
  /* confronto */
  Gen.confronta = function (liv) {
    var a, b, esc2 = Math.random();
    if (esc2 < 0.35) { var u = rnd(0, liv === 1 ? 3 : 9); a = { n: rnd(1, 9), s: 1 }; b = { n: a.n * 10 + rnd(1, 9) * (Math.random() < 0.5 ? 1 : -1) * 0 + rnd(1, 9), s: 2 }; if (b.n % 10 === 0) b.n++; a.n += u * 10; b.n += u * 100; }
    else if (esc2 < 0.55) { a = { n: rnd(1, 9), s: 1 }; b = { n: a.n * 10, s: 2 }; }
    else { var s1 = rnd(1, liv + 1), s2 = rnd(1, liv + 1); a = casuale(liv === 1 ? 10 : 50, s1); b = casuale(liv === 1 ? 10 : 50, s2); if (T.ugualiDec(a, b)) b.n += 1; }
    var cmp = scala(a, Math.max(a.s, b.s)) - scala(b, Math.max(a.s, b.s)), g = cmp > 0 ? 'a' : cmp < 0 ? 'b' : 'uguali', s = Math.max(a.s, b.s);
    var A = fmt(scala(a, s), s), B = fmt(scala(b, s), s);
    var q = Q.scelta(g, [['a', F(a)], ['b', F(b)], ['uguali', 'Sono uguali']], { html: '<p class="tt-q">Quale numero è più grande: <strong>' + F(a) + '</strong> o <strong>' + F(b) + '</strong>?</p>', aiuti: AIUTI.confronta, intro: '' });
    q.verifica = function (v) { return { ok: v === g, msg: v === g ? '' : 'Porta i due numeri allo stesso numero di decimali: ' + A + ' e ' + B + '.' }; };
    q.rivela = function () { return g === 'uguali' ? 'che sono uguali' : '<strong>' + F(g === 'a' ? a : b) + '</strong>'; };
    var def = function () { return { testata: '<p class="tt-q">Quale numero è più grande: <strong>' + F(a) + '</strong> o <strong>' + F(b) + '</strong>?</p>', passi: [
      Object.assign(vInt(s, AIUTO_PARI, cif(s), spiegaPari(a, b, s)), { titolo: 'Pareggia le cifre', testo: 'Per confrontarli bene, i due numeri devono avere le stesse cifre dopo la virgola. ' + quanteCifre(a, b) + ' Quante ne devono avere tutti e due?', lav: lavPari(a, b, s) }),
      Object.assign(Q.scelta(g, [['a', A], ['b', B], ['uguali', 'Sono uguali']], { aiuti: ['Ora togli la virgola con la mente: confronta i due numeri interi ' + (scala(a, s)) + ' e ' + (scala(b, s)) + '.'] }), { titolo: 'Confronta', testo: 'Ora che hanno le stesse cifre, quale numero è più grande?', verifica: function (v) { return { ok: v === g }; }, spiega: g === 'uguali' ? 'Sono lo stesso numero scritto in due modi.' : 'Perciò è più grande <strong>' + F(g === 'a' ? a : b) + '</strong>.', rivela: function () { return g === 'uguali' ? 'che sono uguali' : (g === 'a' ? A : B); } })
    ], fine: '<p class="tt-q">' + (g === 'uguali' ? F(a) + ' = ' + F(b) : F(g === 'a' ? a : b) + ' è il più grande') + '</p><p class="mm-p">Il trucco: stesse cifre decimali, poi si confronta come con i numeri interi.</p>' }; };
    q.soluzione = function () { return solConfronta(a, b); };
    q.guida = function () { TU.avvia(def, $('metodo')); }; q.def = def; return q;
  };
  /* arrotondamento */
  Gen.arrotonda = function (liv) {
    var to = liv === 1 ? pesca([0, 1]) : liv === 2 ? pesca([1, 2]) : pesca([0, 1, 2]);
    var x = casuale(liv === 1 ? 20 : 90, to + 1); x.n = x.n - (x.n % 10) + pesca([1, 2, 3, 4, 5, 5, 6, 7, 8, 9]);
    var r = tondo(x, to), c = cifra(x, to + 1), nomi = ['all\'unità', 'ai decimi', 'ai centesimi'], sale = c >= 5;
    var R = str(senzaZeri(r)), Rfull = fmt(r.n, to);
    var testo = '<p class="tt-q">Arrotonda <strong>' + F(x) + '</strong> ' + nomi[to] + '.</p>';
    var q = Q.dec(Rfull, { html: testo, aiuti: AIUTI.arrotonda, formato: 'Scrivi il numero con la virgola.' });
    q.rivela = function () { return Rfull; };
    var T0 = fmt(Math.floor(x.n / 10), to), U0 = fmt(Math.floor(x.n / 10) + 1, to), nove = sale && Math.floor(x.n / 10) % 10 === 9;
    var def = function () { return { testata: testo, passi: [
      Object.assign(vInt(c, ['È l\'ultima cifra a destra.'], null, 'Tolta questa cifra, resta ' + T0 + '. Non è ancora il risultato: la cifra tolta serve per decidere se ' + T0 + ' resta così o sale.'), { titolo: 'La cifra che decide', testo: (to === 0 ? 'Arrotondare all\'unità vuol dire non tenere cifre dopo la virgola. ' + F(x) + ' ne ha 1: si toglie.' : 'Arrotondare ' + nomi[to] + ' vuol dire tenere solo ' + cif(to) + ' dopo la virgola. ' + F(x) + ' ne ha ' + x.s + ': l\'ultima si toglie.') + ' Prima però si guarda, perché decide il risultato. Quale cifra si toglie?', lav: 'tieni ' + T0 + '<br>togli ' + c }),
      Object.assign(Q.scelta(sale ? 's' : 'r', [['s', 'Sale di uno'], ['r', 'Resta com\'è']], { aiuti: ['La cifra tolta è ' + c + ': è tra 0 e 4, oppure tra 5 e 9?'] }), { titolo: 'Sale o resta?', testo: 'Hai tolto ' + c + '. Se la cifra tolta è 0, 1, 2, 3 o 4, il numero resta com\'è. Se è 5, 6, 7, 8 o 9, la sua ultima cifra sale di uno. Che cosa succede a ' + T0 + '?', verifica: function (v) { return { ok: v === (sale ? 's' : 'r') }; }, spiega: c === 5 ? F(x) + ' è proprio a metà tra ' + T0 + ' e ' + U0 + ': per regola, si sale.' : 'Infatti ' + F(x) + ' è più vicino a ' + (sale ? U0 : T0) + ' che a ' + (sale ? T0 : U0) + '.', rivela: function () { return sale ? 'che sale di uno' : 'che resta com\'è'; } }),
      Object.assign(numDec(r, [sale ? (nove ? 'L\'ultima cifra è 9, e 9 + 1 = 10: scrivi 0 e riporta 1 a sinistra.' : 'Cambia solo l\'ultima cifra: ' + Math.floor(x.n / 10) % 10 + ' + 1.') : 'Riscrivi ' + T0 + ' senza cambiare niente.'], (nove ? 'L\'ultima cifra era 9: 9 + 1 = 10, si scrive 0 e si riporta 1. ' : sale ? 'È cambiata solo l\'ultima cifra: ' + Math.floor(x.n / 10) % 10 + ' è diventato ' + (Math.floor(x.n / 10) % 10 + 1) + '. ' : 'Il numero resta com\'era senza la cifra tolta. ') + (to && r.n % 10 === 0 ? 'Lo zero in fondo si scrive, per far vedere che hai arrotondato ' + nomi[to] + '.' : '')), { titolo: 'Scrivi il risultato', testo: sale ? 'L\'ultima cifra di ' + T0 + ' sale di uno. Che numero diventa?' : T0 + ' resta com\'è. Qual è allora ' + F(x) + ' arrotondato ' + nomi[to] + '?', lav: M('<mn>' + F(x) + '</mn><mo>≈</mo><mn>' + Rfull + '</mn>'), rivela: function () { return Rfull; } })
    ], fine: '<p class="tt-q">' + F(x) + ' ≈ ' + Rfull + '</p><p class="mm-p">Si guarda <strong>una sola cifra</strong>, la prima che si butta via: 5 o più, sale.</p>' }; };
    q.soluzione = function () { return solArrotonda(x, to, r, c); };
    q.guida = function () { TU.avvia(def, $('metodo')); }; q.def = def; return q;
  };
  /* somma e differenza in colonna, con problemino */
  function problemaSD(op, liv) {
    var g = grandezze(liv), r = pesca(ROBE), s1 = pesca(g.s), s2 = pesca(g.s);
    var a = casuale(g.max, s1), b = casuale(Math.max(2, Math.floor(g.max / 2)), s2);
    if (op === '-') { if (scala(a, Math.max(a.s, b.s)) <= scala(b, Math.max(a.s, b.s))) { var t = a; a = b; b = t; } if (T.ugualiDec(a, b)) a.n += P10[a.s]; }
    var ris = op === '+' ? somma(a, b) : diff(a, b), s = Math.max(a.s, b.s);
    var testo = op === '+' ? 'Hai in dispensa <strong>' + F(a) + ' ' + r[1] + '</strong> di ' + r[0] + ' e ne compri altri <strong>' + F(b) + ' ' + r[1] + '</strong>. Quanti ' + r[1] + ' hai in tutto?' : 'Avevi <strong>' + F(a) + ' ' + r[1] + '</strong> di ' + r[0] + ' e ne usi <strong>' + F(b) + ' ' + r[1] + '</strong> per il servizio. Quanti ' + r[1] + ' ne restano?';
    var A = fmt(scala(a, s), s), B = fmt(scala(b, s), s), R = str(senzaZeri(ris));
    var html = '<p class="tt-q">' + testo + '</p>';
    var q = Q.dec(fmt(ris.n, ris.s), { html: html, aiuti: op === '+' ? AIUTI.somma : AIUTI.diff, formato: 'Scrivi il risultato con la virgola, senza l\'unità.' });
    q.rivela = function () { return R + ' ' + r[1]; };
    var sa = scala(a, s), sb = scala(b, s);
    var def = function () { return { testata: html, passi: [
      Object.assign(vInt(s, AIUTO_PARI, cif(s), spiegaPari(a, b, s) + ' Ora si mettono in colonna, virgola sotto virgola.'), { titolo: 'Allinea le virgole', testo: 'Per metterli in colonna, i due numeri devono avere le stesse cifre dopo la virgola. ' + quanteCifre(a, b) + ' Quante ne devono avere tutti e due?', lav: '<span class="lav-col"><span>' + A + '</span><span>' + (op === '+' ? '+' : '−') + '&nbsp;&nbsp;' + B + '</span></span>' }),
      Object.assign(vInt(op === '+' ? sa + sb : sa - sb, ['Togli la virgola: calcola ' + sa + (op === '+' ? ' + ' : ' − ') + sb + '.'], null, 'Senza la virgola: ' + sa + (op === '+' ? ' + ' : ' − ') + sb + ' = <strong>' + (op === '+' ? sa + sb : sa - sb) + '</strong>.'), { titolo: 'Calcola senza la virgola', testo: 'Per ora dimentica la virgola: quanto fa ' + sa + (op === '+' ? ' + ' : ' − ') + sb + '?' }),
      Object.assign(numDec(ris, ['Conta ' + cif(s) + ' da destra e metti la virgola lì.'], 'Con ' + cif(s) + ' dopo la virgola: <strong>' + fmt(ris.n, ris.s) + '</strong>.'), { titolo: 'Rimetti la virgola', testo: 'Come i numeri in colonna, anche il risultato ha ' + cif(s) + ' dopo la virgola. Scrivi ' + ris.n + ' con la virgola al suo posto.' })
    ], fine: '<p class="tt-q">' + R + ' ' + r[1] + '</p><p class="mm-p">Virgola sotto virgola, zeri per pareggiare, e la virgola resta al suo posto.</p>' }; };
    q.soluzione = function () { return op === '+' ? solSD('+', a, b, 'Metti insieme quello che hai e quello che compri: si somma.', function (v) { return 'in tutto hai ' + v + ' ' + r[1] + ' di ' + r[0] + '.'; }) : solSD('-', a, b, 'Da quello che avevi togli quello che usi: si sottrae.', function (v) { return 'di ' + r[0] + ' restano ' + v + ' ' + r[1] + '.'; }); };
    q.guida = function () { TU.avvia(def, $('metodo')); }; q.def = def; return q;
  }
  Gen.somma = function (liv) { return problemaSD('+', liv); };
  Gen.diff = function (liv) { return problemaSD('-', liv); };
  /* per 10, 100, 1000 */
  Gen.per10 = function (liv) {
    var k = pesca(liv === 1 ? [1, 2] : [1, 2, 3]), molt = Math.random() < 0.6, x = casuale(liv === 1 ? 9 : 90, pesca(liv === 3 ? [1, 2, 3] : [1, 2]));
    var ris = molt ? { n: x.n * 1, s: x.s - k } : { n: x.n, s: x.s + k };
    if (ris.s < 0) { ris = { n: x.n * P10[-ris.s], s: 0 }; }
    var P = P10[k], R = fmt(ris.n, ris.s);
    var cibo = x.n / P10[x.s] < 10 ? 'sale' : 'riso';
    var ctx = molt ? 'Una porzione di ' + cibo + ' pesa <strong>' + F(x) + ' g</strong>. Quanti grammi servono per <strong>' + P + '</strong> porzioni?' : 'Una confezione da <strong>' + F(x) + ' kg</strong> viene divisa in <strong>' + P + '</strong> parti uguali. Quanto pesa ogni parte (in kg)?';
    var html = '<p class="tt-q">' + ctx + '</p>';
    var q = Q.dec(R, { html: html, aiuti: AIUTI.per10, formato: 'Scrivi il risultato con la virgola.' });
    q.rivela = function () { return str(senzaZeri(ris)) + (molt ? ' g' : ' kg'); };
    var def = function () { return { testata: html, passi: [
      Object.assign(Q.scelta(molt ? 'd' : 's', [['d', 'A destra'], ['s', 'A sinistra']], { aiuti: ['Moltiplicare rende il numero più grande: la virgola va verso destra. Dividere lo rimpicciolisce: verso sinistra.'] }), { titolo: 'In che verso?', testo: 'Devi ' + (molt ? 'moltiplicare' : 'dividere') + ' per ' + P + '. La virgola si sposta a destra o a sinistra?', verifica: function (v) { return { ok: v === (molt ? 'd' : 's') }; }, spiega: molt ? 'Moltiplicare: il numero cresce, la virgola va a destra.' : 'Dividere: il numero diminuisce, la virgola va a sinistra.', rivela: function () { return molt ? 'a destra' : 'a sinistra'; } }),
      Object.assign(vInt(k, ['Conta gli zeri di ' + P + '.'], posti(k), P + ' ha ' + k + ' ' + (k === 1 ? 'zero' : 'zeri') + ': la virgola si sposta di <strong>' + k + '</strong> post' + (k === 1 ? 'o' : 'i') + '.'), { titolo: 'Di quanti posti?', testo: 'Guarda gli zeri di ' + P + ': ogni zero vale un posto. Di quanti posti si sposta la virgola?' }),
      Object.assign(numDec(ris, ['Se mancano cifre, aggiungi gli zeri necessari.'], 'Risultato: <strong>' + R + '</strong>.'), { titolo: 'Scrivi il risultato', testo: 'Scrivi il numero con la virgola nella nuova posizione.' })
    ], fine: '<p class="tt-q">' + F(x) + (molt ? ' × ' : ' : ') + P + ' = ' + R + '</p><p class="mm-p">Per 10, 100, 1000 non si calcola: si <strong>sposta la virgola</strong>.</p>' }; };
    q.soluzione = function () { return solPer10(x, k, molt, ris, molt ? 'Una porzione pesa sempre uguale: per ' + P + ' porzioni si moltiplica per ' + P + '.' : 'La confezione si divide in ' + P + ' parti uguali: si divide per ' + P + '.', function (v) { return molt ? 'per ' + P + ' porzioni servono ' + v + ' g di ' + cibo + '.' : 'ogni parte pesa ' + v + ' kg.'; }); };
    q.guida = function () { TU.avvia(def, $('metodo')); }; q.def = def; return q;
  };
  /* moltiplicazione tra decimali */
  Gen.prodotto = function (liv) {
    var a = casuale(liv === 1 ? 9 : 30, 1), b = Math.random() < 0.5 ? { n: rnd(2, 9), s: 1 } : { n: rnd(2, liv === 3 ? 25 : 12), s: 0 };
    if (liv === 3 && Math.random() < 0.4) b = { n: rnd(11, 29), s: 1 };
    var ris = prod(a, b), r = pesca(ROBE);
    var ctx = IL[r[0]] + r[0] + ' ' + (r[0] === 'pomodori' ? 'costano' : 'costa') + ' <strong>' + F(a) + ' €</strong> al ' + r[1] + '. Quanto costano <strong>' + F(b) + ' ' + r[1] + '</strong>?';
    var html = '<p class="tt-q">' + ctx + '</p>', R = fmt(ris.n, ris.s);
    var q = Q.dec(R, { html: html, aiuti: AIUTI.prodotto, formato: 'Scrivi il risultato con la virgola.' });
    q.rivela = function () { var z = senzaZeri(ris); return (z.s < 2 ? fmt(z.n * (z.s ? 10 : 100), 2) : str(z)) + ' €'; };
    var def = function () { return { testata: html, passi: [
      Object.assign(vInt(a.n * b.n, ['Togli la virgola: ' + a.n + ' × ' + b.n + '.'], null, a.n + ' × ' + b.n + ' = <strong>' + (a.n * b.n) + '</strong>.'), { titolo: 'Senza la virgola', testo: 'Dimentica la virgola: quanto fa ' + a.n + ' × ' + b.n + '?' }),
      Object.assign(vInt(a.s + b.s, ['Conta le cifre decimali di ' + F(a) + ' e di ' + F(b) + ' e sommale.'], cif(a.s + b.s), F(a) + ' ne ha ' + a.s + ', ' + F(b) + ' ne ha ' + b.s + ': ' + a.s + ' + ' + b.s + ' = <strong>' + (a.s + b.s) + '</strong>.'), { titolo: 'Quante cifre decimali?', testo: 'Serve per sapere dove rimettere la virgola. Quante cifre dopo la virgola hanno in tutto ' + F(a) + ' e ' + F(b) + '?' }),
      Object.assign(numDec(ris, ['Parti da ' + (a.n * b.n) + ' e metti la virgola in modo che ci siano ' + (a.s + b.s) + ' cifre decimali.'], 'Risultato: <strong>' + R + '</strong>.'), { titolo: 'Rimetti la virgola', testo: 'Scrivi ' + (a.n * b.n) + ' con ' + cif(a.s + b.s) + ' dopo la virgola.' })
    ], fine: '<p class="tt-q">' + F(a) + ' × ' + F(b) + ' = ' + R + '</p><p class="mm-p">Si moltiplica come tra interi; la virgola si rimette contando le cifre decimali dei due fattori.</p>' }; };
    q.soluzione = function () { return solProdotto(a, b, r[0], r[1]); };
    q.guida = function () { TU.avvia(def, $('metodo')); }; q.def = def; return q;
  };
  /* frazione → decimale */
  Gen.frdec = function (liv) {
    var den = pesca(liv === 1 ? [2, 4, 5, 10] : liv === 2 ? [4, 5, 8, 20, 25] : [8, 16, 20, 25, 40, 50]), num = rnd(1, den - 1), g = gcd(num, den); num = num; var d = den;
    var k = 1; while (P10[k] % d !== 0 && k < 6) k++;
    var fatt = P10[k] / d, ris = { n: num * fatt, s: k };
    var html = '<p class="tt-q">Scrivi come numero decimale la frazione ' + M('<mfrac><mn>' + num + '</mn><mn>' + d + '</mn></mfrac>') + '.</p>';
    var q = Q.dec(fmt(ris.n, ris.s), { html: html, aiuti: AIUTI.frdec, formato: 'Scrivi il numero con la virgola.' });
    q.rivela = function () { return str(senzaZeri(ris)); };
    var def = function () { return { testata: html, passi: (fatt === 1 ? [] : [
      Object.assign(vInt(fatt, ['Conta di ' + d + ' in ' + d + ' fino a ' + P10[k] + ': quante volte hai contato?'], null, d + ' × ' + fatt + ' = ' + P10[k] + '.'), { titolo: 'Fai diventare ' + P10[k] + ' il numero sotto', testo: 'Un numero con la virgola è fatto di decimi, centesimi o millesimi: sono le frazioni con sotto 10, 100 o 1000. Qui sotto c\'è ' + d + ', che può diventare ' + P10[k] + '. Per quale numero lo moltiplichi?', ctx: '<p class="ri-conto">' + d + ' × ? = ' + P10[k] + '</p>', lav: d + ' × ' + fatt + ' = ' + P10[k] }),
      Object.assign(vInt(num * fatt, ['Calcola ' + num + ' × ' + fatt + '.'], null, num + ' × ' + fatt + ' = <strong>' + (num * fatt) + '</strong>. Le due frazioni valgono uguale.'), { titolo: 'Fai lo stesso sopra', testo: 'Hai moltiplicato sotto per ' + fatt + '. Per non cambiare il valore della frazione, moltiplichi per ' + fatt + ' anche sopra. Quale numero va al posto del punto interrogativo?', ctx: M('<mfrac><mn>' + num + '</mn><mn>' + d + '</mn></mfrac><mo>=</mo><mfrac><mo>?</mo><mn>' + P10[k] + '</mn></mfrac>'), lav: M('<mfrac><mn>' + num + '</mn><mn>' + d + '</mn></mfrac><mo>=</mo><mfrac><mn>' + (num * fatt) + '</mn><mn>' + P10[k] + '</mn></mfrac>') })
    ]).concat([
      Object.assign(numDec(ris, [P10[k] + ' ha ' + (k === 1 ? '1 zero: serve 1 cifra' : k + ' zeri: servono ' + k + ' cifre') + ' dopo la virgola.'], (senzaZeri(ris).s < k ? fmt(ris.n, ris.s) + ' = ' + F(senzaZeri(ris)) + ': gli zeri in fondo non contano. ' : '') + 'Prova con la calcolatrice: ' + num + ' : ' + d + '.'), { titolo: 'Scrivi con la virgola', testo: (fatt === 1 ? 'Sotto c\'è già 10. ' : '') + 'La frazione ' + (num * fatt) + '/' + P10[k] + ' si legge «' + num * fatt + ' ' + (num * fatt === 1 ? POS[k].replace(/i$/, 'o') : POS[k]) + '». Come si scrive con la virgola?' })
    ]), fine: '<p class="tt-q">' + num + '/' + d + ' = ' + fmt(ris.n, ris.s) + '</p><p class="mm-p">Quando il denominatore si può portare a 10, 100 o 1000 la frazione diventa un decimale <strong>finito</strong>. Con 3, 6, 7… non ci si riesce: lo vedrai nella tappa dei decimali periodici.</p>' }; };
    q.soluzione = function () { return solFrdec(num, d, k); };
    q.guida = function () { TU.avvia(def, $('metodo')); }; q.def = def; return q;
  };
  /* decimale → frazione */
  Gen.decfr = function (liv) {
    var x = casuale(liv === 1 ? 2 : 3, liv === 3 ? 2 : 1); if (x.n % 10 === 0) x.n++;
    var den = P10[x.s], g = gcd(x.n, den), nn = x.n / g, dd = den / g;
    var html = '<p class="tt-q">Scrivi <strong>' + F(x) + '</strong> come frazione ridotta ai minimi termini.</p>';
    var q = Q.frac(x.n, den, { html: html, aiuti: AIUTI.decfr });
    q.rivela = function () { return F2(nn, dd); };
    var def = function () { return { testata: html, passi: [
      Object.assign(vInt(x.s, ['Parti dalla virgola e conta verso destra.'], cif(x.s), 'Quindi sono ' + POS[x.s] + '.'), { titolo: 'Conta i decimali', testo: 'Serve per sapere quale denominatore usare. Quante cifre ci sono dopo la virgola in ' + F(x) + '?' }),
      Object.assign(vInt(den, ['1 cifra → 10, 2 cifre → 100, 3 cifre → 1000.'], null, 'Sopra va il numero senza la virgola: ' + x.n + '/' + den + '.'), { titolo: 'Il denominatore', testo: F(x) + ' sono ' + x.n + ' ' + POS[x.s] + '. Per scriverli come frazione, quale numero va sotto: 10, 100 o 1000?', lav: M('<mn>' + F(x) + '</mn><mo>=</mo><mfrac><mn>' + x.n + '</mn><mn>' + den + '</mn></mfrac>') }),
      Object.assign({ tipo: 'frac', verifica: function (v) { var y = T.leggiFr(v.n, v.d); if (!y) return { ok: false, msg: 'Scrivi numeri interi.' }; if (y.n === nn && y.d === dd) return { ok: true }; if (y.n * dd === nn * y.d) return { ok: false, msg: 'Il valore è giusto, ma riducila ai minimi termini.' }; return { ok: false }; }, aiuti: [g === 1 ? 'Riscrivila uguale.' : 'Dividi sopra e sotto per ' + g + '.'], rivela: function () { return F2(nn, dd); }, spiega: g === 1 ? 'Era già ai minimi termini.' : x.n + ' : ' + g + ' = ' + nn + ' e ' + den + ' : ' + g + ' = ' + dd + '.' }, { titolo: 'Riduci', testo: g === 1 ? 'Nessun numero, a parte 1, divide sia ' + x.n + ' sia ' + den + ': la frazione è già la più semplice. Riscrivi ' + x.n + '/' + den + '.' : 'Ridurre vuol dire usare numeri più piccoli senza cambiare il valore. Quale numero divide sia ' + x.n + ' sia ' + den + '? Dividi sopra e sotto, finché si può. Quanto diventa ' + x.n + '/' + den + '?' })
    ], fine: '<p class="tt-q">' + F(x) + ' = ' + nn + '/' + dd + '</p><p class="mm-p">Un decimale finito è sempre una frazione con 10, 100, 1000… al denominatore (poi si riduce).</p>' }; };
    q.soluzione = function () { return solDecfr(x); };
    q.guida = function () { TU.avvia(def, $('metodo')); }; q.def = def; return q;
  };
  function F2(n, d) { return d === 1 ? String(n) : n + '/' + d; }
  /* lettura */
  Gen.leggi = function (liv) {
    var g = liv === 1 ? 2 : liv === 2 ? 3 : 4, u = rnd(0, liv === 1 ? 9 : 60), x = { n: 0, s: Math.min(g - 1, 3) }; x.n = u * P10[x.s] + rnd(1, P10[x.s] - 1);
    if (Math.random() < 0.5) { x.s = Math.min(g - 1, 3); x.n = u * P10[x.s] + rnd(1, 9); } // zeri nel mezzo
    var q = Q.dec(fmt(x.n, x.s), { html: '<p class="tt-q">Scrivi con le cifre: <strong>' + leggi(x) + '</strong>.</p>', aiuti: ['I <strong>decimi</strong> sono 1 cifra dopo la virgola, i <strong>centesimi</strong> 2, i <strong>millesimi</strong> 3.', 'Se mancano cifre, riempi con zeri subito dopo la virgola: 7 centesimi → 0,07.'], formato: 'Scrivi il numero con la virgola.' });
    q.soluzione = function () { return solLeggi(x); };
    return q;
  };
  /* ordinare */
  Gen.ordina = function (liv) {
    var lista = [], g = grandezze(liv);
    while (lista.length < 3) { var x = Math.random() < 0.3 && lista.length ? { n: lista[0].n * 10 + rnd(1, 9), s: lista[0].s + 1 } : casuale(liv === 1 ? 5 : 9, pesca(g.s)); if (!lista.some(function (y) { return T.ugualiDec(x, y); })) lista.push(x); }
    var s = Math.max.apply(null, lista.map(function (x) { return x.s; })), min = lista.slice().sort(function (a, b) { return scala(a, s) - scala(b, s); })[0];
    var q = Q.scelta(String(lista.indexOf(min)), lista.map(function (x, i) { return [String(i), F(x)]; }), { html: '<p class="tt-q">Quale di questi tre numeri è il <strong>più piccolo</strong>?</p>', aiuti: AIUTI.ordina });
    q.verifica = function (v) { return { ok: v === String(lista.indexOf(min)), msg: 'Porta tutti allo stesso numero di decimali: ' + lista.map(function (x) { return fmt(scala(x, s), s); }).join(' · ') }; };
    q.rivela = function () { return F(min); };
    q.soluzione = function () { return solOrdina(lista); };
    return q;
  };
  var NOMI_TIPI = ['leggi', 'confronta', 'ordina', 'arrotonda', 'somma', 'diff', 'per10', 'prodotto', 'frdec', 'decfr'];

  /* ════════ TUTOR ════════ */
  var TU = TUTOR.crea($('tt-area'), { altro: function () { nuovoTutor(); }, allenati: URL + '#allenati' });
  function nuovoTutor() {
    var t = $('tu-tipo').value, q = Gen[t]($('tu-liv').value | 0 || 2);
    if (!q.def) { t = 'confronta'; q = Gen[t](2); }
    TU.avvia(q.def);
  }
  $('tu-nuovo').addEventListener('click', nuovoTutor);
  ['tu-tipo', 'tu-liv'].forEach(function (id) { $(id).addEventListener('change', nuovoTutor); });
  nuovoTutor();

  /* ════════ ALLENATI ════════ */
  T.allenati({
    area: 'ex-area', conta: 'ex-conta', cambia: ['ex-tipo', 'ex-liv'],
    genera: function () { var t = $('ex-tipo').value; if (t === 'tutto') t = pesca(NOMI_TIPI); var q = Gen[t](+$('ex-liv').value); q.et = 'Esercizio'; q.tema = t; return q; },
    guida: function (q) { $('tu-tipo').value = q.tema; $('tu-liv').value = $('ex-liv').value; q.guida(); }, spiega: true
  });
  T.scheda({ titolo: 'I numeri decimali', genera: function (t, l) { if (t === 'tutto') t = pesca(NOMI_TIPI); return Gen[t](l); }, spiega: true });

  /* ════════ IL SERVIZIO ════════ */
  var COM = [
    { t: 'leggi', l: 1 }, { t: 'confronta', l: 2 }, { t: 'somma', l: 2 }, { t: 'arrotonda', l: 2 }, { t: 'per10', l: 3 }, { t: 'prodotto', l: 3 }
  ];
  var CTX = ['Il tavolo 3 ordina:', 'Dalla cucina chiedono:', 'Il cassiere deve controllare:', 'Lo scontrino del tavolo 7:', 'Il magazziniere segnala:', 'L\'ordine speciale dello chef:'];
  T.servizio({
    area: 'sv-area', chiave: ID, livelli: [0, 1, 2, 3, 4, 5], tempoMax: 75,
    genera: function (liv, i) { var c = COM[i], q = Gen[c.t](c.l); q.intro = CTX[i]; return q; }
  });

  /* ════════ MISSIONE ════════ */
  function m(intro, att, hint, dopo, sol, tipo) { var q = tipo === 'frac' ? Q.frac(att[0], att[1], { hint: hint, dopo: dopo }) : Q.dec(att, { hint: hint, dopo: dopo, formato: 'Scrivi il risultato con la virgola.' }); q.intro = intro; q.soluzione = sol; return q; }
  var MI = [
    m('Il cassiere batte lo scontrino: <strong>2,50 € + 3,75 € + 1,20 €</strong>. Quanto devi pagare?', '7,45', 'Somma in colonna, virgola sotto virgola.', 'Il totale è 7,45 €.', function () {
      return spiegata([
        sp('Scegli l\'operazione', 'Lo scontrino mette insieme tutti i prezzi: si somma.', '2,50 + 3,75 + 1,20'),
        sp('Controlla le cifre', 'I prezzi hanno già tutti 2 cifre dopo la virgola: si mettono in colonna, virgola sotto virgola.', '2,50<br>3,75<br>1,20'),
        sp('Calcola senza la virgola', 'Per ora la virgola non si guarda: si sommano i centesimi, due numeri alla volta.', '250 + 375 = 625<br>625 + 120 = 745'),
        sp('Rimetti la virgola', 'I prezzi hanno 2 cifre dopo la virgola: anche il totale.', '745 → 7,45')
      ], 'devi pagare 7,45 €.', 'togli i prezzi uno alla volta: 7,45 − 1,20 = 6,25; 6,25 − 3,75 = 2,50, il primo prezzo.');
    }),
    m('Hai 10 € e paghi <strong>6,85 €</strong>. Quanto ti danno di resto?', '3,15', 'Calcola 10,00 − 6,85: pareggia gli zeri.', 'Il resto è 3,15 €.', function () { return solSD('-', dec('10'), dec('6,85'), 'Il resto è quello che avanza: dai soldi che dai si toglie il prezzo.', function (v) { return 'ti danno ' + v + ' € di resto.'; }); }),
    m('Una ricetta per 1 persona usa <strong>0,15 kg</strong> di farina. Per <strong>10 persone</strong> quanta farina in kg?', '1,5', 'Per 10 la virgola si sposta di un posto a destra.', 'Servono 1,5 kg di farina.', function () { return solPer10(dec('0,15'), 1, true, dec('1,5'), 'Ogni persona riceve la stessa dose: per 10 persone si moltiplica per 10.', function (v) { return 'per 10 persone servono ' + v + ' kg di farina.'; }); }),
    m('Il prosciutto costa <strong>18,5 €</strong> al kg e ne prendi <strong>0,4 kg</strong>. Quanto costa? (Arrotonda ai centesimi se serve.)', '7,4', 'Fai 185 × 4 e rimetti la virgola: 2 cifre decimali in tutto.', 'Costa 7,40 €.', function () { return solProdotto(dec('18,5'), dec('0,4'), 'prosciutto', 'kg'); }),
    m('Scrivi come frazione ridotta il peso <strong>0,75 kg</strong> di burro (frazione di kg).', [3, 4], 'Con 2 cifre decimali il denominatore è 100: 75/100, poi riduci.', '0,75 = 3/4: i tre quarti di un chilo.', function () { return solDecfr(dec('0,75')); }, 'frac')
  ];
  T.missione({ area: 'mi-area', id: ID, titolo: 'I numeri decimali', icona: '⚖️', items: MI, spiega: true, rip: [
    { d: 'Scrivi 3 unità e 7 centesimi con le cifre.', r: '3,07', s: 'I centesimi occupano 2 posti: 7 centesimi è 0,07, quindi lo zero tiene il posto.' },
    { d: 'Quale è più grande: 0,5 o 0,25?', r: '0,5', s: '0,5 = 0,50 = 50 centesimi, più di 25 centesimi.' },
    { d: 'Arrotonda 4,678 ai centesimi.', r: '4,68', s: 'La cifra da guardare è 8: sale, il 7 diventa 8.' }
  ], url: URL });

  if (window.RIPASSO) RIPASSO.invito($('mt-ripasso'), 'mate-' + ID);
  if (window.PERCORSO) PERCORSO.vicine($('mt-tappe-nav'), ID);
  window.DECIMALI = { Gen: Gen, fmt: fmt, tondo: tondo, somma: somma, diff: diff, prod: prod, NOMI_TIPI: NOMI_TIPI, MI: MI };
})();
