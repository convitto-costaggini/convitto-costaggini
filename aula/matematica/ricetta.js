/* ════════════════════════════════════════════════════════════
   AULA · Matematica in cucina · Tappa «La ricetta da 4 a 35 persone»
   Dosi per persona, proporzioni, grammi e chili, pezzi interi, resa e scarto.
   Tutti i pesi sono in grammi interi; i numeri delle ricette sono inventati per esercitarsi.
   Nessun invio: in localStorage solo «tappa fatta» e ripasso, come nelle altre tappe.
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var ID = 'ricetta', URL = 'aula/matematica/ricetta.html';
  var T = window.TB, $ = T.$, rnd = T.rnd, pesca = T.pesca, Q = T.Q;

  /* ── scrittura dei numeri ── */
  function it(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }          // 11200 → 11.200
  function kg(g) { var s = (g / 1000).toFixed(3).replace(/0+$/, '').replace(/\.$/, ''); return s.replace('.', ','); }
  function gli(n) { return /^(8|11|80|11\.|8\.|8\d\d?\b)/.test(it(n)) ? 'Gli ' : 'I '; }   // gli 800 g, gli 8.000 g, i 720 g
  function art(n) { return (n === 8 || n === 11 || (n >= 80 && n < 90) ? 'l\'' : 'il ') + n; }   // il 20, l'80
  function peso(g) { return it(g) + ' g'; }
  function pesoKg(g) { return g >= 1000 ? peso(g) + ' = ' + kg(g) + ' kg' : peso(g); }

  /* ════════ ORA PROVA TU (dopo le regole) ════════ */
  (function () {
    function piatti(n, et) { return '<div class="gu-piatti' + (n > 10 ? ' tanti' : '') + '" role="img" aria-label="' + n + (n === 1 ? ' porzione' : ' porzioni') + ' da 80 grammi">' + ('<span>' + et + '</span>').repeat(n) + '</div>'; }
    var sp = SOLUZIONE.sp;
    GUIDATA($('ri-lampo'), [
      { d: 'Una ricetta per 4 persone usa 320 g di pasta. Stasera siete in 35. Quanta pasta serve?', f: 'Quanta pasta serve per 35 persone?', o: ['351 g', '2.800 g', '11.200 g'], g: 1,
        si: '2.800 g sono 2,8 kg.',
        no: { 0: 'Hai aggiunto 31 grammi, uno per ogni persona in più. Ma ogni persona in più mangia una porzione intera.', 2: '320 g bastano già per 4 persone. Con 320 × 35 dai a ogni persona la pasta di quattro.' },
        passi: [
          { t: 'La pasta della ricetta', x: 'La ricetta usa 320 g di pasta per 4 persone. Dividi la pasta in 4 piatti uguali.', b: 'Dividi in 4 piatti', fig: function () { return piatti(4, '80 g'); }, dopo: '320 : 4 = 80. Ogni persona mangia 80 g di pasta.' },
          { t: 'I piatti di stasera', x: 'Stasera siete in 35. Prepara 35 piatti, tutti da 80 g.', b: 'Prepara 35 piatti', fig: function () { return piatti(35, '80'); }, dopo: 'Sono 35 piatti da 80 g. Per sapere quanta pasta serve, calcola 80 × 35.' }
        ],
        sol: function () { return SOLUZIONE.spiegata([
          sp('Trova la dose per 1 persona', 'La ricetta è per 4 persone: dividi la pasta per 4.', '320 : 4 = 80 g'),
          sp('Moltiplica per le persone', 'Ogni persona mangia 80 g. Le persone sono 35.', '80 × 35 = 2.800 g'),
          sp('Scrivi in chili', '1.000 g sono 1 kg: dividi per 1.000.', '2.800 : 1.000 = 2,8 kg')
        ], 'servono 2.800 g di pasta, cioè 2,8 kg', 'torna indietro. 2.800 : 35 = 80 g a persona, come nella ricetta.'); } }
    ]);
  })();

  /* ════════ SCOPRI 1 · la ricetta che cresce ════════ */
  var RICETTA = [['Pasta', 320], ['Pomodori pelati', 400], ['Cipolla', 80], ['Olio', 40]];
  var GR = (function () {
    var n = 4, A = $('ri-cresce');
    function disegna() {
      $('ri-n').textContent = n + (n === 1 ? ' persona' : ' persone');
      $('ri-tab').innerHTML = '<table class="ri-tab"><caption class="vh">Dosi della pasta al pomodoro</caption><thead><tr><th scope="col">Ingrediente</th><th scope="col">Per 4</th><th scope="col">Per 1</th><th scope="col">Per ' + n + '</th></tr></thead><tbody>' + RICETTA.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td>' + peso(r[1]) + '</td><td>' + peso(r[1] / 4) + '</td><td><strong>' + peso(r[1] / 4 * n) + '</strong></td></tr>'; }).join('') + '</tbody></table>';
      $('ri-frase').innerHTML = 'Pasta: 320 : 4 = 80 g a testa. Poi 80 × ' + n + ' = <strong>' + pesoKg(80 * n) + '</strong>.';
      Array.prototype.forEach.call(A.querySelectorAll('[data-n]'), function (b) { b.setAttribute('aria-pressed', String(+b.dataset.n === n)); });
      A.querySelector('[data-d="-1"]').disabled = n <= 1; A.querySelector('[data-d="1"]').disabled = n >= 60;
    }
    A.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.n) n = +b.dataset.n; else if (b.dataset.d) n = Math.max(1, Math.min(60, n + (+b.dataset.d))); else return;
      disegna();
    });
    disegna();
    return { n: function () { return n; } };
  })();

  /* ════════ SCOPRI 2 · dal sacco alla pentola ════════ */
  (function () {
    var s = $('ri-scarto');
    function disegna() {
      var p = +s.value, netto = 1000 - 10 * p;
      $('ri-scarto-v').textContent = p + '%';
      s.setAttribute('aria-valuetext', 'scarto ' + p + ' per cento');
      $('ri-barra').innerHTML = '<span class="ri-netto" style="width:' + (100 - p) + '%"></span><span class="ri-butto" style="width:' + p + '%"></span>';
      $('ri-barra').setAttribute('aria-label', 'Su 1.000 grammi, ' + netto + ' sono puliti e ' + (1000 - netto) + ' sono scarto');
      $('ri-pesi').innerHTML = '<strong>Lordo:</strong> 1.000 g &nbsp;·&nbsp; <strong>Scarto:</strong> ' + peso(10 * p) + ' &nbsp;·&nbsp; <strong>Netto:</strong> ' + peso(netto) + ' &nbsp;·&nbsp; <strong>Resa:</strong> ' + (100 - p) + '%';
    }
    s.addEventListener('input', disegna); disegna();
  })();

  /* ════════ PROBLEMI ════════ */
  /* [ingrediente con articolo, grammi a persona possibili] */
  var DOSI = [['di pasta', [70, 80, 90]], ['di riso', [60, 70, 80]], ['di patate', [150, 180, 200]], ['di pomodori', [100, 120, 150]], ['di farina', [30, 40, 50]], ['di zucchine', [120, 150]]];
  var VERDURE = ['di patate', 'di carote', 'di zucchine', 'di carciofi', 'di cipolle', 'di finocchi'];
  var PEZZI = [['uova', 'f'], ['limoni', 'm'], ['cipolle', 'f']];

  function pDose(liv) {
    var d = pesca(DOSI), u = pesca(d[1]), b = liv === 1 ? pesca([2, 4, 10]) : liv === 2 ? pesca([4, 6, 8]) : pesca([4, 6, 8, 12]), n;
    if (liv === 1) n = b * rnd(2, 5);
    else do { n = liv === 2 ? rnd(10, 30) : rnd(25, 60); } while (n % b === 0);
    return { t: 'dose', cosa: d[0], u: u, b: b, n: n, base: u * b, tot: u * n };
  }
  function pScarto(liv) {
    return { t: 'netto', cosa: pesca(VERDURE), s: liv === 1 ? pesca([10, 20, 50]) : liv === 2 ? pesca([15, 20, 25, 30, 40]) : pesca([12, 15, 18, 22, 35, 45]), l: 100 * (liv === 1 ? 10 * rnd(1, 4) : liv === 2 ? 5 * rnd(3, 12) : rnd(21, 79)) };
  }
  function chiudiScarto(p) { p.via = p.l / 100 * p.s; p.net = p.l - p.via; p.r = 100 - p.s; return p; }

  /* ════════ IL METODO ════════ */
  /* ogni passo: a che cosa serve, la domanda, la risposta con l'unità, il conto su una riga a parte */
  function domanda(perche, d) { return '<span class="ri-perche">' + perche + '</span>' + d; }
  function conto(c) { return '<span class="ri-conto">Il conto: ' + c + '</span>'; }
  function passo(titolo, perche, d, att, unita, aiuti, c, lav) {
    return { tipo: 'num', titolo: titolo, testo: domanda(perche, d), att: String(att), aiuti: aiuti, spiega: conto(c), lav: lav, rivela: function () { return '<strong>' + it(att) + unita + '</strong>'; },
      verifica: function (v) { var p = T.pulita(v, this), x = T.intero(p.v); return p.msg ? { ok: false, msg: p.msg } : x === null ? { ok: false, msg: 'Scrivi un numero intero.' } : { ok: x === att }; } };
  }
  function passoKg(g) {
    return { tipo: 'num', testo_libero: true, titolo: 'Passa ai chili', att: kg(g), testo: domanda('Per fare la spesa è più comodo usare i chili.', 'Quanti chili sono ' + peso(g) + '?'), aiuti: ['1 kg = 1.000 g.', 'Dividi per 1.000: la virgola va a sinistra di 3 posti.'], spiega: conto(it(g) + ' : 1.000 = ' + kg(g)), lav: peso(g) + ' = ' + kg(g) + ' kg', rivela: function () { return '<strong>' + kg(g) + ' kg</strong>'; },
      verifica: function (v) { var p = T.pulita(v, this), x = T.leggiDec(p.v); return p.msg ? { ok: false, msg: p.msg } : x ? { ok: T.ugualiDec(x, T.leggiDec(kg(g))) } : { ok: false, msg: 'Scrivi un numero con la virgola, per esempio 2,5.' }; } };
  }
  function testo(p) {
    if (p.t === 'dose') return 'Una ricetta per ' + p.b + ' persone usa ' + peso(p.base) + ' ' + p.cosa + '. Quanti grammi servono per ' + p.n + ' persone?';
    if (p.t === 'netto') return 'Hai ' + peso(p.l) + ' ' + p.cosa + ' da pulire. Lo scarto è ' + art(p.s) + '%. Quanti grammi restano puliti?';
    return 'Ti servono ' + peso(p.net) + ' ' + p.cosa + ' già pulite, ma lo scarto è ' + art(p.s) + '%. Quanti grammi devi comprare?';
  }
  function pulite(p) { return testo(p).replace(/(di (?:carciofi|finocchi)) già pulite/, '$1 già puliti'); }
  function def(p) {
    var passi, fine;
    if (p.t === 'dose') {
      passi = [
        passo('Una persona', 'Per cambiare le dosi partiamo da una persona sola.', 'La ricetta usa ' + peso(p.base) + ' per ' + p.b + ' persone. Quanti grammi sono per una?', p.u, ' g', ['Dividi la dose della ricetta per le sue persone.', it(p.base) + ' : ' + p.b], it(p.base) + ' : ' + p.b + ' = ' + p.u, 'per 1 persona: ' + peso(p.u)),
        passo('Tutte le persone', 'Ora sai che servono ' + peso(p.u) + ' a testa.', 'Quanti grammi servono per ' + p.n + ' persone?', p.tot, ' g', ['Moltiplica la dose di una persona per tutte le persone.', p.u + ' × ' + p.n], p.u + ' × ' + p.n + ' = ' + it(p.tot), 'per ' + p.n + ' persone: ' + peso(p.tot))
      ];
      if (p.tot >= 1000) passi.push(passoKg(p.tot));
      fine = '<p class="tt-q">Servono ' + pesoKg(p.tot) + '.</p><p class="mm-p">Con la proporzione: ' + p.b + ' : ' + p.n + ' = ' + it(p.base) + ' : x, quindi x = ' + p.n + ' × ' + it(p.base) + ' : ' + p.b + ' = ' + it(p.tot) + '.</p>';
    } else if (p.t === 'netto') {
      passi = [
        passo('Trova l\'1%', 'Per calcolare lo scarto partiamo dall\'1%, cioè una parte su cento.', 'Quanto è l\'1% di ' + peso(p.l) + '?', p.l / 100, ' g', ['1% vuol dire una parte su cento: dividi per 100.', it(p.l) + ' : 100'], it(p.l) + ' : 100 = ' + (p.l / 100), '1% = ' + peso(p.l / 100)),
        passo('Trova lo scarto', 'Lo scarto è ' + art(p.s) + '%, cioè ' + p.s + ' volte l\'1%.', 'Quanti grammi si buttano?', p.via, ' g', ['L\'1% è ' + peso(p.l / 100) + '. Moltiplicalo per ' + p.s + '.', (p.l / 100) + ' × ' + p.s], (p.l / 100) + ' × ' + p.s + ' = ' + it(p.via), 'scarto = ' + peso(p.via)),
        passo('Trova il peso netto', 'Il peso netto è quello che resta dopo aver tolto lo scarto.', 'Quanti grammi restano puliti?', p.net, ' g', ['Togli lo scarto dal peso di partenza.', it(p.l) + ' − ' + it(p.via)], it(p.l) + ' − ' + it(p.via) + ' = ' + it(p.net), 'netto = ' + peso(p.net))
      ];
      fine = '<p class="tt-q">Restano ' + pesoKg(p.net) + '.</p>';
    } else {
      passi = [
        passo('Trova la resa', 'Tutto quello che compri è il 100%. La resa è la parte che usi davvero.', 'Se lo scarto è ' + art(p.s) + '%, quanto è la resa?', p.r, '%', ['Togli lo scarto da 100.', '100 − ' + p.s], '100 − ' + p.s + ' = ' + p.r, 'resa = ' + p.r + '%'),
        passo('Trova l\'1%', gli(p.net) + peso(p.net) + ' puliti sono ' + art(p.r) + '% di quello che compri. Da qui troviamo l\'1%, cioè una parte su cento.', 'Quanti grammi sono l\'1%?', p.l / 100, ' g', ['Dividi il peso pulito per la resa.', it(p.net) + ' : ' + p.r], it(p.net) + ' : ' + p.r + ' = ' + (p.l / 100), '1% = ' + peso(p.l / 100)),
        passo('Quanto comprare', 'Quello che compri è il 100%, cioè 100 volte l\'1%.', 'Quanti grammi devi comprare?', p.l, ' g', ['L\'1% è ' + peso(p.l / 100) + '. Moltiplicalo per 100.', (p.l / 100) + ' × 100'], (p.l / 100) + ' × 100 = ' + it(p.l), 'da comprare: ' + peso(p.l))
      ];
      fine = '<p class="tt-q">Devi comprare ' + pesoKg(p.l) + '.</p><p class="mm-p">Prova: ' + art(p.s) + '% di ' + it(p.l) + ' è ' + it(p.via) + ', e ' + it(p.l) + ' − ' + it(p.via) + ' = ' + it(p.net) + '.</p>';
    }
    return { testata: '<p class="tt-q">' + pulite(p) + '</p>', passi: passi, fine: fine };
  }
  function problema(t, liv) { if (t === 'dose') return pDose(liv); var p = chiudiScarto(pScarto(liv)); p.t = t; return p; }
  var TU = TUTOR.crea($('tt-area'), { altro: nuovoTutor, allenati: URL + '#allenati' });
  function nuovoTutor() { TU.avvia(def(problema($('tu-tipo').value, +$('tu-liv').value))); }
  $('tu-nuovo').addEventListener('click', nuovoTutor);
  ['tu-tipo', 'tu-liv'].forEach(function (id) { $(id).addEventListener('change', nuovoTutor); });
  nuovoTutor();

  /* ════════ LE SOLUZIONI SPIEGATE ════════
     ogni passo: che cosa si fa, perché, e il conto su una riga a parte; in fondo la risposta e una prova */
  function sp(titolo, perche, c) { return [titolo, '<p class="mm-p">' + perche + '</p><p class="ri-conto">' + c + '</p>']; }
  function spiegata(lista, risposta, prova) { return SOLUZIONE.passi('', lista, risposta, prova ? '<strong>Prova:</strong> ' + prova : ''); }
  function anche(g) { return g >= 1000 ? ', cioè ' + kg(g) + ' kg' : ''; }
  function solDose(p) {
    return spiegata([
      sp('Trova la dose per una persona', 'La ricetta usa ' + peso(p.base) + ' ' + p.cosa + ' per ' + p.b + ' persone. Per sapere quanto tocca a una sola, si divide in ' + p.b + ' parti uguali.', it(p.base) + ' : ' + p.b + ' = ' + p.u + ' g a testa'),
      sp('Moltiplica per tutte le persone', 'Ognuna delle ' + p.n + ' persone riceve la stessa dose, ' + peso(p.u) + '. Quindi si moltiplica per ' + p.n + '.', p.u + ' × ' + p.n + ' = ' + peso(p.tot))
    ], 'per ' + p.n + ' persone servono ' + peso(p.tot) + ' ' + p.cosa + anche(p.tot) + '.', 'dividi ' + it(p.tot) + ' per ' + p.n + ' persone: torna ' + peso(p.u) + ' a testa, come nella ricetta.');
  }
  function solNetto(p) {
    return spiegata([
      sp('Trova l\'1%', 'L\'1% è una parte su cento: si divide il peso di partenza per 100.', it(p.l) + ' : 100 = ' + peso(p.l / 100)),
      sp('Trova lo scarto', 'Lo scarto è ' + art(p.s) + '%, cioè ' + p.s + ' volte l\'1%. Questa è la parte che si butta.', (p.l / 100) + ' × ' + p.s + ' = ' + peso(p.via)),
      sp('Togli lo scarto', 'Dal peso di partenza si toglie quello che si butta: resta la parte pulita.', it(p.l) + ' − ' + it(p.via) + ' = ' + peso(p.net))
    ], 'restano puliti ' + peso(p.net) + ' ' + p.cosa + anche(p.net) + '.', 'pulito e scarto insieme fanno il peso di partenza: ' + it(p.net) + ' + ' + it(p.via) + ' = ' + it(p.l) + '.');
  }
  function solLordo(p) {
    return spiegata([
      sp('Trova la resa', 'Quello che compri è il 100%. Se ' + art(p.s) + '% si butta, il resto è la parte che usi.', '100 − ' + p.s + ' = ' + p.r + '%'),
      sp('Trova l\'1%', gli(p.net) + peso(p.net) + ' puliti sono ' + art(p.r) + '% di quello che compri, non il 100%. Dividendo per ' + p.r + ' si trova l\'1%.', it(p.net) + ' : ' + p.r + ' = ' + peso(p.l / 100)),
      sp('Arriva al 100%', 'Quello che compri è il 100%, cioè 100 volte l\'1%.', (p.l / 100) + ' × 100 = ' + peso(p.l))
    ], 'devi comprare ' + peso(p.l) + ' ' + p.cosa + anche(p.l) + '.', '' + art(p.s) + '% di ' + it(p.l) + ' è ' + it(p.via) + '; ' + it(p.l) + ' − ' + it(p.via) + ' = ' + it(p.net) + ', proprio il pulito che ti serve.');
  }
  function solResa(p) {
    return spiegata([
      sp('Trova l\'1%', 'Il peso di partenza è il 100%. L\'1% si trova dividendo per 100.', it(p.l) + ' : 100 = ' + peso(p.l / 100)),
      sp('Conta quante volte sta nel pulito', 'Ogni ' + peso(p.l / 100) + ' sono l\'1%. Contiamo quante volte ' + (p.l / 100) + ' sta in ' + it(p.net) + ': quel numero è la resa.', it(p.net) + ' : ' + (p.l / 100) + ' = ' + p.r)
    ], 'la resa è ' + art(p.r) + '%: su 100 g che compri ne usi ' + p.r + '.', 'lo scarto è ' + it(p.l) + ' − ' + it(p.net) + ' = ' + peso(p.via) + ', cioè ' + art(p.s) + '%; ' + p.r + ' + ' + p.s + ' = 100.');
  }
  function solKg(g) {
    return spiegata([
      sp('Ricorda quanto vale un chilo', 'Un chilo è fatto di mille grammi.', '1 kg = 1.000 g'),
      sp('Dividi per 1.000', 'Per passare dai grammi ai chili si divide per 1.000: la virgola va a sinistra di 3 posti.' + (g < 1000 ? ' I grammi sono meno di 1.000, quindi il risultato è più piccolo di 1.' : ''), it(g) + ' : 1.000 = ' + kg(g) + ' kg')
    ], peso(g) + ' sono ' + kg(g) + ' kg.', kg(g) + ' × 1.000 = ' + it(g) + '.');
  }
  function solPezzi(k, n, b, nome, tanti) {
    var giu = Math.floor(k * n / b), su = giu + 1, es = T.scriviDec(k * n / b);
    return spiegata([
      sp('Moltiplica per le persone', 'La ricetta vuole ' + k + ' ' + nome + ' ogni ' + b + ' persone. Si comincia moltiplicando ' + k + ' per ' + n + ' persone.', k + ' × ' + n + ' = ' + (k * n)),
      sp('Dividi per ' + b, 'La quantità della ricetta basta per ' + b + ' persone, non per una sola: quindi si divide per ' + b + '.', (k * n) + ' : ' + b + ' = ' + es),
      sp('Sali al numero intero', 'Non si può prendere una parte: con ' + giu + ' non bastano per tutti, quindi si sale a ' + su + '.', giu + ' &lt; ' + es + ' &lt; ' + su)
    ], 'per ' + n + ' persone prendi ' + su + ' ' + tanti + '.', 'con ' + giu + ' ne manca un pezzo; con ' + su + ' bastano per tutti.');
  }

  /* ════════ ALLENATI ════════ */
  function dom(t) { return '<p class="tt-q">' + t + '</p>'; }
  function daProblema(p, att, aiuti, dopo) {
    return Q.num(att, { html: dom(pulite(p)), formato: 'Scrivi i grammi, solo il numero.', aiuti: aiuti, dopo: dopo, p: p, rivela: function () { return peso(att); }, soluzione: function () { return p.t === 'dose' ? solDose(p) : p.t === 'netto' ? solNetto(p) : solLordo(p); }, guida: function () { TU.avvia(def(p), $('metodo')); } });
  }
  var Gen = {
    dose: function (l) { var p = pDose(l); return daProblema(p, p.tot, ['Prima trova la dose per una persona.', it(p.base) + ' : ' + p.b + ' = ' + p.u + ' g a testa.'], p.u + ' g a testa × ' + p.n + ' = ' + pesoKg(p.tot) + '.'); },
    netto: function (l) { var p = problema('netto', l); return daProblema(p, p.net, ['Trova l\'1%: dividi per 100.', 'Lo scarto è ' + peso(p.via) + '. Ora toglilo.'], it(p.l) + ' − ' + it(p.via) + ' = ' + pesoKg(p.net) + '.'); },
    lordo: function (l) { var p = problema('lordo', l); return daProblema(p, p.l, ['Il peso pulito non è il 100%: è ' + art(p.r) + '%.', it(p.net) + ' : ' + p.r + ' × 100'], it(p.net) + ' : ' + p.r + ' × 100 = ' + pesoKg(p.l) + '.'); },
    resa: function (l) {
      var p = problema('netto', l);
      return Q.num(p.r, { html: dom('Da ' + peso(p.l) + ' ' + p.cosa + ' ne restano ' + peso(p.net) + ' da usare. Qual è la resa in percentuale?'), formato: 'Scrivi solo il numero, senza %.', p: p, aiuti: ['Resa = netto : lordo × 100.', 'L\'1% di ' + it(p.l) + ' è ' + it(p.l / 100) + '. Quante volte sta in ' + it(p.net) + '?'], dopo: it(p.net) + ' : ' + it(p.l) + ' × 100 = ' + p.r + '%.', rivela: function () { return p.r + '%'; }, soluzione: function () { return solResa(p); } });
    },
    kg: function (l) {
      var g = l === 1 ? 500 * rnd(1, 9) : l === 2 ? 50 * pesca([3, 7, 11, 17, 25, 33, 47, 71, 93]) : pesca([45, 75, 1005, 2040, 3075, 12050]) + 5 * rnd(0, 5);
      return Q.dec(kg(g), { html: dom('Quanti chili sono ' + peso(g) + '?'), formato: 'Usa la virgola, per esempio 2,5.', g: g, aiuti: ['1 kg = 1.000 g.', 'Dividi per 1.000: la virgola va a sinistra di 3 posti.'], dopo: peso(g) + ' = ' + kg(g) + ' kg.', rivela: function () { return kg(g) + ' kg'; }, soluzione: function () { return solKg(g); } });
    },
    pezzi: function (l) {
      var c = pesca(PEZZI), b = 4, k = pesca([1, 3, 5]), n;
      do { n = l === 1 ? rnd(5, 15) : l === 2 ? rnd(16, 35) : rnd(36, 60); } while (k * n % b === 0);
      var att = Math.ceil(k * n / b), es = T.scriviDec(k * n / b);
      var cosa = k === 1 ? { uova: '1 uovo', limoni: '1 limone', cipolle: '1 cipolla' }[c[0]] : k + ' ' + c[0];
      return Q.num(att, { html: dom('Per ' + b + ' persone la ricetta vuole ' + cosa + '. ' + (c[1] === 'f' ? 'Quante ' + c[0] + ' intere' : 'Quanti ' + c[0] + ' interi') + ' prendi per ' + n + ' persone, perché bastino?'), formato: 'Scrivi un numero intero.', soluzione: function () { return solPezzi(k, n, b, k === 1 ? cosa.slice(2) : c[0], c[0]); }, aiuti: ['Calcola ' + k + ' × ' + n + ' : ' + b + '.', 'Viene ' + es + '. Con ' + Math.floor(k * n / b) + ' non bastano.'], dopo: k + ' × ' + n + ' : ' + b + ' = ' + es + ': si sale a ' + att + '.' });
    }
  };
  var TIPI = ['dose', 'kg', 'pezzi', 'netto', 'lordo', 'resa'];
  function genera(t, l) { if (t === 'tutto') t = pesca(TIPI); return Gen[t](l); }
  T.allenati({ area: 'ex-area', conta: 'ex-conta', cambia: ['ex-tipo', 'ex-liv'], genera: function () { return genera($('ex-tipo').value, +$('ex-liv').value); }, guida: function (q) { $('tu-tipo').value = q.p.t; $('tu-liv').value = $('ex-liv').value; q.guida(); }, spiega: true });
  T.scheda({ titolo: 'La ricetta da 4 a 35 persone', genera: genera, spiega: true });

  /* ════════ MISSIONE ════════ */
  function m(q, intro, hint, dopo, s) { q.intro = intro; q.hint = hint; q.dopo = dopo; q.soluzione = s; return q; }
  var MI = [
    m(Q.num(2800, { formato: 'In grammi, solo il numero.' }), 'La ricetta per <strong>4 persone</strong> usa <strong>320 g di pasta</strong>. Quanti grammi per <strong>35 persone</strong>?', 'Prima la dose per una persona: 320 : 4.', '320 : 4 = 80 g; 80 × 35 = 2.800 g.', function () { return solDose({ cosa: 'di pasta', u: 80, b: 4, n: 35, base: 320, tot: 2800 }); }),
    m(Q.dec('2,8', { formato: 'In chili, con la virgola.' }), 'Sul foglio della spesa si scrive in chili. Quanti <strong>kg</strong> sono <strong>2.800 g</strong>?', 'Dividi per 1.000.', '2.800 g = 2,8 kg.', function () { return solKg(2800); }),
    m(Q.num(27, { formato: 'Scrivi un numero intero.' }), 'Per il dolce servono <strong>3 uova ogni 4 persone</strong>. Quante uova intere prendi per <strong>35 persone</strong>, perché bastino?', 'Calcola 3 × 35 : 4. Se non viene un numero intero, pensa: con quello più piccolo bastano?', '3 × 35 : 4 = 26,25: con 26 non bastano, ne servono 27.', function () { return solPezzi(3, 35, 4, 'uova', 'uova'); }),
    m(Q.num(4250, { formato: 'In grammi, solo il numero.' }), 'In dispensa ci sono <strong>5.000 g di patate</strong>. Lo scarto è il <strong>15%</strong>. Quanti grammi restano puliti?', 'L\'1% di 5.000 è 50. Trova il 15% e toglilo.', '50 × 15 = 750 g di scarto; 5.000 − 750 = 4.250 g.', function () { return solNetto(chiudiScarto({ cosa: 'di patate', s: 15, l: 5000 })); }),
    m(Q.num(3000, { formato: 'In grammi, solo il numero.' }), 'Servono <strong>2.400 g di zucchine pulite</strong> e lo scarto è il <strong>20%</strong>. Quanti grammi compri?', 'I 2.400 g sono l\'80% di quello che compri.', '2.400 : 80 × 100 = 3.000 g. Prova: il 20% di 3.000 è 600, e 3.000 − 600 = 2.400.', function () { return solLordo(chiudiScarto({ cosa: 'di zucchine', s: 20, l: 3000 })); })
  ];
  T.missione({ area: 'mi-area', id: ID, titolo: 'La ricetta da 4 a 35 persone', icona: '👩‍🍳', items: MI, url: URL, spiega: true, rip: [
    { d: 'Per 4 persone servono 200 g di riso. Quanti per 10?', r: '500 g', s: '200 : 4 = 50 g a testa; 50 × 10 = 500 g.' },
    { d: 'Quanti chili sono 750 g?', r: '0,75 kg', s: 'Si divide per 1.000.' },
    { d: 'Compri 1.000 g di carote e lo scarto è il 20%. Quanto resta pulito?', r: '800 g', s: 'Il 20% di 1.000 è 200; 1.000 − 200 = 800.' }
  ] });

  T.lim('mt-lim');
  if (window.RIPASSO) RIPASSO.invito($('mt-ripasso'), 'mate-' + ID);
  if (window.PERCORSO) PERCORSO.vicine($('mt-tappe-nav'), ID);
  window.RICETTA = { Gen: Gen, TIPI: TIPI, problema: problema, def: def, MI: MI, kg: kg };
})();
