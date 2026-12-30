/* ════════════════════════════════════════════════════════════
   AULA · Matematica · Tappa «I polinomi»
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var ID = 'polinomi', URL = 'aula/matematica/polinomi.html';
  var T = window.TB, A = window.ALG, $ = T.$, rnd = T.rnd, pesca = T.pesca, M = T.M, Q = T.Q;
  var FORMP = 'Per esempio 3x^2 − 5x + 2 (senza parentesi, potenze con ^).';
  T.lim('mt-lim', 'main');
  function pm(p) { return '<mo>(</mo>' + A.mmlPoly(p) + '<mo>)</mo>'; }
  function mathExpr(o) {
    if (o.t === 'somma') return '<math>' + pm(o.p) + '<mo>+</mo>' + pm(o.q) + '</math>';
    if (o.t === 'diff') return '<math>' + pm(o.p) + '<mo>−</mo>' + pm(o.q) + '</math>';
    if (o.t === 'monopoly') return '<math>' + A.mmlMono(o.m) + pm(o.p) + '</math>';
    if (o.t === 'poly') return '<math>' + pm(o.p) + pm(o.q) + '</math>';
    return '<math>' + A.mmlPoly(o.p) + '</math>';
  }
  function testoExpr(o) {
    var P = function (p) { return '(' + A.testoPoly(p) + ')'; };
    if (o.t === 'somma') return P(o.p) + ' + ' + P(o.q);
    if (o.t === 'diff') return P(o.p) + ' − ' + P(o.q);
    if (o.t === 'monopoly') return A.testoMono(o.m) + P(o.p);
    if (o.t === 'poly') return P(o.p) + P(o.q);
    return A.testoPoly(o.p);
  }
  function risultato(o) {
    if (o.t === 'somma') return A.add(o.p, o.q);
    if (o.t === 'diff') return A.sub(o.p, o.q);
    if (o.t === 'monopoly') return A.mulP([o.m], o.p);
    if (o.t === 'poly') return A.mulP(o.p, o.q);
    return A.riduci(o.p);
  }
  /* generatori */
  function polyCasuale(nt, liv, lett, maxD) {
    lett = lett || ['x']; maxD = maxD || (liv === 1 ? 2 : 3); var lista = [], usati = {}, tent = 0;
    while (lista.length < nt && tent++ < 80) {
      var e = {}; if (lett.length === 1) { var d = rnd(0, maxD); if (d) e[lett[0]] = d; } else { var dx = rnd(0, maxD), dy = rnd(0, 2); if (dx) e[lett[0]] = dx; if (dy) e[lett[1]] = dy; }
      var m = A.M(rnd(1, liv === 3 ? 9 : 7) * (Math.random() < 0.4 ? -1 : 1), e), k = A.chiave(m);
      if (usati[k]) continue; usati[k] = 1; lista.push(m);
    }
    return A.riduci(lista);
  }
  var Q2 = function (liv) { return liv === 3 ? ['x', 'y'] : ['x']; };
  function genOp(t, liv) {
    for (var k = 0; k < 200; k++) {
      var L = Q2(liv), o;
      if (t === 'somma' || t === 'diff') { o = { t: t, p: polyCasuale(liv === 1 ? 2 : 3, liv, L), q: polyCasuale(liv === 1 ? 2 : 3, liv, L) }; if (o.p.length < 2 || o.q.length < 2) continue; var r = risultato(o); if (!r.length || r.length === o.p.length + o.q.length) continue; }
      else if (t === 'monopoly') { var m = A.casualeMono({ lettere: L, nl: 1, maxE: liv === 1 ? 1 : 2, maxC: 5 }); o = { t: t, m: m, p: polyCasuale(liv === 1 ? 2 : 3, liv, L, 2) }; if (o.p.length < 2) continue; }
      else if (t === 'poly') { var a = rnd(1, 5) * (Math.random() < 0.4 ? -1 : 1), b = rnd(1, 5) * (Math.random() < 0.4 ? -1 : 1); var cx = rnd(1, liv === 1 ? 1 : 3); var p1 = A.riduci([A.M(cx, { x: 1 }), A.M(a, {})]), q1 = liv === 3 ? A.riduci([A.M(1, { x: 2 }), A.M(rnd(-4, 4) || 1, { x: 1 }), A.M(rnd(1, 5), {})]) : A.riduci([A.M(rnd(1, liv === 1 ? 1 : 3), { x: 1 }), A.M(b, {})]); o = { t: t, p: p1, q: q1 }; }
      else { /* riduci */
        var base = polyCasuale(3, liv, L), mess = [];
        base.forEach(function (m) { if (Math.abs(m.c) > 1 && Math.random() < 0.7) { var c1 = rnd(1, Math.abs(m.c) + 3) * (m.c < 0 ? -1 : 1), c2 = m.c - c1; if (c2 !== 0) { mess.push(A.M(c1, m.e)); mess.push(A.M(c2, m.e)); return; } } mess.push(m); });
        if (mess.length === base.length) { var extra = base[0]; mess.push(A.M(2, extra.e)); mess.push(A.M(-2, extra.e)); }
        mess.sort(function () { return Math.random() - 0.5; }); o = { t: 'riduci', p: mess };
      }
      return o;
    }
    return { t: 'somma', p: [A.M(2, { x: 1 }), A.M(1, {})], q: [A.M(1, { x: 1 }), A.M(3, {})] };
  }
  /* risposte */
  function polyQ(att, aiuti, spiega, tit, testoP, lav) { return { tipo: 'num', testo_libero: true, lav: lav, titolo: tit, testo: testoP, verifica: function (v) { return A.giudicaPoly(v, att); }, aiuti: aiuti, rivela: function () { return A.testoPoly(att); }, spiega: spiega }; }
  function monoQ(att, aiuti, spiega, tit, testoP, lav) { return { tipo: 'num', testo_libero: true, lav: lav, titolo: tit, testo: testoP, verifica: function (v) { return A.giudicaMono(v, att); }, aiuti: aiuti, rivela: function () { return A.testoMono(att); }, spiega: spiega }; }
  function numQ(att, aiuti, spiega, tit, testoP, lav) { return { tipo: 'num', atteso: att, segno: true, titolo: tit, testo: testoP, lav: lav, verifica: function (v) { var x = T.intero(v); if (x === null) return { ok: false, msg: 'Scrivi un numero intero (con il segno − se è negativo).' }; return { ok: x === att }; }, aiuti: aiuti, rivela: function () { return A.num(att); }, spiega: spiega }; }
  function senzaPar(att, aiuti, spiega, tit, testoP, lav) {
    var atteso = att.map(A.testoMono).sort().join('|');
    return { tipo: 'num', testo_libero: true, lav: lav, titolo: tit, testo: testoP, verifica: function (v) {
      var p = A.parsePoly(v); if (!p) return { ok: false, msg: 'Scrivi i termini con i segni + e −, senza parentesi, per esempio 3x^2 − x + 4.' };
      var mio = p.termini.map(A.testoMono).sort().join('|'); if (mio === atteso) return { ok: true };
      if (A.eq(p.termini, att)) return { ok: false, msg: 'Il valore è giusto, ma qui devi solo togliere le parentesi, senza sommare i termini simili.' };
      return { ok: false };
    }, aiuti: aiuti, rivela: function () { return att.map(function (m, i) { return A.testoMono(m, i === 0); }).join(''); }, spiega: spiega };
  }
  /* ── pezzi comuni a guida e soluzioni ── */
  var sp = T.sp, CH = A.chiave;
  function tp1(L) { return L.map(function (m, i) { return A.testoMono(m, i === 0); }).join(''); }
  /* i gruppi di termini simili, dal grado più alto */
  function gruppi(L) {
    var visti = {}, out = [];
    L.forEach(function (m) { var k = CH(m); if (!visti[k]) { visti[k] = { nome: k ? A.parteLetterale(m) : '', L: [], g: A.grado(m), m: m }; out.push(visti[k]); } visti[k].L.push(m); });
    var ord = A.riduci(out.map(function (g) { return A.M(1, g.m.e); })).map(CH);
    out.forEach(function (g) { g.tot = g.L.reduce(function (s, m) { return s + m.c; }, 0); });
    return out.sort(function (a, b) { return ord.indexOf(CH(a.m)) - ord.indexOf(CH(b.m)); });
  }
  var LEGENDA = ' I termini simili hanno lo stesso colore e la stessa linea sotto.';
  function conLegenda(L) { return Object.keys(A.indici(L)).length ? LEGENDA : ''; }
  function nomeS(g, ix) { return A.segna(g.nome || 'numeri', ix[CH(g.m)]); }
  function nomeG(g) { return g.nome ? 'termini con ' + g.nome : 'numeri senza lettera'; }
  function contoG(g) { return A.sommaTesto(g.L.map(function (m) { return m.c; })) + ' = ' + A.num(g.tot); }
  function hiddenUno(L) { return L.some(function (m) { return Math.abs(m.c) === 1 && CH(m); }) ? ' Se davanti a una lettera non c\'è un numero, vale 1. Se c\'è solo il meno, vale −1.' : ''; }
  /* «somma i simili» e «scrivi»: gli ultimi due passi di quasi tutti i calcoli */
  function sommaSimili(L, r) {
    var G = gruppi(L), P = [], ix = A.indici(L);
    if (G.some(function (g) { return g.L.length > 1; })) P.push(sp('Somma i termini simili', 'Metti insieme i termini con le stesse lettere e gli stessi esponenti. Si sommano solo i numeri davanti.' + hiddenUno(L), G.map(function (g) { return nomeS(g, ix) + ': ' + (g.L.length > 1 ? contoG(g) + (g.tot === 0 ? ' (sparisce)' : '') : A.num(g.tot) + ' (è da solo)'); }).join('<br>')));
    else P.push(sp('Cerca i termini simili', 'Non ce ne sono: ogni termine ha lettere o esponenti diversi. Non c\'è altro da sommare.', tp1(L)));
    P.push(sp('Scrivi il risultato', 'Comincia dal termine con il grado più alto. Il numero senza lettera va per ultimo.', A.testoPoly(r)));
    return P;
  }
  function piatto(o) { return o.t === 'diff' ? o.p.concat(A.neg(o.q)) : o.t === 'somma' ? o.p.concat(o.q) : o.p; }
  function contoP(a, b, p) { return A.testoMono(a) + ' · ' + (b.c < 0 ? '(' + A.testoMono(b) + ')' : A.testoMono(b)) + ' = ' + A.testoMono(p); }
  var DISTR = 'Moltiplica i numeri tra loro e somma gli esponenti.';
  function segniPP(pp) { return pp.some(function (x) { return x.a.c < 0 || x.b.c < 0; }) ? ' Meno per più fa meno. Meno per meno fa più.' : ''; }
  function passiSol(o) {
    var r = risultato(o), P = [];
    if (o.t === 'somma') P.push(sp('Togli le parentesi', 'Davanti alla seconda parentesi c\'è il segno +: i segni dentro restano uguali.' + conLegenda(piatto(o)), A.testoSegnato(piatto(o))));
    if (o.t === 'diff') {
      P.push(sp('Cambia i segni', 'Davanti alla seconda parentesi c\'è il segno −: <strong>tutti</strong> i segni dentro cambiano. Il più diventa meno, il meno diventa più.', o.q.map(function (m) { return (m.c < 0 ? '−' : '+') + A.testoMono(A.M(Math.abs(m.c), m.e)) + ' diventa ' + (m.c < 0 ? '+' : '−') + A.testoMono(A.M(Math.abs(m.c), m.e)); }).join('<br>')));
      P.push(sp('Riscrivi senza parentesi', 'Ricopia il primo polinomio e aggiungi i termini con il segno cambiato.' + conLegenda(piatto(o)), A.testoSegnato(piatto(o))));
    }
    if (o.t === 'monopoly' || o.t === 'poly') {
      var pp = A.prodottiParziali(o.t === 'poly' ? o.p : [o.m], o.t === 'poly' ? o.q : o.p), L = pp.map(function (x) { return x.p; });
      if (o.t === 'monopoly') {
        P.push(sp('Moltiplica ogni termine', A.testoMono(o.m) + ' moltiplica <strong>tutti</strong> i termini della parentesi, uno alla volta. ' + DISTR + segniPP(pp), pp.map(function (x) { return contoP(x.a, x.b, x.p); }).join('<br>')));
        P.push(sp('Scrivi i prodotti in fila', 'Metti in fila i risultati, ognuno con il suo segno. Non ci sono termini simili da sommare.', A.testoPoly(r)));
        return P;
      }
      o.p.forEach(function (a, i) { var mie = pp.filter(function (x) { return x.a === a; }); P.push(sp((i ? 'Poi' : 'Prima') + ' moltiplica ' + A.testoMono(a), (i ? 'Fai lo stesso con il secondo termine della prima parentesi.' : 'Prendi il primo termine della prima parentesi. Moltiplicalo per tutti i termini della seconda.') + segniPP(mie), mie.map(function (x) { return contoP(x.a, x.b, x.p); }).join('<br>'))); });
      P.push(sp('Scrivi i prodotti in fila', 'Metti in fila tutti i risultati, ognuno con il suo segno.' + conLegenda(L), A.testoSegnato(L)));
      return P.concat(sommaSimili(L, r));
    }
    if (o.t === 'riduci') P.push(sp('Trova i termini simili', 'Sono simili i termini con le stesse lettere e gli stessi esponenti.' + conLegenda(o.p), A.testoSegnato(o.p)));
    return P.concat(sommaSimili(piatto(o), r));
  }
  function numeriProva(o) {
    /* si controlla con x = 2 (e y = 1): i due membri devono dare lo stesso numero */
    var v = { x: 2, y: 1 }, val = function (p) { return A.valutaP(p, v); }, a = val(o.p), b = o.q ? val(o.q) : 0, tot = val(risultato(o)), due = testoExpr(o).indexOf('y') >= 0, t;
    if (o.t === 'somma') t = A.num(a) + ' + ' + A.par(b); else if (o.t === 'diff') t = A.num(a) + ' − ' + A.par(b);
    else if (o.t === 'poly') t = A.num(a) + ' · ' + A.par(b); else if (o.t === 'monopoly') t = A.num(A.valuta(o.m, v)) + ' · ' + A.par(a); else t = null;
    return 'metti x = 2' + (due ? ' e y = 1' : '') + '. ' + (t ? 'Il calcolo di partenza diventa ' + t + ' = ' + A.num(tot) + '.' : 'Il polinomio di partenza vale ' + A.num(a) + '.') + ' Anche il risultato vale ' + A.num(tot) + ': torna.';
  }
  function sol(o) { return T.spiegata(passiSol(o), A.testoPoly(risultato(o)), numeriProva(o), 'Prova con un numero:'); }
  function defOp(o) {
    var r = risultato(o), passi = [], nome = { somma: 'Somma', diff: 'Sottrai', monopoly: 'Moltiplica', poly: 'Moltiplica', riduci: 'Riduci il polinomio' }[o.t], L = piatto(o);
    function simili(L) {
      var ix = A.indici(L);
      gruppi(L).forEach(function (g) {
        if (g.L.length < 2) return;
        passi.push(numQ(g.tot, ['I termini simili sono: ' + g.L.map(function (m) { return A.segna(A.testoMono(m), ix[CH(m)]); }).join('; ') + '.' + hiddenUno(g.L), PASSI.segni(g.L.map(function (m) { return m.c; }))], contoG(g) + '.' + (g.tot === 0 ? ' Questi termini si annullano: nel risultato non ci sono.' : ''), g.nome ? 'I termini con ' + g.nome : 'I numeri senza lettera', (g.nome ? 'Metti insieme i ' + nomeG(g) + '. Somma i numeri davanti' : 'Metti insieme i ' + nomeG(g)) + ': quanto fa ' + A.sommaTesto(g.L.map(function (m) { return m.c; })) + '?', nomeS(g, ix) + ': ' + contoG(g)));
      });
    }
    if (o.t === 'somma' || o.t === 'diff') {
      var df = o.t === 'diff';
      if (df) o.q.forEach(function (m) {
        var t = A.testoMono(A.M(Math.abs(m.c), m.e)), da = (m.c < 0 ? '−' : '+') + t, a = (m.c < 0 ? '+' : '−') + t;
        passi.push({ tipo: 'scelta', titolo: 'Cambia il segno di ' + da, testo: 'Davanti alla seconda parentesi c\'è il segno −. Dentro c\'è ' + da + '. Senza parentesi che cosa diventa?', opzioni: [['+', '+' + t], ['−', '−' + t]], verifica: function (v) { return v === a.charAt(0) ? { ok: true } : { ok: false, msg: 'Così il segno è rimasto uguale. Il − davanti alla parentesi lo cambia.' }; },
          aiuti: ['Il − davanti alla parentesi cambia ogni segno: il più diventa meno, il meno diventa più.'], rivela: function () { return a; }, spiega: da + ' diventa ' + a + '.', lav: da + ' → ' + a });
      });
      passi.push(senzaPar(L, df ? ['Davanti alla seconda parentesi c\'è il segno −: cambia il segno di ogni termine che c\'è dentro.', 'Il secondo polinomio diventa: ' + tp1(A.neg(o.q)) + '.'] : ['Davanti alla seconda parentesi c\'è il segno +: i segni restano uguali. Basta ricopiare.'], df ? 'Nella seconda parentesi tutti i segni sono cambiati.' : 'I segni sono rimasti uguali.', 'Togli le parentesi', (df ? 'Ricopia il primo polinomio. Poi aggiungi i termini con il segno cambiato: li trovi sulla lavagna. ' : 'Riscrivi tutto senza parentesi. Davanti alla seconda c\'è il segno +: i segni restano uguali. ') + 'Per ora non sommare niente.', A.testoSegnato(L)));
      simili(L);
    } else if (o.t === 'riduci') simili(L);
    else {
      var pp = A.prodottiParziali(o.t === 'poly' ? o.p : [o.m], o.t === 'poly' ? o.q : o.p);
      var ixp = A.indici(pp.map(function (x) { return x.p; }));
      pp.forEach(function (x, i) { var PQ = 'Prodotto ' + (i + 1) + ' di ' + pp.length, cp = contoP(x.a, x.b, x.p); passi.push(PASSI.prodotto(A, [x.a, x.b], x.p, { tit: PQ, testo: (o.t === 'poly' ? 'Ogni termine della prima parentesi moltiplica ogni termine della seconda.' : A.testoMono(o.m) + ' moltiplica ogni termine della parentesi.') + ' Calcola ' + cp.split(' = ')[0] + ', un pezzo alla volta.', spiega: cp + '.', lav: cp.split(' = ')[0] + ' = ' + A.segna(A.testoMono(x.p), ixp[CH(x.p)]) }) || monoQ(x.p, ['Moltiplica i numeri tra loro e somma gli esponenti.'].concat(x.a.c < 0 || x.b.c < 0 ? ['Meno per più fa meno. Meno per meno fa più.'] : []), contoP(x.a, x.b, x.p) + '.', 'Prodotto ' + (i + 1) + ' di ' + pp.length, (o.t === 'poly' ? 'Ogni termine della prima parentesi moltiplica ogni termine della seconda.' : A.testoMono(o.m) + ' moltiplica ogni termine della parentesi.') + ' Quanto fa ' + contoP(x.a, x.b, x.p).split(' = ')[0] + '?', contoP(x.a, x.b, x.p).split(' = ')[0] + ' = ' + A.segna(A.testoMono(x.p), ixp[CH(x.p)]))); });
      if (o.t === 'poly') simili(pp.map(function (x) { return x.p; }));
    }
    passi.push(polyQ(r, ['Guarda la lavagna: ci sono tutti i pezzi. Ogni termine ha il suo segno.', 'Comincia dal termine con l\'esponente più alto. Le potenze si scrivono così: x^2.'], 'Hai messo insieme tutti i pezzi.', 'Il risultato', (o.t === 'monopoly' ? 'Metti in fila i prodotti che hai trovato' : 'Metti in fila i pezzi, compresi i termini che erano già da soli') + '. Qual è il polinomio finale?'));
    return { testata: '<p class="tt-q">' + nome + ': ' + (o.t === 'riduci' ? '<math>' + A.mmlSegnato(o.p) + '</math>' : mathExpr(o)) + '</p>' + (Object.keys(A.indici(o.t === 'monopoly' ? [] : o.t === 'poly' ? A.prodottiParziali(o.p, o.q).map(function (x) { return x.p; }) : L)).length ? '<p class="sm-leg">' + (o.t === 'riduci' ? '' : 'Sulla lavagna i') .replace(/^$/, 'I') + ' termini simili hanno lo stesso colore e la stessa linea sotto.</p>' : ''), passi: passi, fine: '<p class="tt-q">' + testoExpr(o) + ' = ' + A.testoPoly(r) + '</p><p class="mm-p">' + ({ somma: 'Con il + davanti alla parentesi i segni restano uguali. Poi si sommano i termini simili.', diff: 'Con il − davanti alla parentesi cambiano tutti i segni. Poi si sommano i termini simili.', monopoly: 'Il monomio moltiplica ogni termine del polinomio.', poly: 'Ogni termine del primo polinomio moltiplica ogni termine del secondo. Poi si sommano i termini simili.', riduci: 'Si sommano i termini simili. Poi si scrive tutto in ordine, dal grado più alto.' })[o.t] + '</p>' };
  }

  /* ════════ IL CASO ════════ */
  (function () {
    var C = $('pl-caso'), S = { i: 0, ok: 0 };
    var D = [
      { t: 'Il tavolo A paga <strong>3x + 5</strong> euro, il tavolo B paga <strong>2x + 1</strong> (x è il prezzo di un piatto). Quanto pagano <strong>insieme</strong>?', o: [['a', '5x + 6'], ['b', '5x² + 6'], ['c', '6x + 5']], g: 'a', s: 'I piatti con i piatti (3x + 2x = 5x) e i numeri con i numeri (5 + 1 = 6): <strong>5x + 6</strong>. Un polinomio è una somma di monomi; si sommano solo i simili.' },
      { t: 'Al tavolo A fanno uno sconto: tolgono <strong>(x + 2)</strong> euro dal conto di <strong>3x + 5</strong>. Quanto pagano? Il conto è <strong>3x + 5 − (x + 2)</strong>.', o: [['a', '2x + 7'], ['b', '2x + 3'], ['c', '4x + 7']], g: 'b', s: 'Il segno − davanti alla parentesi cambia il segno di <strong>tutto</strong> quello che c\'è dentro: 3x + 5 − x − 2 = <strong>2x + 3</strong>. Chi dimentica di cambiare il 2 trova 2x + 7: sbagliato!' },
      { t: 'La sala è un rettangolo con lati <strong>(x + 3)</strong> e <strong>(x + 2)</strong> metri. Qual è l\'area?', o: [['a', 'x² + 6'], ['b', 'x² + 5x + 6'], ['c', '2x + 5']], g: 'b', s: 'Ogni parte del primo lato si moltiplica per ogni parte del secondo: x·x + x·2 + 3·x + 3·2 = <strong>x² + 5x + 6</strong>. Sotto lo vedi disegnato a rettangoli.' }
    ];
    function disegna(ris) {
      if (S.i >= D.length) { C.innerHTML = '<div class="tt-fine"><p class="tt-et">Caso chiuso</p><p class="tt-q">Un polinomio è una somma di monomi: si somma tra simili e si moltiplica «tutto per tutto».</p><p class="tt-stat">Hai risposto giusto a ' + S.ok + ' su ' + D.length + '. Sotto: la sala disegnata, il segno meno e il gioco dei simili.</p><div class="fz-azioni"><button type="button" class="fz-btn sec" id="pl-rifai">Rifai il caso</button></div></div>'; return; }
      var d = D[S.i], h = '<div class="tt-prog"><span>Domanda ' + (S.i + 1) + ' di ' + D.length + '</span></div><p class="tt-q">' + d.t + '</p>';
      if (!ris) h += '<div class="tt-sc" role="group" aria-label="Scegli la risposta">' + d.o.map(function (o) { return '<button type="button" class="fz-btn sec" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
      else h += '<p class="fz-fb ' + (ris.ok ? 'si' : 'mezzo') + '" role="status">' + (ris.ok ? 'Esatto! ' : 'Quasi: ') + d.s + '</p><div class="fz-azioni"><button type="button" class="fz-btn" id="pl-avanti">' + (S.i + 1 >= D.length ? 'Chiudi il caso' : 'Avanti') + '</button></div>';
      C.innerHTML = h; if (ris) C.querySelector('#pl-avanti').focus();
    }
    C.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.v !== undefined) { var g = b.dataset.v === D[S.i].g; if (g) S.ok++; disegna({ ok: g }); return; }
      if (b.id === 'pl-avanti') { S.i++; disegna(); var x = C.querySelector('button'); if (x) x.focus(); return; }
      if (b.id === 'pl-rifai') { S = { i: 0, ok: 0 }; disegna(); }
    });
    disegna();
  })();

  /* ════════ LA SALA A RETTANGOLI ════════ */
  (function () {
    var SP = $('ar-p'), SQ = $('ar-q'), OUT = $('ar-out'), SV = $('ar-svg');
    function disegna() {
      var p = +SP.value, q = +SQ.value, U = 22, X = 130, W = X + q * U, H = X + p * U, ox = 20, oy = 20;
      var s = '<svg viewBox="0 0 ' + (W + 60) + ' ' + (H + 60) + '" role="img" aria-label="Rettangolo di lati x + ' + q + ' e x + ' + p + ' diviso in quattro parti: x per x, ' + q + ' per x, x per ' + p + ', ' + q + ' per ' + p + '">';
      var cel = [[ox, oy, X, X, '#cfe3c8', 'x²'], [ox + X, oy, q * U, X, '#f6dcb0', (q === 1 ? '' : q) + 'x'], [ox, oy + X, X, p * U, '#f6dcb0', (p === 1 ? '' : p) + 'x'], [ox + X, oy + X, q * U, p * U, '#e7c7c0', String(p * q)]];
      cel.forEach(function (c) { s += '<rect x="' + c[0] + '" y="' + c[1] + '" width="' + c[2] + '" height="' + c[3] + '" fill="' + c[4] + '" stroke="#2C3E2D" stroke-width="2"/><text x="' + (c[0] + c[2] / 2) + '" y="' + (c[1] + c[3] / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#1f2d20">' + c[5] + '</text>'; });
      s += '<text x="' + (ox + X / 2) + '" y="14" text-anchor="middle" font-size="15">x</text><text x="' + (ox + X + q * U / 2) + '" y="14" text-anchor="middle" font-size="15">' + q + '</text><text x="8" y="' + (oy + X / 2) + '" text-anchor="middle" font-size="15">x</text><text x="8" y="' + (oy + X + p * U / 2) + '" text-anchor="middle" font-size="15">' + p + '</text></svg>';
      SV.innerHTML = s;
      var ix = function (n) { return (n === 1 ? '' : n) + 'x'; }, sm = function (n) { return A.segna('+ ' + ix(n), 1); };
      OUT.innerHTML = '<p class="mm-p">(x + ' + q + ')(x + ' + p + ')<br>= x² ' + sm(p) + ' ' + sm(q) + ' + ' + (p * q) + '<br>= x² + ' + (p + q) + 'x + ' + (p * q) + '</p><p class="mm-p">Le due parti arancio, ' + ix(p) + ' e ' + ix(q) + ', sono <strong>simili</strong>: insieme fanno ' + (p + q) + 'x. Non dimenticare mai questo termine di mezzo.</p>';
    }
    [SP, SQ].forEach(function (e) { e.addEventListener('change', disegna); });
    disegna();
  })();

  /* ════════ IL SEGNO MENO DAVANTI ════════ */
  (function () {
    var C = $('sg-area'), S = { p: null, q: null, fatto: false };
    function nuovo() { S.p = polyCasuale(2, 2, ['x'], 2); S.q = polyCasuale(rnd(2, 3), 2, ['x'], 2); S.fatto = false; disegna(); }
    function disegna() {
      var neg = A.neg(S.q);
      var h = '<p class="mm-p">Togli le parentesi: <math>' + A.mmlPoly(S.p) + '<mo>−</mo>' + pm(S.q) + '</math></p>';
      if (!S.fatto) h += '<div class="fz-azioni"><button type="button" class="fz-btn" id="sg-via">Togli la parentesi, cambiando i segni</button><button type="button" class="fz-btn sec" id="sg-via2">Prova a toglierla senza cambiare</button></div>';
      else h += '<p class="sg-ris">' + S.q.map(function (m, i) { return '<span class="sg-t">' + A.testoMono(m, true) + '</span> → <span class="sg-t sg-n">' + A.testoMono(neg[i], true) + '</span>'; }).join(' &nbsp; ') + '</p><p class="mm-p">Dentro la parentesi <strong>ogni segno si capovolge</strong>: + diventa −, − diventa +. Risultato: <math>' + A.mmlPoly(S.p.concat(neg)) + '</math>, che si riduce a <math>' + A.mmlPoly(A.sub(S.p, S.q)) + '</math>.</p><div class="fz-azioni"><button type="button" class="fz-btn" id="sg-altro">Un altro esempio</button></div>';
      h += '<p class="fz-fb" id="sg-fb" role="status" aria-live="polite"></p>';
      C.innerHTML = h;
    }
    C.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.id === 'sg-via') { S.fatto = true; disegna(); C.querySelector('#sg-altro').focus(); }
      if (b.id === 'sg-via2') { var f = $('sg-fb'); f.className = 'fz-fb no'; var sbagliato = A.riduci(S.p.concat(S.q)), giusto = A.sub(S.p, S.q); f.innerHTML = 'Se lasci i segni com\'erano ottieni <strong>' + A.testoPoly(sbagliato) + '</strong>, ma il risultato giusto è <strong>' + A.testoPoly(giusto) + '</strong>' + (A.eq(sbagliato, giusto) ? '' : ': sono diversi!') + ' Il − davanti alla parentesi cambia il segno di tutti i termini.'; }
      if (b.id === 'sg-altro') { nuovo(); C.querySelector('#sg-via').focus(); }
    });
    nuovo();
  })();

  /* ════════ IL LAMPO DEI SIMILI ════════ */
  (function () {
    var C = $('ls-area'), S = { t: [], sel: {}, msg: '', mosse: 0 };
    function nuovo() { var o = genOp('riduci', 2); S.t = o.p.slice(); S.sel = {}; S.msg = ''; S.mosse = 0; disegna(); }
    function ridotto() { return A.riduci(S.t).length === S.t.length; }
    function disegna() {
      var h = '<p class="mm-p">Tocca due o più termini <strong>simili</strong>, poi premi «Somma i termini scelti». Continua finché non ci sono più termini simili.</p><div class="sm-tiles" role="group" aria-label="Termini del polinomio">';
      S.t.forEach(function (m, i) { h += '<button type="button" class="sm-t' + (S.sel[i] ? ' on' : '') + '" data-i="' + i + '" aria-pressed="' + (!!S.sel[i]) + '"><span class="vh">' + A.testoMono(m, true) + '</span><span aria-hidden="true"><math>' + A.mmlMono(m, true) + '</math></span></button>'; });
      h += '</div>';
      if (ridotto()) { var r = A.riduci(S.t); h += '<p class="fz-fb si" role="status">Ridotto in ' + T.quanti(S.mosse, 'mossa', 'mosse') + '! Ordinato: <strong>' + A.testoPoly(r) + '</strong> (grado ' + A.gradoPoly(r) + ').</p><div class="fz-azioni"><button type="button" class="fz-btn" id="ls-altro">Un altro polinomio</button></div>'; }
      else h += '<p class="fz-fb ' + (S.msg ? 'no' : '') + '" role="status">' + S.msg + '</p><div class="fz-azioni"><button type="button" class="fz-btn" id="ls-somma">Somma i termini scelti</button></div>';
      C.innerHTML = h;
    }
    C.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.i !== undefined) { var i = +b.dataset.i; S.sel[i] = !S.sel[i]; S.msg = ''; disegna(); C.querySelector('[data-i="' + i + '"]').focus(); return; }
      if (b.id === 'ls-altro') { nuovo(); C.querySelector('.sm-t').focus(); return; }
      if (b.id === 'ls-somma') {
        var idx = Object.keys(S.sel).filter(function (k) { return S.sel[k]; }).map(Number);
        if (idx.length < 2) { S.msg = 'Scegli almeno due termini simili.'; disegna(); return; }
        var base = S.t[idx[0]];
        if (!idx.every(function (k) { return A.simili(S.t[k], base); })) { S.msg = 'Non sono tutti simili: devono avere la stessa parte letterale.'; disegna(); return; }
        var tot = idx.reduce(function (s, k) { return s + S.t[k].c; }, 0), nuovoT = S.t.filter(function (m, k) { return idx.indexOf(k) < 0; });
        if (tot !== 0) nuovoT.push(A.M(tot, base.e)); S.t = nuovoT; S.sel = {}; S.mosse++; S.msg = ''; disegna(); var x = C.querySelector('button'); if (x) x.focus();
      }
    });
    nuovo();
  })();

  /* ════════ DOMANDE E TUTOR ════════ */
  var Gen = {};
  ['somma', 'diff', 'monopoly', 'poly', 'riduci'].forEach(function (t) {
    Gen[t] = function (liv) {
      var o = genOp(t, liv), r = risultato(o), tt = { somma: 'la somma', diff: 'la differenza', monopoly: 'il prodotto', poly: 'il prodotto', riduci: 'il polinomio ridotto' }[t];
      var q = { tipo: 'testo', html: '<p class="tt-q">' + (t === 'riduci' ? 'Riduci il polinomio: ' : 'Calcola ' + tt + ': ') + mathExpr(o) + '</p>', formato: FORMP, aiuti: ({ somma: ['Togli le parentesi (il + davanti non cambia nulla) e somma i termini simili.'], diff: ['Il − davanti alla parentesi cambia il segno di tutti i termini al suo interno.', 'Poi somma i termini simili.'], monopoly: ['Moltiplica il monomio per ogni termine del polinomio.'], poly: ['Moltiplica ogni termine del primo per ogni termine del secondo, poi somma i simili.'], riduci: ['Somma i coefficienti dei termini con la stessa parte letterale e ordina.'] })[t].concat(['Il risultato ha ' + r.length + ' termin' + (r.length === 1 ? 'e' : 'i') + '.']), verifica: function (v) { return A.giudicaPoly(v, r); }, rivela: function () { return A.testoPoly(r); } };
      q.guida = function () { T.menuGuida(t); TU.avvia(defOp(o), $('metodo')); }; q.o = o; q.soluzione = function () { return sol(o); }; return q;
    };
  });
  function solGrado(p) {
    var g = A.gradoPoly(p), alto = p.filter(function (m) { return A.grado(m) === g; })[0];
    return T.spiegata([sp('Trova il grado di ogni termine', 'Il grado di un termine è la somma degli esponenti delle sue lettere. Una lettera senza esponente ha esponente 1. Un numero da solo ha grado 0.', p.map(function (m) { return A.testoMono(m) + ' → grado ' + A.grado(m); }).join('<br>')),
      sp('Prendi il più alto', 'Il grado del polinomio è il grado più alto tra quelli trovati. I gradi non si sommano.', 'il più alto è ' + g)], g, 'il termine con il grado più alto è ' + A.testoMono(alto) + '.', 'Controllo:');
  }
  Gen.grado = function (liv) {
    var p = polyCasuale(liv === 1 ? 3 : 4, liv, Q2(liv), liv === 1 ? 3 : 5); if (p.length < 2) p = polyCasuale(3, 2, ['x'], 3);
    var g = A.gradoPoly(p), q = Q.num(g, { html: '<p class="tt-q">Qual è il <strong>grado</strong> del polinomio ' + A.mathPoly(p) + '?</p>', aiuti: ['Il grado di un polinomio è il grado del suo termine di grado più alto.', 'Gradi dei termini: ' + p.map(A.grado).join(', ') + '.'], formato: 'Scrivi un numero.' });
    q.soluzione = function () { return solGrado(p); }; return q;
  };
  Gen.errore = function (liv) {
    var kind = pesca(['segno', 'distr', 'mezzo', 'ok']), a = rnd(2, 6), b = rnd(2, 6), c = rnd(2, 5), riga, causa;
    var opz = [['ok', 'Nessun errore, è tutto giusto'], ['segno', 'Non ha cambiato tutti i segni dentro la parentesi'], ['distr', 'Ha moltiplicato solo il primo termine della parentesi'], ['mezzo', 'Ha dimenticato il termine di mezzo']], g;
    if (kind === 'segno') { riga = (a + c) + 'x + ' + b + ' − (' + c + 'x + ' + a + ') = ' + a + 'x + ' + (b + a); causa = 'segno'; g = { t: 'diff', p: [A.M(a + c, { x: 1 }), A.M(b, {})], q: [A.M(c, { x: 1 }), A.M(a, {})] }; }
    else if (kind === 'distr') { riga = c + 'x(x + ' + a + ') = ' + c + 'x² + ' + a; causa = 'distr'; g = { t: 'monopoly', m: A.M(c, { x: 1 }), p: [A.M(1, { x: 1 }), A.M(a, {})] }; }
    else if (kind === 'mezzo') { riga = '(x + ' + a + ')(x + ' + b + ') = x² + ' + (a * b); causa = 'mezzo'; g = { t: 'poly', p: [A.M(1, { x: 1 }), A.M(a, {})], q: [A.M(1, { x: 1 }), A.M(b, {})] }; }
    else { riga = c + 'x(x + ' + a + ') = ' + c + 'x² + ' + (c * a) + 'x'; causa = 'ok'; g = { t: 'monopoly', m: A.M(c, { x: 1 }), p: [A.M(1, { x: 1 }), A.M(a, {})] }; }
    var q = Q.scelta(causa, opz.sort(function () { return Math.random() - 0.5; }), { html: '<p class="tt-q">Un compagno ha scritto: <strong>' + riga + '</strong><br>C\'è un errore?</p>', aiuti: ['Rifai il calcolo da solo e confronta.', { diff: 'Il segno − davanti alla parentesi cambia tutti i segni dentro.', monopoly: 'Il monomio moltiplica ogni termine della parentesi.', poly: 'Ogni termine della prima parentesi moltiplica ogni termine della seconda.' }[g.t]] });
    q.rivela = function () { var t = opz.filter(function (o) { return o[0] === causa; })[0][1]; return t.charAt(0).toLowerCase() + t.slice(1); };
    q.guida = function () { T.menuGuida(g.t); TU.avvia(defOp(g), $('metodo')); };
    q.soluzione = function () { var R = A.testoPoly(risultato(g)); return T.spiegata([sp('Rifai il calcolo da solo', 'Per trovare un errore conviene rifare il conto, un passo alla volta.', '')].concat(passiSol(g), [sp('Confronta', causa === 'ok' ? 'Il tuo risultato e quello del compagno sono uguali.' : 'I due risultati sono diversi: il compagno ha sbagliato.', 'compagno: ' + riga.split(' = ')[1] + '<br>risultato giusto: ' + R)]), q.rivela(), testoExpr(g) + ' = ' + R + '.', 'Scritto bene:'); };
    return q;
  };
  var NOMI_TIPI = ['somma', 'diff', 'monopoly', 'poly', 'riduci', 'grado', 'errore'];
  var TU = TUTOR.crea($('tt-area'), { altro: function () { nuovoTutor(); }, allenati: URL + '#allenati' });
  function nuovoTutor() { var t = $('tu-tipo').value, liv = +$('tu-liv').value; TU.avvia(defOp(genOp(t, liv))); }
  $('tu-nuovo').addEventListener('click', nuovoTutor);
  ['tu-tipo', 'tu-liv'].forEach(function (id) { $(id).addEventListener('change', nuovoTutor); });
  nuovoTutor();

  T.allenati({ area: 'ex-area', conta: 'ex-conta', cambia: ['ex-tipo', 'ex-liv'], spiega: true,
    genera: function () { var t = $('ex-tipo').value; if (t === 'tutto') t = pesca(NOMI_TIPI); var q = Gen[t](+$('ex-liv').value); q.et = 'Esercizio'; return q; },
    guida: function (q) { if (q.guida) q.guida(); } });
  T.scheda({ titolo: 'I polinomi', spiega: true, genera: function (t, l) { if (t === 'tutto') t = pesca(NOMI_TIPI); return Gen[t](l); } });

  var COM = [['riduci', 1], ['somma', 1], ['diff', 2], ['monopoly', 2], ['poly', 2], ['poly', 3]];
  var CTX = ['Il tavolo 1 ordina:', 'Dalla cucina chiedono:', 'Il cassiere deve calcolare:', 'Il magazziniere calcola:', 'Il pasticciere chiede:', 'L\'ordine speciale dello chef:'];
  T.servizio({ area: 'sv-area', chiave: ID, livelli: [0, 1, 2, 3, 4, 5], tempoMax: 120,
    genera: function (l, i) { var q = Gen[COM[i][0]](COM[i][1]); q.intro = CTX[i]; return q; } });

  function mq(intro, q, hint, dopo) { q.intro = intro; q.hint = hint; q.dopo = dopo; return q; }
  function tp(att) { return { tipo: 'testo', formato: FORMP, verifica: function (v) { return A.giudicaPoly(v, att); }, rivela: function () { return A.testoPoly(att); } }; }
  var P = function (s) { return A.parsePoly(s).ridotto; };
  var MI = [
    mq('Calcola <strong>(3x² + 2x) + (x² − 5x + 1)</strong>.', tp(P('4x^2-3x+1')), 'Togli le parentesi e somma i termini simili.', '3x² + x² = 4x²; 2x − 5x = −3x; resta +1.'),
    mq('Calcola <strong>(5x + 3) − (2x − 4)</strong>.', tp(P('3x+7')), 'Il − davanti cambia i segni della seconda parentesi.', '5x + 3 − 2x + 4 = 3x + 7.'),
    mq('Calcola <strong>3x(x + 2)</strong>.', tp(P('3x^2+6x')), 'Moltiplica 3x per x e poi per 2.', '3x · x = 3x²; 3x · 2 = 6x.'),
    mq('Una sala è un rettangolo con i lati <strong>x + 4</strong> e <strong>x + 1</strong>. Calcola la sua area: <strong>(x + 4)(x + 1)</strong>.', tp(P('x^2+5x+4')), 'I prodotti sono quattro: x · x, x · 1, 4 · x, 4 · 1. Poi somma i termini simili.', 'x² + x + 4x + 4 = x² + 5x + 4.'),
    mq('Qual è il <strong>grado</strong> del polinomio <strong>2x³ − x + 7</strong>?', Q.num(3, { formato: 'Scrivi un numero.' }), 'È il grado del termine di grado più alto.', 'Il termine più alto è 2x³: grado 3.')
  ];
  var SM = [{ t: 'somma', p: P('3x^2+2x'), q: P('x^2-5x+1') }, { t: 'diff', p: P('5x+3'), q: P('2x-4') }, { t: 'monopoly', m: A.M(3, { x: 1 }), p: P('x+2') }, { t: 'poly', p: P('x+4'), q: P('x+1') }];
  SM.forEach(function (o, i) { MI[i].soluzione = function () { return sol(o); }; });
  MI[4].soluzione = function () { return solGrado(P('2x^3-x+7')); };
  T.missione({ spiega: true, area: 'mi-area', id: ID, titolo: 'i conti della sala', icona: '🧱', items: MI, rip: [
    { d: '(2x + 1) + (3x + 4) = ?', r: '5x + 5', s: 'Si sommano i simili: 2x + 3x e 1 + 4.' },
    { d: 'x − (x − 3) = ?', r: '3', s: 'Il − cambia i segni: x − x + 3 = 3.' },
    { d: '(x + 1)(x + 2) = ?', r: 'x² + 3x + 2', s: 'x² + 2x + x + 2 = x² + 3x + 2.' }
  ], url: URL });

  if (window.RIPASSO) RIPASSO.invito($('mt-ripasso'), 'mate-' + ID);
  if (window.PERCORSO) PERCORSO.vicine($('mt-tappe-nav'), ID);
  window.POLINOMI = { Gen: Gen, MI: MI, NOMI_TIPI: NOMI_TIPI, defOp: defOp, genOp: genOp, risultato: risultato, testoExpr: testoExpr };
})();
