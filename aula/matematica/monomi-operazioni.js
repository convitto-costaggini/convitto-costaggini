/* ════════════════════════════════════════════════════════════
   AULA · Matematica · Tappa «Operazioni con i monomi»
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var ID = 'monomi-operazioni', URL = 'aula/matematica/monomi-operazioni.html';
  var T = window.TB, A = window.ALG, $ = T.$, rnd = T.rnd, pesca = T.pesca, M = T.M, Q = T.Q;
  var FORM = 'Per esempio 6x^3y oppure −2a^2b (per l\'elevamento a potenza usa ^).';
  T.lim('mt-lim', 'main');
  function par(m) { return '<mo>(</mo>' + A.mmlMono(m) + '<mo>)</mo>'; }
  function exprMath(o) {
    if (o.t === 'somma') return '<math>' + A.mmlPoly(o.p) + '</math>';
    if (o.t === 'prodotto') return '<math>' + par(o.a) + '<mo>·</mo>' + par(o.b) + '</math>';
    if (o.t === 'quoziente') return '<math>' + par(o.a) + '<mo>:</mo>' + par(o.b) + '</math>';
    return '<math><msup><mrow>' + par(o.a) + '</mrow><mn>' + o.n + '</mn></msup></math>';
  }
  function exprTesto(o) {
    if (o.t === 'somma') return A.testoPoly(o.p);
    if (o.t === 'prodotto') return '(' + A.testoMono(o.a) + ') · (' + A.testoMono(o.b) + ')';
    if (o.t === 'quoziente') return '(' + A.testoMono(o.a) + ') : (' + A.testoMono(o.b) + ')';
    return '(' + A.testoMono(o.a) + ')' + A.sup(o.n);
  }
  function risultato(o) {
    if (o.t === 'somma') return A.riduci(o.p)[0];
    if (o.t === 'prodotto') return A.mulM(o.a, o.b);
    if (o.t === 'quoziente') return A.divM(o.a, o.b);
    return A.potM(o.a, o.n);
  }

  /* ════════ IL CASO ════════ */
  (function () {
    var C = $('mp-caso'), S = { i: 0, ok: 0 };
    var D = [
      { t: 'Hai <strong>3 vassoi</strong> di pasticcini (3v) e ne arrivano altri <strong>2 vassoi</strong> (2v). Quanti vassoi hai?', o: [['a', '5v'], ['b', '5v²'], ['c', '6v']], g: 'a', s: '3 vassoi + 2 vassoi = <strong>5 vassoi</strong>: si sommano i numeri e la parola «vassoi» resta com\'è. Nei monomi simili si sommano i coefficienti e <strong>la parte letterale non cambia</strong>.' },
      { t: 'Ora hai <strong>3 vassoi</strong> e <strong>2 teglie</strong> (3v + 2t). Si può scrivere come un unico monomio?', o: [['a', 'Sì: 5vt'], ['b', 'No: sono cose diverse, resta 3v + 2t'], ['c', 'Sì: 5v²']], g: 'b', s: 'Vassoi e teglie sono <strong>cose diverse</strong>: non si fondono in un solo monomio. Si possono sommare solo i monomi <em>simili</em>.' },
      { t: 'Ogni vassoio ha 4 file e ogni fila ha x pasticcini. E i vassoi sono 5. Quanti pasticcini? Il prodotto è <strong>5 · 4x</strong>.', o: [['a', '9x'], ['b', '20x'], ['c', '20x²']], g: 'b', s: 'Nel prodotto si <strong>moltiplicano i coefficienti</strong> (5 · 4 = 20) e le lettere restano: <strong>20x</strong>. Qui non si somma: 5 + 4x è un\'altra cosa.' }
    ];
    function disegna(ris) {
      if (S.i >= D.length) { C.innerHTML = '<div class="tt-fine"><p class="tt-et">Caso chiuso</p><p class="tt-q">Somma: solo tra simili. Prodotto: si moltiplicano i numeri e si sommano gli esponenti.</p><p class="tt-stat">Hai risposto giusto a ' + S.ok + ' su ' + D.length + '. Sotto trovi le regole degli esponenti, spiegate un pezzo alla volta.</p><div class="fz-azioni"><button type="button" class="fz-btn sec" id="mp-rifai">Rifai il caso</button></div></div>'; return; }
      var d = D[S.i], h = '<div class="tt-prog"><span>Domanda ' + (S.i + 1) + ' di ' + D.length + '</span></div><p class="tt-q">' + d.t + '</p>';
      if (!ris) h += '<div class="tt-sc" role="group" aria-label="Scegli la risposta">' + d.o.map(function (o) { return '<button type="button" class="fz-btn sec" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
      else h += '<p class="fz-fb ' + (ris.ok ? 'si' : 'mezzo') + '" role="status">' + (ris.ok ? 'Esatto! ' : 'Quasi: ') + d.s + '</p><div class="fz-azioni"><button type="button" class="fz-btn" id="mp-avanti">' + (S.i + 1 >= D.length ? 'Chiudi il caso' : 'Avanti') + '</button></div>';
      C.innerHTML = h; if (ris) C.querySelector('#mp-avanti').focus();
    }
    C.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.v !== undefined) { var g = b.dataset.v === D[S.i].g; if (g) S.ok++; disegna({ ok: g }); return; }
      if (b.id === 'mp-avanti') { S.i++; disegna(); var x = C.querySelector('button'); if (x) x.focus(); return; }
      if (b.id === 'mp-rifai') { S = { i: 0, ok: 0 }; disegna(); }
    });
    disegna();
  })();

  /* ════════ SI PUÒ SOMMARE? ════════ */
  (function () {
    var C = $('sp-area'), S = { a: null, b: null, ris: null, serie: 0, best: 0 };
    function nuovo() {
      var a = A.casualeMono({ lettere: ['x', 'y'], nl: rnd(1, 2), maxE: 2, maxC: 9 }), b;
      if (Math.random() < 0.55) b = A.M(rnd(1, 9) * (Math.random() < 0.4 ? -1 : 1), a.e);
      else { var e = JSON.parse(JSON.stringify(a.e)), k = pesca(Object.keys(e)); if (Math.random() < 0.5) e[k] += 1; else { delete e[k]; e[pesca(['a', 'z'])] = rnd(1, 2); } b = A.M(rnd(1, 9), e); if (!Object.keys(b.e).length) b = A.M(b.c, { z: 1 }); }
      if (A.testoMono(a) === A.testoMono(b)) b = A.M(b.c + 1 || 2, b.e);
      S.a = a; S.b = b; S.ris = null; disegna();
    }
    function disegna() {
      var h = '<p class="tt-q">Si possono sommare in un unico monomio? ' + A.math([S.a, S.b], true) + '</p><div class="tt-sc"><button type="button" class="fz-btn sec" data-v="s"' + (S.ris ? ' disabled' : '') + '>Sì, sono simili</button><button type="button" class="fz-btn sec" data-v="n"' + (S.ris ? ' disabled' : '') + '>No, non sono simili</button></div>';
      if (S.ris) h += '<p class="fz-fb ' + (S.ris.ok ? 'si' : 'no') + '" role="status">' + S.ris.t + '</p><div class="fz-azioni"><button type="button" class="fz-btn" id="sp-altro">Un\'altra coppia</button></div>';
      h += '<p class="fz-conta">Giuste in fila: ' + S.serie + ' · record in questa visita: ' + S.best + '</p>';
      C.innerHTML = h;
    }
    C.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.id === 'sp-altro') { nuovo(); C.querySelector('[data-v]').focus(); return; }
      if (b.dataset.v && !S.ris) {
        var sim = A.simili(S.a, S.b), ok = (b.dataset.v === 's') === sim; S.serie = ok ? S.serie + 1 : 0; S.best = Math.max(S.best, S.serie);
        var r = A.riduci([S.a, S.b]);
        S.ris = { ok: ok, t: (ok ? 'Esatto! ' : 'Non proprio. ') + (sim ? A.testoSegnato([S.a, S.b]) + '<br>Parte letterale uguale (' + A.parteLetterale(S.a) + '): si sommano i coefficienti, ' + S.a.c + ' + (' + S.b.c + ') = ' + (S.a.c + S.b.c) + (S.a.c + S.b.c === 0 ? ', quindi il risultato è 0.' : ', e il risultato è <strong>' + A.testoMono(r[0]) + '</strong>.') : 'Parti letterali diverse (' + A.parteLetterale(S.a) + ' e ' + A.parteLetterale(S.b) + '): la somma resta <strong>' + A.testoPoly(A.riduci([S.a, S.b])) + '</strong>, non si può ridurre.') };
        disegna(); C.querySelector('#sp-altro').focus();
      }
    });
    nuovo();
  })();

  /* ════════ LE LEGGI DEGLI ESPONENTI ════════ */
  (function () {
    var OUT = $('es-out'), SO = $('es-op'), SA = $('es-a'), SB = $('es-b');
    function fatt(n) { var a = []; for (var i = 0; i < n; i++) a.push('x'); return a.join('·'); }
    function disegna() {
      var op = SO.value, a = +SA.value, b = +SB.value, h = '';
      if (op === 'prodotto') h = '<p class="es-r">x<sup>' + a + '</sup> · x<sup>' + b + '</sup> = (' + fatt(a) + ') · (' + fatt(b) + ') = ' + fatt(a + b) + ' = <strong>x<sup>' + (a + b) + '</sup></strong></p><p class="mm-p">Quanti «x» ci sono in tutto? <strong>' + a + ' + ' + b + ' = ' + (a + b) + '</strong>. Nel prodotto di potenze con la stessa base gli esponenti si <strong>sommano</strong>.</p>';
      if (op === 'quoziente') { if (a < b) { var t = a; a = b; b = t; SA.value = a; SB.value = b; } h = '<p class="es-r">x<sup>' + a + '</sup> : x<sup>' + b + '</sup> = <span class="es-fr"><span>' + fatt(a).replace(new RegExp('(x·?){' + b + '}'), function (m) { return '<s>' + m + '</s>'; }) + '</span><span>' + '<s>' + fatt(b) + '</s></span></span> = <strong>x<sup>' + (a - b) + '</sup></strong>' + (a === b ? ' = 1' : '') + '</p><p class="mm-p">Si «cancellano» ' + b + ' degli ' + a + ' fattori: restano <strong>' + a + ' − ' + b + ' = ' + (a - b) + '</strong>. Nel quoziente gli esponenti si <strong>sottraggono</strong> (e il divisore deve avere esponente non più grande).</p>'; }
      if (op === 'potenza') h = '<p class="es-r">(x<sup>' + a + '</sup>)<sup>' + b + '</sup> = ' + Array(b).fill('(' + fatt(a) + ')').join(' · ') + ' = <strong>x<sup>' + (a * b) + '</sup></strong></p><p class="mm-p">' + b + ' gruppi da ' + a + ' fattori: <strong>' + a + ' × ' + b + ' = ' + (a * b) + '</strong>. Nella potenza di potenza gli esponenti si <strong>moltiplicano</strong>.</p>';
      OUT.innerHTML = h;
    }
    [SO, SA, SB].forEach(function (e) { e.addEventListener('change', disegna); });
    disegna();
  })();

  /* ════════ GENERATORI ════════ */
  function testoQ(att, aiuti, spiega, tit, testoP) { return { tipo: 'num', testo_libero: true, titolo: tit, testo: testoP, verifica: function (v) { return A.giudicaMono(v, att); }, aiuti: aiuti, rivela: function () { return A.testoMono(att); }, spiega: spiega }; }
  function numQ(att, aiuti, spiega, tit, testoP, lav) { return { tipo: 'num', atteso: att, segno: true, titolo: tit, testo: testoP, lav: lav, verifica: function (v) { var x = T.intero(v); if (x === null) return { ok: false, msg: 'Scrivi un numero intero (con il segno − se è negativo).' }; return { ok: x === att }; }, aiuti: aiuti, rivela: function () { return A.num(att); }, spiega: spiega }; }
  /* ── soluzioni commentate ── */
  var sp = T.sp, SEGNI = 'Meno per meno fa più. Meno per più fa meno.', SEGNID = 'Meno diviso meno fa più. Meno diviso più fa meno.';
  function esp(m, k) { return m.e[k] || 0; }
  function unici(o) { return Object.keys(Object.assign({}, o.a.e, (o.b || { e: {} }).e)).sort(); }
  function pt(m) { return '(' + A.testoMono(m) + ')'; }
  function invisibile(L) { return L.some(function (m) { return Math.abs(m.c) === 1 && A.lettere(m).length; }) ? ' Se davanti non c\'è nessun numero, il coefficiente è 1. Se c\'è solo il meno, è −1.' : ''; }
  function espUno(L) { return L.some(function (m) { return A.lettere(m).some(function (k) { return m.e[k] === 1; }); }) ? ' Una lettera senza esponente ha esponente 1.' : ''; }
  function finale(r, extra) { var uno = A.lettere(r).some(function (k) { return r.e[k] === 1; }); return (extra || '') + 'Prima il numero, poi le lettere.' + (uno ? ' L\'esponente 1 non si scrive.' : '') + (Math.abs(r.c) === 1 && A.lettere(r).length ? ' Anche il coefficiente 1 non si scrive.' : ''); }
  function passiSol(o) {
    var r = risultato(o), P = [];
    if (o.t === 'somma') {
      var cs = o.p.map(function (m) { return m.c; });
      P.push(sp('Controlla che siano simili', 'Si possono sommare solo i monomi con la stessa parte letterale. Qui è sempre la stessa: ' + A.parteLetterale(o.p[0]) + '. Per questo hanno lo stesso colore e la stessa linea sotto.', A.testoSegnato(o.p)));
      P.push(sp('Somma i numeri davanti', 'Prendi i coefficienti con il loro segno.' + invisibile(o.p), A.sommaTesto(cs) + ' = ' + A.num(r.c)));
      P.push(sp('Ricopia le lettere', 'Nella somma le lettere e gli esponenti <strong>non cambiano</strong>.' + (Math.abs(r.c) === 1 ? ' Il coefficiente 1 non si scrive.' : ''), A.testoMono(r)));
    } else if (o.t === 'potenza') {
      P.push(sp('Eleva il numero', 'Anche il coefficiente va elevato: scrivilo per ' + o.n + ' volte e moltiplica.' + (o.a.c < 0 ? ' ' + SEGNI : ''), A.potenza(o.a.c, o.n)));
      P.push(sp('Moltiplica gli esponenti', 'Ogni esponente si moltiplica per ' + o.n + '.' + espUno([o.a]), Object.keys(r.e).map(function (k) { return k + ': ' + esp(o.a, k) + ' · ' + o.n + ' = ' + r.e[k]; }).join('<br>')));
      P.push(sp('Scrivi il risultato', finale(r), A.testoMono(r)));
    } else {
      var div = o.t === 'quoziente', ks = unici(o);
      P.push(sp(div ? 'Dividi i numeri' : 'Moltiplica i numeri', 'Comincia dai coefficienti.' + invisibile([o.a, o.b]) + (o.a.c < 0 || o.b.c < 0 ? ' ' + (div ? SEGNID : SEGNI) : ''), A.num(o.a.c) + (div ? ' : ' : ' · ') + A.par(o.b.c) + ' = ' + A.num(r.c)));
      var manca = ks.some(function (k) { return !esp(o.a, k) || !esp(o.b, k); });
      P.push(sp(div ? 'Sottrai gli esponenti' : 'Somma gli esponenti', 'Una lettera alla volta.' + espUno([o.a, o.b]) + (manca ? ' Se una lettera manca, conta 0.' : ''), ks.map(function (k) { return k + ': ' + esp(o.a, k) + (div ? ' − ' : ' + ') + esp(o.b, k) + ' = ' + (r.e[k] || 0) + (div && !r.e[k] ? ' (la lettera sparisce)' : ''); }).join('<br>')));
      P.push(sp('Scrivi il risultato', finale(r), A.testoMono(r)));
    }
    return P;
  }
  function provaDi(o) {
    var r = risultato(o), v = {}, L = ['x', 'y', 'a', 'b', 'z'], usate = {};
    (o.p || [o.a, o.b]).forEach(function (m) { if (m) A.lettere(m).forEach(function (k) { usate[k] = 1; }); });
    L = Object.keys(usate).sort(); L.forEach(function (k) { v[k] = 1; });
    if (o.t === 'quoziente') return ['Prova:', 'moltiplica il risultato per il divisore: ' + pt(r) + ' · ' + pt(o.b) + ' = ' + A.testoMono(o.a) + '. Torna.'];
    if (o.t === 'somma') return ['Ricorda:', 'nella somma gli esponenti restano uguali. Si sommano solo i numeri davanti.'];
    if (o.t === 'prodotto') return ['Prova:', 'torna indietro con la divisione: ' + pt(r) + ' : ' + pt(o.b) + ' = ' + A.testoMono(o.a) + '. Torna.'];
    var pezzi = []; for (var i = 0; i < o.n; i++) pezzi.push(pt(o.a));
    return ['Prova:', 'la potenza è una moltiplicazione ripetuta: ' + pezzi.join(' · ') + ' = ' + A.testoMono(r) + '.'];
  }
  function sol(o) { var p = provaDi(o); return T.spiegata(passiSol(o), A.testoMono(risultato(o)), p[1], p[0]); }
  function defOp(o) {
    var r = risultato(o), passi = [], tit = { somma: 'Somma', prodotto: 'Moltiplica', quoziente: 'Dividi', potenza: 'Calcola la potenza' }[o.t];
    if (o.t === 'somma') {
      var cs = o.p.map(function (m) { return m.c; });
      passi.push(numQ(r.c, ['I monomi sono simili: hanno tutti la parte letterale ' + A.parteLetterale(o.p[0]) + '.', 'I numeri davanti sono: ' + cs.map(A.num).join('; ') + '.' + invisibile(o.p)], A.sommaTesto(cs) + ' = <strong>' + A.num(r.c) + '</strong>.', 'I numeri davanti', 'Sono monomi simili, quindi si sommano i coefficienti. Quanto fa ' + A.sommaTesto(cs) + '?', 'coefficiente: ' + A.sommaTesto(cs) + ' = ' + A.num(r.c)));
    } else if (o.t === 'potenza') {
      passi.push(numQ(r.c, ['Scrivi ' + A.num(o.a.c) + ' per ' + o.n + ' volte e moltiplica.', A.potenza(o.a.c, o.n).split(' = ')[1] + '.' + (o.a.c < 0 ? ' ' + SEGNI : '')], A.potenza(o.a.c, o.n) + '.', 'Il coefficiente', 'Comincia dal numero davanti: anche lui va elevato. Quanto fa ' + A.par(o.a.c) + A.sup(o.n) + '?', 'coefficiente: ' + A.potenza(o.a.c, o.n)));
      Object.keys(r.e).forEach(function (k) { passi.push(numQ(r.e[k], ['Si moltiplicano i due esponenti: ' + esp(o.a, k) + ' · ' + o.n + '.'], esp(o.a, k) + ' · ' + o.n + ' = <strong>' + r.e[k] + '</strong>.', 'L\'esponente di ' + k, 'Ora la lettera ' + k + ', che ha esponente ' + esp(o.a, k) + '. Nella potenza gli esponenti si moltiplicano. Quale esponente ottieni?', 'esponente di ' + k + ': ' + esp(o.a, k) + ' · ' + o.n + ' = ' + r.e[k])); });
    } else {
      var div = o.t === 'quoziente', s1 = div ? ' : ' : ' · ', s2 = div ? ' − ' : ' + ';
      passi.push(numQ(r.c, ['I coefficienti sono ' + A.num(o.a.c) + ' e ' + A.num(o.b.c) + '.' + invisibile([o.a, o.b])].concat(o.a.c < 0 || o.b.c < 0 ? [div ? SEGNID : SEGNI] : []), A.num(o.a.c) + s1 + A.par(o.b.c) + ' = <strong>' + A.num(r.c) + '</strong>.', 'Il coefficiente', 'Comincia dai numeri davanti. Quanto fa ' + A.num(o.a.c) + s1 + A.par(o.b.c) + '?', 'coefficiente: ' + A.num(o.a.c) + s1 + A.par(o.b.c) + ' = ' + A.num(r.c)));
      unici(o).forEach(function (k) {
        var x = esp(o.a, k), y = esp(o.b, k), n = r.e[k] || 0;
        passi.push(numQ(n, [(div ? 'Nella divisione gli esponenti si sottraggono: ' : 'Nella moltiplicazione gli esponenti si sommano: ') + x + s2 + y + '.' + (!x || !y ? ' Se la lettera manca, conta 0.' : '')], x + s2 + y + ' = <strong>' + n + '</strong>.' + (n === 0 ? ' Con esponente 0 la lettera sparisce.' : ''), 'L\'esponente di ' + k, 'Ora la lettera ' + k + '. Nel primo monomio ha esponente ' + x + ', nel secondo ' + y + '. Gli esponenti si ' + (div ? 'sottraggono' : 'sommano') + ': quanto fa ' + x + s2 + y + '?', 'esponente di ' + k + ': ' + x + s2 + y + ' = ' + n));
      });
    }
    passi.push(testoQ(r, ['Prima il numero, poi le lettere con i loro esponenti. Le potenze si scrivono così: x^2.', 'Se un esponente è 1 non si scrive. Se è 0 la lettera sparisce.'], (o.t === 'somma' ? 'Le lettere restano uguali: ' : 'Hai messo insieme il numero e le lettere: ') + '<strong>' + A.testoMono(r) + '</strong>.', 'Il risultato', o.t === 'somma' ? 'Nella somma le lettere non cambiano. Scrivi il monomio completo.' : 'Guarda la lavagna e metti insieme i pezzi. Scrivi il monomio completo.'));
    return { testata: '<p class="tt-q">' + tit + ': ' + (o.t === 'somma' ? '<math>' + A.mmlSegnato(o.p) + '</math>' : exprMath(o)) + '</p>' + (o.t === 'somma' ? '<p class="sm-leg">I monomi simili hanno lo stesso colore e la stessa linea sotto.</p>' : ''), passi: passi, fine: '<p class="tt-q">' + exprTesto(o) + ' = ' + A.testoMono(r) + '</p><p class="mm-p">' + ({ somma: 'Nella somma si sommano i numeri davanti. Le lettere restano uguali.', prodotto: 'Nella moltiplicazione si moltiplicano i numeri e si sommano gli esponenti.', quoziente: 'Nella divisione si dividono i numeri e si sottraggono gli esponenti.', potenza: 'Nella potenza si eleva il numero e si moltiplicano gli esponenti.' })[o.t] + '</p>' };
  }
  var LETT = { 1: ['x'], 2: ['x', 'y'], 3: ['a', 'b', 'x'] };
  function genOp(t, liv) {
    for (var k = 0; k < 200; k++) {
      var L = LETT[liv] || LETT[2], mx = liv === 3 ? 4 : 3, o;
      if (t === 'somma') { var base = A.casualeMono({ lettere: L, nl: liv === 1 ? 1 : 2, maxE: mx, maxC: 9 }), n = liv === 3 ? 3 : 2, p = [base]; for (var i = 1; i < n; i++) p.push(A.M(rnd(1, 9) * (Math.random() < 0.4 ? -1 : 1), base.e)); if (A.riduci(p).length !== 1) continue; o = { t: 'somma', p: p }; }
      else if (t === 'prodotto') { o = { t: 'prodotto', a: A.casualeMono({ lettere: L, nl: liv === 1 ? 1 : 2, maxE: mx - 1, maxC: liv === 3 ? 9 : 6 }), b: A.casualeMono({ lettere: L, nl: liv === 1 ? 1 : 2, maxE: mx - 1, maxC: liv === 3 ? 9 : 6 }) }; if (liv === 1) { var kk = Object.keys(o.a.e)[0]; o.b = A.M(o.b.c, (function () { var e = {}; e[kk] = rnd(1, 3); return e; })()); } }
      else if (t === 'quoziente') { var d = A.casualeMono({ lettere: L, nl: liv === 1 ? 1 : 2, maxE: 2, maxC: 5, pNeg: 0.3 }), q = A.casualeMono({ lettere: L, nl: liv === 1 ? 1 : 2, maxE: 3, maxC: 6, pNeg: 0.3 }); if (liv === 1) { var kd = Object.keys(d.e)[0]; q = A.M(q.c, (function () { var e = {}; e[kd] = rnd(1, 3); return e; })()); } var prodM = A.mulM(q, d); o = { t: 'quoziente', a: prodM, b: d }; if (!A.divM(prodM, d)) continue; }
      else { o = { t: 'potenza', a: A.casualeMono({ lettere: L, nl: liv === 1 ? 1 : 2, maxE: 2, maxC: liv === 3 ? 4 : 3, pNeg: liv === 1 ? 0.1 : 0.4 }), n: liv === 3 ? pesca([2, 3, 4]) : pesca([2, 3]) }; }
      var r = risultato(o); if (!r) continue; if (Object.keys(r.e).length === 0 && t !== 'somma' && Math.random() < 0.5) continue;
      return o;
    }
    return { t: 'prodotto', a: A.M(2, { x: 1 }), b: A.M(3, { x: 2 }) };
  }
  var Gen = {};
  ['somma', 'prodotto', 'quoziente', 'potenza'].forEach(function (t) {
    Gen[t] = function (liv) {
      var o = genOp(t, liv), r = risultato(o), nome = { somma: 'la somma', prodotto: 'il prodotto', quoziente: 'la divisione', potenza: 'la potenza' }[t];
      var q = { tipo: 'testo', html: '<p class="tt-q">Calcola ' + nome + ': ' + exprMath(o) + '</p>', formato: FORM, aiuti: ({ somma: ['Somma i coefficienti: la parte letterale resta uguale.'], prodotto: ['Moltiplica i coefficienti e somma gli esponenti delle lettere uguali.'], quoziente: ['Dividi i coefficienti e sottrai gli esponenti delle lettere uguali.'], potenza: ['Eleva il coefficiente alla potenza e moltiplica gli esponenti.', 'Il coefficiente va elevato anche lui!'] })[t].concat(['Il coefficiente del risultato è ' + A.num(r.c) + '. Ora pensa alle lettere.']), verifica: function (v) { return A.giudicaMono(v, r); }, rivela: function () { return A.testoMono(r); } };
      q.guida = function () { T.menuGuida(t); TU.avvia(defOp(o), $('metodo')); }; q.o = o; q.soluzione = function () { return sol(o); }; return q;
    };
  });
  function solManca(p, f, g) {
    return T.spiegata([sp('Capisci che cosa manca', 'In una moltiplicazione manca un fattore. Per trovarlo si divide il risultato per il fattore che conosci.', '? = ' + pt(p) + ' : ' + pt(f))].concat(passiSol({ t: 'quoziente', a: p, b: f })), A.testoMono(g), pt(g) + ' · ' + pt(f) + ' = ' + A.testoMono(p) + '. Torna.');
  }
  Gen.completa = function (liv) {
    var L = LETT[liv] || LETT[2], f = A.casualeMono({ lettere: L, nl: liv === 1 ? 1 : 2, maxE: 2, maxC: 5 }), g = A.casualeMono({ lettere: L, nl: liv === 1 ? 1 : 2, maxE: 3, maxC: 6 }), p = A.mulM(f, g);
    var q = { tipo: 'testo', html: '<p class="tt-q">Quale monomio va al posto del punto interrogativo?<br>' + '<math><mi>?</mi><mo>·</mo>' + par(f) + '<mo>=</mo>' + A.mmlMono(p) + '</math></p>', formato: FORM, aiuti: ['Il monomio che manca si trova dividendo il prodotto per il fattore che conosci.', 'Dividi: ' + A.testoMono(p) + ' : (' + A.testoMono(f) + ').'], verifica: function (v) { return A.giudicaMono(v, g); }, rivela: function () { return A.testoMono(g); } };
    q.guida = function () { T.menuGuida('quoziente'); TU.avvia(defOp({ t: 'quoziente', a: p, b: f }), $('metodo')); };
    q.soluzione = function () { return solManca(p, f, g); }; return q;
  };
  function mo(x, n) { var e = {}; e[x] = n; return e; }
  Gen.errore = function (liv) {
    for (var k = 0; k < 200; k++) {
      var kind = pesca(['pe', 'pc', 'sp', 'dv', 'pt', 'ok']), x = pesca(['x', 'y', 'a']), a = rnd(2, 4), b = rnd(2, 4), c = rnd(2, 6), d = rnd(2, 6), riga, causa;
      var X = function (e) { return x + (e > 1 ? A.sup(e) : ''); };
      if (kind === 'pe') { if (a * b === a + b) continue; riga = X(a) + ' · ' + X(b) + ' = ' + X(a * b); causa = 'moltiplicare'; }
      else if (kind === 'pc') { if (c + d === c * d) continue; riga = c + X(a) + ' · ' + d + X(b) + ' = ' + (c + d) + X(a + b); causa = 'coeffprod'; }
      else if (kind === 'sp') { riga = c + x + ' + ' + d + x + ' = ' + (c + d) + x + '²'; causa = 'sommaexp'; }
      else if (kind === 'dv') { var kq = rnd(2, 3), bb = rnd(1, 2); if (kq * bb - bb === kq) continue; riga = X(kq * bb) + ' : ' + X(bb) + ' = ' + X(kq); causa = 'dividi'; }
      else if (kind === 'pt') { var n = rnd(2, 3); riga = '(' + c + X(a) + ')' + A.sup(n) + ' = ' + c + X(a * n); causa = 'coeffpot'; }
      else { var rr = A.mulM(A.M(c, mo(x, a)), A.M(d, mo(x, b))); riga = c + X(a) + ' · ' + d + X(b) + ' = ' + A.testoMono(rr); causa = 'ok'; }
      var opz = [['ok', 'Nessun errore, è tutto giusto'], ['moltiplicare', 'Ha moltiplicato gli esponenti: doveva sommarli'], ['coeffprod', 'Ha sommato i numeri davanti: doveva moltiplicarli'], ['sommaexp', 'Ha cambiato l\'esponente: nella somma resta uguale'], ['dividi', 'Ha diviso gli esponenti: doveva sottrarli'], ['coeffpot', 'Non ha elevato il numero davanti']];
      var giusto = kind === 'pe' ? { t: 'prodotto', a: A.M(1, mo(x, a)), b: A.M(1, mo(x, b)) } : kind === 'sp' ? { t: 'somma', p: [A.M(c, mo(x, 1)), A.M(d, mo(x, 1))] } : kind === 'dv' ? { t: 'quoziente', a: A.M(1, mo(x, kq * bb)), b: A.M(1, mo(x, bb)) } : kind === 'pt' ? { t: 'potenza', a: A.M(c, mo(x, a)), n: n } : { t: 'prodotto', a: A.M(c, mo(x, a)), b: A.M(d, mo(x, b)) };
      var sel = [opz[0], opz.filter(function (o) { return o[0] === causa; })[0]].filter(Boolean);
      opz.filter(function (o) { return o[0] !== 'ok' && o[0] !== causa; }).sort(function () { return Math.random() - 0.5; }).slice(0, 2).forEach(function (o) { sel.push(o); });
      var uniq = []; sel.forEach(function (o) { if (!uniq.some(function (u) { return u[0] === o[0]; })) uniq.push(o); });
      uniq.sort(function () { return Math.random() - 0.5; });
      var q = Q.scelta(causa === 'ok' ? 'ok' : causa, uniq, { html: '<p class="tt-q">Un compagno ha scritto: <strong>' + riga + '</strong><br>C\'è un errore?</p>', aiuti: ['Rifai il calcolo da solo e confronta.', { somma: 'Nella somma si sommano i numeri. Le lettere restano uguali.', prodotto: 'Nella moltiplicazione si moltiplicano i numeri e si sommano gli esponenti.', quoziente: 'Nella divisione gli esponenti si sottraggono.', potenza: 'Nella potenza si eleva anche il numero davanti. Gli esponenti si moltiplicano.' }[giusto.t]] });
      q.rivela = function () { var t = uniq.filter(function (o) { return o[0] === (causa === 'ok' ? 'ok' : causa); })[0]; return t[1].charAt(0).toLowerCase() + t[1].slice(1); };
      q.guida = (function (g) { return function () { T.menuGuida(g.t); TU.avvia(defOp(g), $('metodo')); }; })(giusto);
      q.soluzione = (function (g, causa, riga, q) { return function () { var R = A.testoMono(risultato(g)); return T.spiegata([sp('Rifai il calcolo da solo', 'Per trovare un errore conviene rifare il conto, un passo alla volta.', '')].concat(passiSol(g), [sp('Confronta', causa === 'ok' ? 'Il tuo risultato e quello del compagno sono uguali.' : 'I due risultati sono diversi: il compagno ha sbagliato.', 'compagno: ' + riga.split(' = ')[1] + '<br>risultato giusto: ' + R)]), q.rivela(), riga.split(' = ')[0] + ' = ' + R + '.', 'Scritto bene:'); }; })(giusto, causa, riga, q);
      return q;
    }
    return Gen.prodotto(liv);
  };
  var NOMI_TIPI = ['somma', 'prodotto', 'quoziente', 'potenza', 'completa', 'errore'];

  var TU = TUTOR.crea($('tt-area'), { altro: function () { nuovoTutor(); }, allenati: URL + '#allenati' });
  function nuovoTutor() { var t = $('tu-tipo').value, liv = +$('tu-liv').value; TU.avvia(defOp(genOp(t, liv))); }
  $('tu-nuovo').addEventListener('click', nuovoTutor);
  ['tu-tipo', 'tu-liv'].forEach(function (id) { $(id).addEventListener('change', nuovoTutor); });
  nuovoTutor();

  T.allenati({ area: 'ex-area', conta: 'ex-conta', cambia: ['ex-tipo', 'ex-liv'], spiega: true,
    genera: function () { var t = $('ex-tipo').value; if (t === 'tutto') t = pesca(NOMI_TIPI); var q = Gen[t](+$('ex-liv').value); q.et = 'Esercizio'; return q; },
    guida: function (q) { if (q.guida) q.guida(); } });
  T.scheda({ titolo: 'Operazioni con i monomi', spiega: true, genera: function (t, l) { if (t === 'tutto') t = pesca(NOMI_TIPI); return Gen[t](l); } });

  var COM = [['somma', 1], ['prodotto', 1], ['quoziente', 2], ['potenza', 2], ['completa', 3], ['potenza', 3]];
  var CTX = ['Il tavolo 1 ordina:', 'Dalla cucina chiedono:', 'Il cassiere deve semplificare:', 'Il magazziniere calcola:', 'Il pasticciere chiede:', 'L\'ordine speciale dello chef:'];
  T.servizio({ area: 'sv-area', chiave: ID, livelli: [0, 1, 2, 3, 4, 5], tempoMax: 90,
    genera: function (l, i) { var q = Gen[COM[i][0]](COM[i][1]); q.intro = CTX[i]; return q; } });

  function mq(intro, q, hint, dopo) { q.intro = intro; q.hint = hint; q.dopo = dopo; return q; }
  function tm(att) { return { tipo: 'testo', formato: FORM, verifica: function (v) { return A.giudicaMono(v, att); }, rivela: function () { return A.testoMono(att); } }; }
  var MI = [
    mq('Un rettangolo ha i lati <strong>3x</strong> e <strong>2y</strong>. L\'area si trova moltiplicando i due lati. Scrivila come monomio.', tm(A.M(6, { x: 1, y: 1 })), 'Moltiplica i numeri: 3 · 2. Poi scrivi le due lettere.', 'L\'area è 6xy.'),
    mq('Un cubo ha lo spigolo <strong>2a</strong>. Il volume è <strong>(2a)³</strong>. Scrivilo come monomio.', tm(A.M(8, { a: 3 })), 'Eleva il coefficiente: 2³ = 8; moltiplica l\'esponente: 1 · 3.', '(2a)³ = 8a³.'),
    mq('Dividi <strong>12x³y : (4xy)</strong>.', tm(A.M(3, { x: 2 })), 'Dividi i numeri: 12 : 4. Poi sottrai gli esponenti, una lettera alla volta.', '12x³y : 4xy = 3x².'),
    mq('Calcola <strong>3a + 5a − 2a</strong>.', tm(A.M(6, { a: 1 })), 'Sono monomi simili: calcola 3 + 5 − 2 e ricopia la lettera.', '3a + 5a − 2a = 6a.'),
    mq('Quale monomio manca? <strong>? · 2a = 6a²b</strong>', tm(A.M(3, { a: 1, b: 1 })), 'Dividi 6a²b per 2a.', '6a²b : 2a = 3ab.')
  ];
  var SM = [{ t: 'prodotto', a: A.M(3, { x: 1 }), b: A.M(2, { y: 1 }) }, { t: 'potenza', a: A.M(2, { a: 1 }), n: 3 }, { t: 'quoziente', a: A.M(12, { x: 3, y: 1 }), b: A.M(4, { x: 1, y: 1 }) }, { t: 'somma', p: [A.M(3, { a: 1 }), A.M(5, { a: 1 }), A.M(-2, { a: 1 })] }];
  SM.forEach(function (o, i) { MI[i].soluzione = function () { return sol(o); }; });
  MI[4].soluzione = function () { return solManca(A.M(6, { a: 2, b: 1 }), A.M(2, { a: 1 }), A.M(3, { a: 1, b: 1 })); };
  T.missione({ spiega: true, area: 'mi-area', id: ID, titolo: 'la cucina in formula', icona: '✖️', items: MI, rip: [
    { d: 'x² · x³ = ?', r: 'x⁵', s: 'Nel prodotto gli esponenti si sommano.' },
    { d: '3x + 2x = ?', r: '5x', s: 'Nella somma si sommano i coefficienti, la parte letterale resta.' },
    { d: '(2x²)³ = ?', r: '8x⁶', s: 'Si eleva anche il coefficiente: 2³ = 8; esponenti 2 · 3 = 6.' }
  ], url: URL });

  if (window.RIPASSO) RIPASSO.invito($('mt-ripasso'), 'mate-' + ID);
  if (window.PERCORSO) PERCORSO.vicine($('mt-tappe-nav'), ID);
  window.MONOMI_OP = { Gen: Gen, MI: MI, NOMI_TIPI: NOMI_TIPI, defOp: defOp, risultato: risultato, genOp: genOp, exprTesto: exprTesto };
})();
