/* ════════════════════════════════════════════════════════════
   AULA · Matematica · Tappa «I prodotti notevoli»
   Binomio: { A: monomio positivo, B: monomio positivo, s: +1 | −1 }  →  (A + sB)
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var ID = 'prodotti-notevoli', URL = 'aula/matematica/prodotti-notevoli.html';
  var T = window.TB, A = window.ALG, $ = T.$, rnd = T.rnd, pesca = T.pesca, M = T.M, Q = T.Q;
  var FORMP = 'Per esempio 4x^2 − 12x + 9 (senza parentesi, potenze con ^).';
  T.lim('mt-lim', 'main');
  function pol(b) { return [b.A, A.M(b.s * b.B.c, b.B.e)]; }
  function pm(p) { return '<mo>(</mo>' + A.mmlPoly(p) + '<mo>)</mo>'; }
  function mmlBin(b) { return pm(pol(b)); }
  function mathQ(b) { return '<math><msup><mrow>' + mmlBin(b) + '</mrow><mn>2</mn></msup></math>'; }
  function mathSD(b) { return '<math>' + pm([b.A, b.B]) + pm([b.A, A.M(-b.B.c, b.B.e)]) + '</math>'; }
  function testoBin(b) { return '(' + A.testoPoly(pol(b)) + ')'; }
  function genBin(liv) {
    var a, B;
    if (liv === 1) { a = A.M(1, { x: 1 }); B = A.M(rnd(1, 9), {}); }
    else if (liv === 2) { a = A.M(rnd(2, 4), { x: 1 }); B = A.M(rnd(1, 7), {}); }
    else { var two = Math.random() < 0.6; a = A.M(rnd(1, 4), { a: 1 }); B = two ? A.M(rnd(1, 5), { b: 1 }) : A.M(rnd(1, 7), {}); if (Math.random() < 0.3) a = A.M(a.c, { x: 2 }); }
    return { A: a, B: B, s: Math.random() < 0.5 ? 1 : -1 };
  }
  function quadrato(b) { return A.mulP(pol(b), pol(b)); }
  function sdiff(b) { return A.mulP([b.A, b.B], [b.A, A.M(-b.B.c, b.B.e)]); }

  /* ════════ IL CASO ════════ */
  (function () {
    var C = $('pn-caso'), S = { i: 0, ok: 0 };
    var D = [
      { t: 'Una teglia quadrata ha il lato lungo <strong>x + 3</strong> centimetri. Qual è la sua area, cioè <strong>(x + 3)²</strong>?', o: [['a', 'x² + 9'], ['b', 'x² + 6x + 9'], ['c', '2x + 6']], g: 'b', s: 'Il quadrato ha 4 pezzi: un quadrato x², due rettangoli 3x e un quadratino 3² = 9: <strong>x² + 6x + 9</strong>. Chi scrive x² + 9 dimentica i due rettangoli, cioè 6x.' },
      { t: 'Senza calcolatrice: <strong>52²</strong>. Scomponi 52 = 50 + 2 e usa quello che hai appena visto: (50 + 2)² = 2500 + 2·50·2 + 4. Quanto fa?', o: [['a', '2504'], ['b', '2704'], ['c', '2604']], g: 'b', s: '2500 + <strong>200</strong> + 4 = <strong>2704</strong>. Questo trucco, il <strong>quadrato di un binomio</strong>, ti fa calcolare a mente i quadrati vicini a un numero tondo.' },
      { t: 'E <strong>48 · 52</strong>? 48 è 50 − 2 e 52 è 50 + 2. Allora basta fare 50² − 2². Quanto fa?', o: [['a', '2496'], ['b', '2500'], ['c', '2404']], g: 'a', s: '(50 − 2)(50 + 2) = 50² − 2² = 2500 − 4 = <strong>2496</strong>. Questo è il prodotto <strong>somma per differenza</strong>: a² − b². I termini di mezzo si annullano.' }
    ];
    function disegna(ris) {
      if (S.i >= D.length) { C.innerHTML = '<div class="tt-fine"><p class="tt-et">Caso chiuso</p><p class="tt-q">Due formule da sapere a memoria ti fanno battere la calcolatrice.</p><p class="tt-stat">Hai risposto giusto a ' + S.ok + ' su ' + D.length + '. Sotto: il quadrato a pezzi, il gioco del calcolo mentale e le regole.</p><div class="fz-azioni"><button type="button" class="fz-btn sec" id="pn-rifai">Rifai il caso</button></div></div>'; return; }
      var d = D[S.i], h = '<div class="tt-prog"><span>Domanda ' + (S.i + 1) + ' di ' + D.length + '</span></div><p class="tt-q">' + d.t + '</p>';
      if (!ris) h += '<div class="tt-sc" role="group" aria-label="Scegli la risposta">' + d.o.map(function (o) { return '<button type="button" class="fz-btn sec" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
      else h += '<p class="fz-fb ' + (ris.ok ? 'si' : 'mezzo') + '" role="status">' + (ris.ok ? 'Esatto! ' : 'Quasi: ') + d.s + '</p><div class="fz-azioni"><button type="button" class="fz-btn" id="pn-avanti">' + (S.i + 1 >= D.length ? 'Chiudi il caso' : 'Avanti') + '</button></div>';
      C.innerHTML = h; if (ris) C.querySelector('#pn-avanti').focus();
    }
    C.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.v !== undefined) { var g = b.dataset.v === D[S.i].g; if (g) S.ok++; disegna({ ok: g }); return; }
      if (b.id === 'pn-avanti') { S.i++; disegna(); var x = C.querySelector('button'); if (x) x.focus(); return; }
      if (b.id === 'pn-rifai') { S = { i: 0, ok: 0 }; disegna(); }
    });
    disegna();
  })();

  /* ════════ IL QUADRATO A PEZZI ════════ */
  (function () {
    var SA = $('qp-a'), SB = $('qp-b'), SV = $('qp-svg'), OUT = $('qp-out');
    function disegna() {
      var a = +SA.value, b = +SB.value, U = 22, ox = 24, oy = 24, W = (a + b) * U;
      var s = '<svg viewBox="0 0 ' + (W + 60) + ' ' + (W + 50) + '" role="img" aria-label="Quadrato di lato ' + a + ' più ' + b + ' diviso in un quadrato ' + a + ' per ' + a + ', due rettangoli ' + a + ' per ' + b + ' e un quadrato ' + b + ' per ' + b + '">';
      var cel = [[ox, oy, a * U, a * U, '#cfe3c8', 'a² = ' + a * a], [ox + a * U, oy, b * U, a * U, '#f6dcb0', 'ab = ' + a * b], [ox, oy + a * U, a * U, b * U, '#f6dcb0', 'ab = ' + a * b], [ox + a * U, oy + a * U, b * U, b * U, '#e7c7c0', 'b² = ' + b * b]];
      cel.forEach(function (c) { s += '<rect x="' + c[0] + '" y="' + c[1] + '" width="' + c[2] + '" height="' + c[3] + '" fill="' + c[4] + '" stroke="#2C3E2D" stroke-width="2"/><text x="' + (c[0] + c[2] / 2) + '" y="' + (c[1] + c[3] / 2 + 5) + '" text-anchor="middle" font-size="' + (c[2] < 60 ? 12 : 15) + '" font-weight="700" fill="#1f2d20">' + c[5] + '</text>'; });
      s += '<text x="' + (ox + a * U / 2) + '" y="16" text-anchor="middle" font-size="14">a = ' + a + '</text><text x="' + (ox + a * U + b * U / 2) + '" y="16" text-anchor="middle" font-size="14">b = ' + b + '</text></svg>';
      SV.innerHTML = s;
      var tot = (a + b) * (a + b), sol = a * a + b * b;
      OUT.innerHTML = '<p class="mm-p"><math><msup><mrow><mo>(</mo><mn>' + a + '</mn><mo>+</mo><mn>' + b + '</mn><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>' + tot + '</mn></math>, e i pezzi sono: <strong>' + (a * a) + ' + ' + (a * b) + ' + ' + (a * b) + ' + ' + (b * b) + ' = ' + tot + '</strong>. Cioè a² + 2ab + b².</p><p class="fz-fb mezzo">Attenzione: se scrivi solo a² + b² trovi ' + sol + ', non ' + tot + '. Mancano i due rettangoli: <strong>2ab = ' + (2 * a * b) + '</strong>.</p>';
    }
    [SA, SB].forEach(function (e) { e.addEventListener('change', disegna); });
    disegna();
  })();

  /* ════════ IL CALCOLO MENTALE ════════ */
  function mentale(liv) {
    var base = liv === 1 ? pesca([10, 20, 30]) : liv === 2 ? pesca([50, 100, 40, 60]) : pesca([100, 200, 300, 500]), d = rnd(1, liv === 1 ? 3 : liv === 2 ? 4 : 6), tipo = Math.random() < 0.5 ? 'q' : 'sd', s = Math.random() < 0.5 ? 1 : -1;
    return mentaleDi(tipo, base, d, s);
  }
  /* il conto a mente, con la soluzione a passi e la riga breve per il gioco */
  function mentaleDi(tipo, base, d, s) {
    var sg = s > 0 ? ' + ' : ' − ', ris, B2 = base * base, d2 = d * d, dp = 2 * base * d;
    if (tipo === 'q') {
      var n = base + s * d; ris = n * n;
      return { tipo: tipo, ris: ris, html: 'Calcola a mente <strong>' + n + '²</strong>.', hint: 'Scrivi ' + n + ' come ' + base + sg + d + '. Poi usa la formula del quadrato di un binomio.',
        spiega: n + '² = (' + base + sg + d + ')² = ' + B2 + sg + dp + ' + ' + d2 + ' = <strong>' + ris + '</strong>',
        sol: function () { return T.spiegata([
          T.sp('Cerca il numero tondo vicino', 'Con i numeri tondi il conto è facile.', n + ' = ' + base + sg + d),
          T.sp('Quadrato del numero tondo', 'Moltiplica il numero per se stesso.', base + ' · ' + base + ' = ' + B2),
          T.sp('Doppio prodotto', 'Moltiplica 2 per il primo numero e per il secondo.', '2 · ' + base + ' · ' + d + ' = ' + dp),
          T.sp('Quadrato del numero piccolo', 'Moltiplica il numero per se stesso.', d + ' · ' + d + ' = ' + d2),
          T.sp('Metti insieme i tre pezzi', s > 0 ? 'In ' + base + ' + ' + d + ' c\'è il più: il doppio prodotto si somma.' : 'In ' + base + ' − ' + d + ' c\'è il meno: il doppio prodotto si toglie. Il quadrato del numero piccolo si aggiunge sempre.', B2 + sg + dp + ' = ' + (B2 + s * dp) + '<br>' + (B2 + s * dp) + ' + ' + d2 + ' = ' + ris)
        ], ris, n + ' · ' + n + ' = ' + ris + '. Puoi controllare con la calcolatrice.'); } };
    }
    var x = base - d, y = base + d; ris = x * y;
    return { tipo: tipo, ris: ris, html: 'Calcola a mente <strong>' + x + ' · ' + y + '</strong>.', hint: x + ' è ' + base + ' − ' + d + '. ' + y + ' è ' + base + ' + ' + d + '. Usa la formula della somma per differenza.',
      spiega: x + ' · ' + y + ' = (' + base + ' − ' + d + ')(' + base + ' + ' + d + ') = ' + B2 + ' − ' + d2 + ' = <strong>' + ris + '</strong>',
      sol: function () { return T.spiegata([
        T.sp('Cerca il numero tondo in mezzo', 'I due numeri sono alla stessa distanza da ' + base + '.', x + ' = ' + base + ' − ' + d + '<br>' + y + ' = ' + base + ' + ' + d),
        T.sp('Quadrato del numero tondo', 'Moltiplica il numero per se stesso.', base + ' · ' + base + ' = ' + B2),
        T.sp('Quadrato del numero piccolo', 'Moltiplica il numero per se stesso.', d + ' · ' + d + ' = ' + d2),
        T.sp('Sottrai', 'Una somma per una differenza fa: primo quadrato meno secondo quadrato.', B2 + ' − ' + d2 + ' = ' + ris)
      ], ris, x + ' · ' + y + ' = ' + ris + '. Puoi controllare con la calcolatrice.'); } };
  }
  (function () {
    var C = $('cm-area'), S = { m: null, ris: null, serie: 0, best: 0, liv: 1 };
    function nuovo() { S.m = mentale(S.liv); S.ris = null; disegna(); }
    function disegna() {
      var h = '<div class="fz-scelte mm-due"><div><label for="cm-liv">Difficoltà</label><select id="cm-liv"><option value="1"' + (S.liv === 1 ? ' selected' : '') + '>1 · vicino a 10, 20, 30</option><option value="2"' + (S.liv === 2 ? ' selected' : '') + '>2 · vicino a 50 o 100</option><option value="3"' + (S.liv === 3 ? ' selected' : '') + '>3 · numeri grandi</option></select></div></div><p class="tt-q">' + S.m.html + '</p>';
      if (!S.ris) h += '<form class="mm-tf" novalidate><div class="tt-num tb-num"><label for="cm-r">Il risultato</label><input id="cm-r" type="text" inputmode="numeric" autocomplete="off"/></div><button type="submit" class="fz-btn">Controlla</button></form><div class="fz-azioni"><button type="button" class="fz-btn sec" id="cm-aiuto">Suggerimento</button></div><p class="fz-fb" id="cm-fb" role="status" aria-live="polite"></p>';
      else h += '<p class="fz-fb ' + (S.ris.ok ? 'si' : 'no') + '" role="status">' + (S.ris.ok ? 'Esatto! ' : 'Non proprio. ') + S.m.spiega + '</p><div class="fz-azioni"><button type="button" class="fz-btn" id="cm-altro">Un altro calcolo</button></div>';
      h += '<p class="fz-conta">Giusti in fila: ' + S.serie + ' · record in questa visita: ' + S.best + '</p>';
      C.innerHTML = h;
    }
    C.addEventListener('submit', function (ev) {
      ev.preventDefault(); var v = T.intero($('cm-r').value);
      if (v === null) { $('cm-fb').className = 'fz-fb no'; $('cm-fb').textContent = 'Scrivi un numero intero.'; return; }
      var ok = v === S.m.ris; S.serie = ok ? S.serie + 1 : 0; S.best = Math.max(S.best, S.serie); S.ris = { ok: ok }; disegna(); C.querySelector('#cm-altro').focus();
    });
    C.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) return; if (b.id === 'cm-altro') { nuovo(); $('cm-r').focus(); } if (b.id === 'cm-aiuto') { var f = $('cm-fb'); f.className = 'fz-fb mezzo'; f.textContent = S.m.hint; } });
    C.addEventListener('change', function (ev) { if (ev.target.id === 'cm-liv') { S.liv = +ev.target.value; nuovo(); $('cm-liv').focus(); } });
    nuovo();
  })();

  /* ════════ GENERATORI ════════ */
  function monoQ(att, aiuti, spiega, tit, testoP, lav) { return { lav: lav, tipo: 'num', testo_libero: true, titolo: tit, testo: testoP, verifica: function (v) { return A.giudicaMono(v, att); }, aiuti: aiuti, rivela: function () { return A.testoMono(att); }, spiega: spiega }; }
  function polyQ(att, aiuti, spiega, tit, testoP, lav) { return { lav: lav, tipo: 'num', testo_libero: true, titolo: tit, testo: testoP, verifica: function (v) { return A.giudicaPoly(v, att); }, aiuti: aiuti, rivela: function () { return A.testoPoly(att); }, spiega: spiega }; }
  var sp = T.sp;
  function pp(m) { return '(' + A.testoMono(m) + ')'; }
  function quad(m) { return A.testoMono(m) + ' · ' + A.testoMono(m) + ' = ' + A.testoMono(A.mulM(m, m)); }
  function doppio(b) { return '2 · ' + A.testoMono(b.A) + ' · ' + A.testoMono(b.B); }
  function pezzi(b) { return { a2: A.mulM(b.A, b.A), dp: A.mulM(A.M(2 * b.s, {}), A.mulM(b.A, b.B)), dpPos: A.mulM(A.M(2, {}), A.mulM(b.A, b.B)), b2: A.mulM(b.B, b.B) }; }
  function vale(p, v) { return A.num(A.valutaP(p, v)); }
  function provaNum(b, tipo) { /* a = x = 2 e b = 1: i due membri danno lo stesso numero */
    var v = { x: 2, a: 2, b: 1 }, L = Object.keys(Object.assign({}, b.A.e, b.B.e)).sort(), p = A.valutaP(pol(b), v), q = A.valutaP([b.A, A.M(-b.s * b.B.c, b.B.e)], v), r = tipo === 'q' ? p * p : A.valutaP(sdiff(b), v), p1 = A.valutaP([b.A, b.B], v), p2 = A.valutaP([b.A, A.M(-b.B.c, b.B.e)], v);
    return 'metti ' + L.map(function (k) { return k + ' = ' + v[k]; }).join(' e ') + '. Il calcolo di partenza diventa ' + (tipo === 'q' ? A.par(p) + '²' : A.num(p1) + ' · ' + A.par(p2)) + ' = ' + A.num(r) + '. Anche il risultato vale ' + A.num(r) + ': torna.';
  }
  function passiQ(b) {
    var z = pezzi(b);
    return [
      sp('Trova i due termini', 'Il binomio ha due termini. Il segno in mezzo serve dopo, per il doppio prodotto.', 'primo: ' + A.testoMono(b.A) + '<br>secondo: ' + A.testoMono(b.B)),
      sp('Quadrato del primo', 'Moltiplica il primo termine per se stesso.' + (b.A.c > 1 ? ' Si eleva anche il numero davanti.' : ''), quad(b.A)),
      sp('Doppio prodotto', 'Moltiplica 2 per il primo termine e per il secondo.', doppio(b) + ' = ' + A.testoMono(z.dpPos)),
      sp('Quadrato del secondo', 'Moltiplica il secondo termine per se stesso. Il risultato ha sempre il segno più.', quad(b.B)),
      sp('Metti insieme i tre pezzi', b.s > 0 ? 'Nel binomio c\'è il più: il doppio prodotto ha il segno più.' : 'Nel binomio c\'è il meno: il doppio prodotto ha il segno meno.', A.testoPoly(quadrato(b)))
    ];
  }
  function solQ(b) { return T.spiegata(passiQ(b), A.testoPoly(quadrato(b)), provaNum(b, 'q'), 'Prova con un numero:'); }
  function mezzoSD(b) { var ab = A.mulM(b.A, b.B), L = [A.mulM(b.A, b.A), A.M(-ab.c, ab.e), ab, A.neg([A.mulM(b.B, b.B)])[0]]; return A.testoSegnato(L); }
  function passiSD(b) {
    return [
      sp('Riconosci la formula', 'Le due parentesi hanno gli stessi termini. Cambia solo il segno in mezzo: è una somma per una differenza.', 'primo: ' + A.testoMono(b.A) + '<br>secondo: ' + A.testoMono(b.B)),
      sp('Quadrato del primo', 'Moltiplica il primo termine per se stesso.' + (b.A.c > 1 ? ' Si eleva anche il numero davanti.' : ''), quad(b.A)),
      sp('Quadrato del secondo', 'Moltiplica il secondo termine per se stesso.', quad(b.B)),
      sp('Guarda i termini di mezzo', 'Se moltiplichi tutto per tutto, trovi anche due termini simili. Hanno lo stesso colore e la stessa linea sotto. Uno ha il più e uno ha il meno: insieme fanno 0.', mezzoSD(b)),
      sp('Metti il meno in mezzo', 'I termini di mezzo sono spariti. Resta: primo quadrato <strong>meno</strong> secondo quadrato.', A.testoPoly(sdiff(b)))
    ];
  }
  function solSD(b) { return T.spiegata(passiSD(b), A.testoPoly(sdiff(b)), provaNum(b, 'sd'), 'Prova con un numero:'); }
  function quadG(m, ris, tit, testoP, spiega, lav) { return PASSI.prodotto(A, [m, m], ris, { tit: tit, testo: testoP, spiega: spiega, lav: lav }); }
  /* il doppio prodotto: numeri, lettere uguali, segno */
  function doppioG(b, z) {
    var K = PASSI.caselle(A, [A.M(2, {}), b.A, b.B]); K.campi[0].et = K.campi[0].et.replace('I numeri', 'I numeri davanti');
    K.campi.push({ et: 'Il segno:', opz: [['+', 'più'], ['−', 'meno']], att: b.s > 0 ? '+' : '−', msg: 'Guarda il segno dentro la parentesi di partenza: il doppio prodotto ha lo stesso segno.' });
    return PASSI.campi({ tit: 'Il doppio prodotto', testo: 'Il doppio prodotto è 2 per il primo termine per il secondo: ' + doppio(b) + '. Calcolalo un pezzo alla volta.', campi: K.campi, ris: A.testoMono(z.dp),
      aiuti: ['Prima moltiplica i numeri.' + (K.uno ? ' Se davanti a una lettera non c\'è un numero, vale 1.' : ''), b.s > 0 ? 'Nel binomio c\'è il più: il doppio prodotto ha il segno più.' : 'Nel binomio c\'è il meno: il doppio prodotto ha il segno meno.'],
      spiega: doppio(b) + ' = ' + A.testoMono(z.dpPos) + '. Nel binomio c\'è il ' + (b.s > 0 ? 'più' : 'meno') + ', quindi si scrive <strong>' + (b.s > 0 ? '+' : '') + A.testoMono(z.dp) + '</strong>.', lav: 'doppio prodotto: ' + (b.s > 0 ? '+' : '') + A.testoMono(z.dp) });
  }
  function defQ(b) {
    var z = pezzi(b), r = quadrato(b);
    return { testata: '<p class="tt-q">Sviluppa ' + mathQ(b) + '</p>', passi: [
      quadG(b.A, z.a2, 'Il quadrato del primo', 'Il primo termine è ' + A.testoMono(b.A) + '. Il quadrato vuol dire moltiplicarlo per se stesso: ' + quad(b.A).split(' = ')[0] + '.', quad(b.A) + '.', 'quadrato del primo: ' + A.testoMono(z.a2)),
      doppioG(b, z),
      quadG(b.B, z.b2, 'Il quadrato del secondo', 'Il secondo termine è ' + A.testoMono(b.B) + '. Moltiplicalo per se stesso: ' + quad(b.B).split(' = ')[0] + '.', quad(b.B) + '. Il segno è sempre più.', 'quadrato del secondo: +' + A.testoMono(z.b2)),
      polyQ(r, ['Guarda la lavagna: i pezzi sono tre. Scrivili in fila, nell\'ordine in cui li hai trovati.'], 'Hai messo insieme i tre pezzi.', 'Il risultato', 'Metti in fila i tre pezzi della lavagna, ognuno con il suo segno. Qual è il risultato?')
    ], fine: '<p class="tt-q">' + testoBin(b) + '² = ' + A.testoPoly(r) + '</p><p class="mm-p">Quadrato del primo, ' + (b.s > 0 ? 'più' : 'meno') + ' il doppio prodotto, più il quadrato del secondo.</p>' };
  }
  function defSD(b) {
    var z = pezzi(b), r = sdiff(b);
    return { testata: '<p class="tt-q">Sviluppa ' + mathSD(b) + '</p>', passi: [
      quadG(b.A, z.a2, 'Il quadrato del primo', 'In tutte e due le parentesi il primo termine è ' + A.testoMono(b.A) + '. Moltiplicalo per se stesso: ' + quad(b.A).split(' = ')[0] + '.', quad(b.A) + '.', 'quadrato del primo: ' + A.testoMono(z.a2)),
      quadG(b.B, z.b2, 'Il quadrato del secondo', 'Il secondo termine è ' + A.testoMono(b.B) + ', una volta con il più e una volta con il meno. Calcola il suo quadrato: ' + quad(b.B).split(' = ')[0] + '.', quad(b.B) + '.', 'quadrato del secondo: ' + A.testoMono(z.b2)),
      polyQ(r, ['I termini di mezzo si annullano: ne restano solo due.', 'Scrivi: ' + A.testoMono(z.a2) + ', poi il segno −, poi ' + A.testoMono(z.b2) + '.'], 'I termini di mezzo si annullano.', 'Il risultato', 'Ora scrivi il primo quadrato, il segno meno e il secondo quadrato. Qual è il risultato?')
    ], fine: '<p class="tt-q">' + testoBin({ A: b.A, B: b.B, s: 1 }) + testoBin({ A: b.A, B: b.B, s: -1 }) + ' = ' + A.testoPoly(r) + '</p><p class="mm-p">Somma per differenza: primo quadrato meno secondo quadrato.</p>' };
  }
  var Gen = {};
  function guidaQ(b) { return function () { T.menuGuida(b.s > 0 ? 'qsomma' : 'qdiff'); TU.avvia(defQ(b), $('metodo')); }; }
  Gen.quadrato = function (liv) {
    var b = genBin(liv), r = quadrato(b), q = { tipo: 'testo', html: '<p class="tt-q">Sviluppa ' + mathQ(b) + '</p>', formato: FORMP, aiuti: ['I pezzi sono tre: quadrato del primo, doppio prodotto, quadrato del secondo.', 'Il doppio prodotto ha il segno che c\'è nel binomio. I due quadrati hanno sempre il più.'], verifica: function (v) { return A.giudicaPoly(v, r); }, rivela: function () { return A.testoPoly(r); } };
    q.guida = guidaQ(b); q.soluzione = function () { return solQ(b); }; return q;
  };
  Gen.sd = function (liv) {
    var b = genBin(liv), r = sdiff(b), q = { tipo: 'testo', html: '<p class="tt-q">Sviluppa ' + mathSD(b) + '</p>', formato: FORMP, aiuti: ['Le parentesi hanno gli stessi termini, ma segno diverso: è una somma per una differenza.', 'Il risultato è: quadrato del primo meno quadrato del secondo.'], verifica: function (v) { return A.giudicaPoly(v, r); }, rivela: function () { return A.testoPoly(r); } };
    q.guida = function () { T.menuGuida('sd'); TU.avvia(defSD(b), $('metodo')); }; q.soluzione = function () { return solSD(b); }; return q;
  };
  Gen.riconosci = function (liv) {
    var k = pesca(['q', 'sd', 'nn']), b = genBin(Math.max(2, liv)), html, att, q2;
    if (k === 'q') { html = mathQ(b); att = 'q'; }
    else if (k === 'sd') { html = mathSD(b); att = 'sd'; }
    else { var p = pol(b); q2 = A.riduci([A.M(b.A.c + 1, b.A.e), A.M(b.B.c + 2, b.B.e)]); html = '<math>' + pm(p) + pm(q2) + '</math>'; att = 'nn'; }
    var q = Q.scelta(att, [['q', 'Quadrato di un binomio'], ['sd', 'Somma per differenza'], ['nn', 'Nessuno dei due']], { html: '<p class="tt-q">Che tipo di prodotto è? ' + html + '</p>', aiuti: ['Le due parentesi sono uguali? Allora è il quadrato di un binomio.', 'Hanno gli stessi termini, ma il segno in mezzo è diverso? Allora è una somma per differenza.'] });
    q.rivela = function () { return { q: 'un quadrato di binomio', sd: 'una somma per differenza', nn: 'nessuno dei due' }[att]; };
    q.soluzione = function () {
      var B1 = k === 'sd' ? testoBin({ A: b.A, B: b.B, s: 1 }) : testoBin(b), B2 = k === 'q' ? B1 : k === 'sd' ? testoBin({ A: b.A, B: b.B, s: -1 }) : '(' + A.testoPoly(q2) + ')';
      return T.spiegata([
        sp('Scrivi le due parentesi', k === 'q' ? 'Un quadrato è una moltiplicazione per se stesso: la parentesi si scrive due volte.' : 'Guarda le due parentesi, una accanto all\'altra.', 'prima: ' + B1 + '<br>seconda: ' + B2),
        sp('Confronta i termini', k === 'q' ? 'Le due parentesi sono uguali.' : k === 'sd' ? 'I termini sono gli stessi. Cambia solo il segno in mezzo.' : 'I termini sono diversi: non si può usare nessuna delle due formule.', { q: 'parentesi uguali → quadrato di un binomio', sd: 'segni diversi → somma per differenza', nn: 'termini diversi → nessuno dei due' }[k])
      ], q.rivela(), { q: 'quadrato del primo, doppio prodotto, quadrato del secondo.', sd: 'primo quadrato meno secondo quadrato.', nn: 'si moltiplica ogni termine della prima parentesi per ogni termine della seconda.' }[k], 'Come si calcola:');
    }; return q;
  };
  Gen.completa = function (liv) {
    var b = genBin(liv), a2 = A.mulM(b.A, b.A), dp = A.mulM(A.M(2 * b.s, {}), A.mulM(b.A, b.B)), b2 = A.mulM(b.B, b.B), h = pesca([0, 1, 1, 2]), tutti = [a2, dp, b2];
    var mm = tutti.map(function (m, i) { return i === h ? '<mspace width="0.3em"/><mi>?</mi><mspace width="0.3em"/>' : (i ? '<mo>' + (m.c < 0 ? '−' : '+') + '</mo>' + A.mmlMono(A.M(Math.abs(m.c), m.e), true) : A.mmlMono(m, true)); }).join('');
    var att = tutti[h], q = { tipo: 'testo', html: '<p class="tt-q">Manca un termine:<br><math><msup><mrow>' + mmlBin(b) + '</mrow><mn>2</mn></msup><mo>=</mo>' + mm + '</math><br>Quale? Scrivilo con il suo segno.</p>', formato: 'Per esempio −12x oppure 9.', aiuti: ['I pezzi sono tre: quadrato del primo, doppio prodotto, quadrato del secondo. Quale non c\'è?', ['Manca il quadrato del primo.', 'Manca il doppio prodotto: 2 per il primo per il secondo. Attenzione al segno.', 'Manca il quadrato del secondo.'][h]], verifica: function (v) { var x = A.parseMono(v); if (!x) return { ok: false, msg: 'Scrivi un monomio, con il segno se serve.' }; return A.giudicaMono(v, att); }, rivela: function () { return A.testoMono(att); } };
    q.guida = guidaQ(b);
    q.soluzione = function () {
      var z = pezzi(b), nomi = ['il quadrato del primo', 'il doppio prodotto', 'il quadrato del secondo'];
      return T.spiegata([
        sp('Ricorda i tre pezzi', 'Lo sviluppo di un quadrato ha sempre questi pezzi, in quest\'ordine.', 'quadrato del primo<br>doppio prodotto<br>quadrato del secondo'),
        sp('Trova quale manca', 'Confronta i pezzi con quelli già scritti.', 'manca ' + nomi[h]),
        sp('Calcolalo', ['Moltiplica il primo termine per se stesso.', 'Moltiplica 2 per il primo termine e per il secondo. Nel binomio c\'è il ' + (b.s > 0 ? 'più: il segno è più.' : 'meno: il segno è meno.'), 'Moltiplica il secondo termine per se stesso. Il segno è sempre più.'][h], [quad(b.A), doppio(b) + ' = ' + A.testoMono(z.dpPos) + (b.s < 0 ? '<br>con il segno: ' + A.testoMono(z.dp) : ''), quad(b.B)][h])
      ], A.testoMono(att), testoBin(b) + '² = ' + A.testoPoly(quadrato(b)), 'Lo sviluppo completo:');
    }; return q;
  };
  Gen.mentale = function (liv) { var m = mentale(liv), q = Q.num(m.ris, { html: '<p class="tt-q">' + m.html + '</p>', aiuti: [m.hint], formato: 'Scrivi il numero.' }); q.soluzione = m.sol; return q; };
  function mo(x) { var e = {}; e[x] = 1; return e; }
  Gen.errore = function (liv) {
    var kind = pesca(['sq1', 'sq2', 'sd', 'seg', 'ok', 'ok']), cp = pesca(['ab', 'xy']), a = cp[0], b = cp[1], riga, causa;
    var opz = [['ok', 'Nessun errore, è tutto giusto'], ['mezzo', 'Ha dimenticato il doppio prodotto'], ['sdsegno', 'Tra i due quadrati ha messo + invece di −'], ['segnoDP', 'Ha sbagliato il segno del doppio prodotto']];
    var A2 = a + '²', B2 = b + '²';
    if (kind === 'sq1') { riga = '(' + a + ' + ' + b + ')² = ' + A2 + ' + ' + B2; causa = 'mezzo'; }
    else if (kind === 'sq2') { riga = '(' + a + ' − ' + b + ')² = ' + A2 + ' − ' + B2; causa = 'mezzo'; }
    else if (kind === 'sd') { riga = '(' + a + ' + ' + b + ')(' + a + ' − ' + b + ') = ' + A2 + ' + ' + B2; causa = 'sdsegno'; }
    else if (kind === 'seg') { riga = '(' + a + ' − ' + b + ')² = ' + A2 + ' + 2' + a + b + ' + ' + B2; causa = 'segnoDP'; }
    else { riga = '(' + a + ' − ' + b + ')² = ' + A2 + ' − 2' + a + b + ' + ' + B2; causa = 'ok'; }
    var q = Q.scelta(causa, opz.sort(function () { return Math.random() - 0.5; }), { html: '<p class="tt-q">Un compagno ha scritto: <strong>' + riga + '</strong><br>C\'è un errore?</p>', aiuti: ['Prova con i numeri: ' + a + ' = 5 e ' + b + ' = 2. Calcola prima e dopo il segno = e confronta.', kind === 'sd' ? 'Somma per differenza: primo quadrato meno secondo quadrato.' : 'In un quadrato i pezzi sono tre: quadrato del primo, doppio prodotto, quadrato del secondo.'] });
    q.rivela = function () { var t = opz.filter(function (o) { return o[0] === causa; })[0][1]; return t.charAt(0).toLowerCase() + t.slice(1); };
    q.soluzione = function () {
      var mb = { A: A.M(1, mo(a)), B: A.M(1, mo(b)), s: kind === 'sq1' ? 1 : -1 }, sd = kind === 'sd', L = sd ? passiSD(mb) : passiQ(mb), R = A.testoPoly(sd ? sdiff(mb) : quadrato(mb)), dest = riga.split(' = ')[1];
      var sin = sd ? 21 : kind === 'sq1' ? 49 : 9, comp = { sq1: 29, sq2: 21, sd: 29, seg: 49, ok: 9 }[kind], inizio = sd ? '(5 + 2) · (5 − 2) = 7 · 3 = 21' : kind === 'sq1' ? '(5 + 2)² = 7² = 49' : '(5 − 2)² = 3² = 9';
      return T.spiegata([sp('Fai una prova con i numeri', 'Scegli ' + a + ' = 5 e ' + b + ' = 2. Se i due risultati sono diversi, c\'è un errore.', 'calcolo di partenza: ' + inizio + '<br>risultato del compagno: ' + dest + ' → ' + comp + '<br>' + (sin === comp ? 'uguali: è giusto' : 'diversi: c\'è un errore'))].concat(L, [sp('Confronta', causa === 'ok' ? 'Il tuo risultato e quello del compagno sono uguali.' : 'I due risultati sono diversi: il compagno ha sbagliato.' + (kind === 'sq2' ? ' Ha dimenticato il doppio prodotto e ha messo il meno davanti all\'ultimo quadrato.' : ''), 'compagno: ' + dest + '<br>risultato giusto: ' + R)]), q.rivela(), riga.split(' = ')[0] + ' = ' + R + '.', 'Scritto bene:');
    }; return q;
  };
  var NOMI_TIPI = ['quadrato', 'sd', 'riconosci', 'completa', 'mentale', 'errore'];
  var TU = TUTOR.crea($('tt-area'), { altro: function () { nuovoTutor(); }, allenati: URL + '#allenati' });
  function nuovoTutor() { var t = $('tu-tipo').value, liv = +$('tu-liv').value, b = genBin(liv); if (t === 'qsomma') b.s = 1; if (t === 'qdiff') b.s = -1; TU.avvia(t === 'sd' ? defSD(b) : defQ(b)); }
  $('tu-nuovo').addEventListener('click', nuovoTutor);
  ['tu-tipo', 'tu-liv'].forEach(function (id) { $(id).addEventListener('change', nuovoTutor); });
  nuovoTutor();

  T.allenati({ area: 'ex-area', conta: 'ex-conta', cambia: ['ex-tipo', 'ex-liv'], spiega: true,
    genera: function () { var t = $('ex-tipo').value; if (t === 'tutto') t = pesca(NOMI_TIPI); var q = Gen[t](+$('ex-liv').value); q.et = 'Esercizio'; return q; },
    guida: function (q) { if (q.guida) q.guida(); } });
  T.scheda({ titolo: 'I prodotti notevoli', spiega: true, genera: function (t, l) { if (t === 'tutto') t = pesca(NOMI_TIPI); return Gen[t](l); } });

  var COM = [['mentale', 1], ['quadrato', 1], ['sd', 2], ['riconosci', 2], ['quadrato', 3], ['sd', 3]];
  var CTX = ['Il tavolo 1 chiede:', 'Dalla cucina arriva:', 'Il cassiere deve calcolare:', 'Il magazziniere riconosce:', 'Il pasticciere detta:', 'L\'ordine speciale dello chef:'];
  T.servizio({ area: 'sv-area', chiave: ID, livelli: [0, 1, 2, 3, 4, 5], tempoMax: 120,
    genera: function (l, i) { var q = Gen[COM[i][0]](COM[i][1]); q.intro = CTX[i]; return q; } });

  function mq(intro, q, hint, dopo) { q.intro = intro; q.hint = hint; q.dopo = dopo; return q; }
  var P = function (s) { return A.parsePoly(s).ridotto; };
  function tp(att) { return { tipo: 'testo', formato: FORMP, verifica: function (v) { return A.giudicaPoly(v, att); }, rivela: function () { return A.testoPoly(att); } }; }
  var MI = [
    mq('Sviluppa <strong>(x + 5)²</strong>.', tp(P('x^2+10x+25')), 'I pezzi sono tre: x², il doppio prodotto 2 · x · 5 e 5².', '(x + 5)² = x² + 10x + 25.'),
    mq('Sviluppa <strong>(2a − 3)²</strong>.', tp(P('4a^2-12a+9')), 'I pezzi sono (2a)², il doppio prodotto 2 · 2a · 3 e 3². Nel binomio c\'è il meno.', '(2a − 3)² = 4a² − 12a + 9.'),
    mq('Sviluppa <strong>(x + 4)(x − 4)</strong>.', tp(P('x^2-16')), 'Quadrato del primo meno quadrato del secondo.', '(x + 4)(x − 4) = x² − 16.'),
    mq('Calcola a mente <strong>99 · 101</strong>.', Q.num(9999, { formato: 'Scrivi il numero.' }), '99 è 100 − 1. 101 è 100 + 1. Usa la somma per differenza.', '10000 − 1 = 9999.'),
    mq('Calcola a mente <strong>31²</strong>.', Q.num(961, { formato: 'Scrivi il numero.' }), '31 è 30 + 1. I pezzi sono 30², 2 · 30 · 1 e 1².', '900 + 60 + 1 = 961.')
  ];
  var x1 = A.M(1, { x: 1 });
  MI[0].soluzione = function () { return solQ({ A: x1, B: A.M(5, {}), s: 1 }); };
  MI[1].soluzione = function () { return solQ({ A: A.M(2, { a: 1 }), B: A.M(3, {}), s: -1 }); };
  MI[2].soluzione = function () { return solSD({ A: x1, B: A.M(4, {}), s: 1 }); };
  MI[3].soluzione = mentaleDi('sd', 100, 1, 1).sol; MI[4].soluzione = mentaleDi('q', 30, 1, 1).sol;
  T.missione({ spiega: true, area: 'mi-area', id: ID, titolo: 'più veloci della calcolatrice', icona: '✨', items: MI, rip: [
    { d: '(a + b)² = ?', r: 'a² + 2ab + b²', s: 'Quadrato del primo, doppio prodotto, quadrato del secondo.' },
    { d: '(a + b)(a − b) = ?', r: 'a² − b²', s: 'I termini di mezzo si annullano.' },
    { d: '(x − 3)² = ?', r: 'x² − 6x + 9', s: 'Il doppio prodotto è −6x, il quadrato del secondo è +9.' }
  ], url: URL });

  if (window.RIPASSO) RIPASSO.invito($('mt-ripasso'), 'mate-' + ID);
  if (window.PERCORSO) PERCORSO.vicine($('mt-tappe-nav'), ID);
  window.NOTEVOLI = { Gen: Gen, MI: MI, NOMI_TIPI: NOMI_TIPI, genBin: genBin, quadrato: quadrato, sdiff: sdiff, testoBin: testoBin, mentale: mentale, defQ: defQ, defSD: defSD };
})();
