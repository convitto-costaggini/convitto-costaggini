/* ════════════════════════════════════════════════════════════
   AULA · Matematica · il motore delle espressioni con le frazioni
   Alberi di espressioni con parentesi e frazioni «a più piani», generatore di esercizi
   e costruzione dei passi per il tutor (una domanda alla volta).
   Nodi: {k:'n', n, d} numero; {k:'o', o:'+'|'−'|'×'|':', l, r} operazione; {k:'f', t, b} linea di frazione grande.
   Aritmetica esatta con interi piccoli (numeri di scuola media). Nessun invio, nessun salvataggio.
   ════════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pesca(a) { return a[Math.floor(Math.random() * a.length)]; }
  function red(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function N(n, d) { var r = red(n, d == null ? 1 : d); return { k: 'n', n: r.n, d: r.d }; }
  function O(o, l, r) { return { k: 'o', o: o, l: l, r: r }; }
  function Fb(t, b) { return { k: 'f', t: t, b: b }; }
  function ErroreEspr(m) { this.name = 'ErroreEspr'; this.message = m; }

  /* ── valore ── */
  function applica(o, x, y) {
    if (o === '+') return red(x.n * y.d + y.n * x.d, x.d * y.d);
    if (o === '−') return red(x.n * y.d - y.n * x.d, x.d * y.d);
    if (o === '×') return red(x.n * y.n, x.d * y.d);
    if (y.n === 0) throw new ErroreEspr('divisione per zero');
    return red(x.n * y.d, x.d * y.n);
  }
  function valore(t) {
    if (t.k === 'n') return { n: t.n, d: t.d };
    if (t.k === 'o') return applica(t.o, valore(t.l), valore(t.r));
    return applica(':', valore(t.t), valore(t.b));
  }

  /* ── scrittura in MathML, con le parentesi che servono ── */
  function prec(o) { return o === '×' || o === ':' ? 2 : 1; }
  function serveParentesi(padre, figlio, lato) {
    if (figlio.k !== 'o') return false;
    var p = prec(padre.o), c = prec(figlio.o);
    if (c < p) return true;
    if (c === p && lato === 'r' && !((padre.o === '+' && figlio.o === '+') || (padre.o === '×' && figlio.o === '×'))) return true;
    return false;
  }
  var PAR = [['(', ')'], ['[', ']'], ['{', '}']];
  function mfr(n, d) { return '<mfrac><mn>' + n + '</mn><mn>' + d + '</mn></mfrac>'; }
  function mnum(n) { return n.d === 1 ? '<mn>' + n.n + '</mn>' : mfr(n.n, n.d); }
  function mo(o) { return '<mo>' + (o === '−' ? '−' : o === '×' ? '×' : o === ':' ? ':' : '+') + '</mo>'; }
  /* evid: nodo da evidenziare (sfondo) */
  function mml(t, evid, prof) {
    prof = prof || 0;
    var h;
    if (t.k === 'n') h = mnum(t);
    else if (t.k === 'f') h = '<mfrac><mrow>' + mml(t.t, evid, 0) + '</mrow><mrow>' + mml(t.b, evid, 0) + '</mrow></mfrac>';
    else {
      var lato = function (fig, l) {
        if (serveParentesi(t, fig, l)) { var p = PAR[Math.min(prof, 2)]; return '<mo>' + p[0] + '</mo>' + mml(fig, evid, prof + 1) + '<mo>' + p[1] + '</mo>'; }
        return mml(fig, evid, prof);
      };
      h = lato(t.l, 'l') + mo(t.o) + lato(t.r, 'r');
    }
    return t === evid ? '<mrow class="ef-ev" style="background:#fff0b8;border-radius:4px;padding:0 .12em">' + h + '</mrow>' : (t.k === 'o' ? '<mrow>' + h + '</mrow>' : h);
  }
  function math(t, evid, blocco) { return '<math' + (blocco ? ' display="block"' : '') + '>' + mml(t, evid) + '</math>'; }
  function testo(t) {
    if (t.k === 'n') return t.d === 1 ? String(t.n) : t.n + '/' + t.d;
    if (t.k === 'f') return '[' + testo(t.t) + ']/[' + testo(t.b) + ']';
    var lato = function (f, l) { return serveParentesi(t, f, l) ? '(' + testo(f) + ')' : testo(f); };
    return lato(t.l, 'l') + ' ' + t.o + ' ' + lato(t.r, 'r');
  }
  function paroleFr(f) { return f.d === 1 ? String(f.n) : f.n + '/' + f.d; }
  function mathFr(f) { return '<math>' + mnum(f) + '</math>'; }

  /* ── quali operazioni si possono fare adesso ── */
  /* candidati: coppie di numeri adiacenti dentro lo stesso «gruppo» (la linea di frazione grande separa i gruppi) */
  function candidati(t) {
    var out = [];
    function visita(x) {
      if (x.k === 'n') return [x];
      if (x.k === 'f') {
        var a = visita(x.t), b = visita(x.b);
        if (x.t.k === 'n' && x.b.k === 'n') out.push({ nodo: x, pronto: true, barra: true });
        return [];
      }
      var L = visita(x.l), R = visita(x.r);
      if (L.length && R.length) out.push({ nodo: x, pronto: x.l.k === 'n' && x.r.k === 'n', barra: false });
      return L.concat(R);
    }
    /* un nodo f dentro un'operazione conta come un «numero» per i candidati: lo trattiamo come ostacolo */
    visita(t);
    return out;
  }
  function sostituisci(t, nodo, val) {
    if (t === nodo) return N(val.n, val.d);
    if (t.k === 'n') return t;
    if (t.k === 'f') return Fb(sostituisci(t.t, nodo, val), sostituisci(t.b, nodo, val));
    return O(t.o, sostituisci(t.l, nodo, val), sostituisci(t.r, nodo, val));
  }

  /* ── generatore ── */
  function foglia(liv, opz) {
    opz = opz || {};
    if (opz.intero && Math.random() < 0.2) return N(rnd(2, 4), 1);
    var d = pesca(liv >= 3 ? [2, 3, 4, 5, 6, 8] : [2, 3, 4, 5, 6]), n;
    do { n = rnd(1, d + (liv >= 2 ? 3 : 1)); } while (gcd(n, d) !== 1 || n === d);
    return N(n, d);
  }
  function misura(t) {
    var mx = 0, ok = true;
    (function giro(x) {
      if (x.k === 'n') return { n: x.n, d: x.d };
      var a, b, v;
      if (x.k === 'o') { a = giro(x.l); b = giro(x.r); if (x.o === ':' && b.n === 0) { ok = false; return a; } v = applica(x.o, a, b); }
      else { a = giro(x.t); b = giro(x.b); if (b.n === 0) { ok = false; return a; } v = applica(':', a, b); }
      if (v.n < 0) ok = false;
      mx = Math.max(mx, v.n, v.d);
      return v;
    })(t);
    return { ok: ok, max: mx };
  }
  function bello(t) {
    var m = misura(t); if (!m.ok || m.max > 90) return false;
    var v = valore(t); return v.n > 0 && v.d <= 36 && v.n <= 120;
  }
  var OP12 = ['+', '−'], OP34 = ['×', ':'], OPALL = ['+', '−', '×', ':'];
  function conta(t, f) { return t.k === 'n' ? 0 : (t.k === 'f' ? conta(t.t, f) + conta(t.b, f) : conta(t.l, f) + conta(t.r, f) + f(t)); }
  function parentesi(t) { return t.k === 'n' ? 0 : t.k === 'f' ? parentesi(t.t) + parentesi(t.b) : parentesi(t.l) + parentesi(t.r) + (serveParentesi(t, t.l, 'l') ? 1 : 0) + (serveParentesi(t, t.r, 'r') ? 1 : 0); }
  function alberoCasuale(foglie, liv) {
    if (foglie === 1) return foglia(liv, { intero: true });
    var k = rnd(1, foglie - 1);
    return O(pesca(OPALL), alberoCasuale(k, liv), alberoCasuale(foglie - k, liv));
  }
  /* liv 1: parentesi da fare per prime; 2: precedenze senza parentesi; 3: quattro numeri; 4: frazioni a più piani */
  /* da scartare: a + (b + c) scritto senza parentesi (l'ordine sembrerebbe sbagliato) e pulsanti con la stessa scritta */
  function ambigua(t) {
    function brutto(x) { return x.k === 'n' ? false : x.k === 'f' ? brutto(x.t) || brutto(x.b) : (x.r.k === 'o' && x.r.o === x.o && (x.o === '+' || x.o === '×')) || brutto(x.l) || brutto(x.r); }
    if (brutto(t)) return true;
    for (var c = t, g = 0; c.k !== 'n' && g < 12; g++) {
      var cand = candidati(c), et = cand.map(function (z) { return etichettaPaio(z, c); }), p = cand.filter(function (z) { return z.pronto; })[0];
      if (et.some(function (e, i) { return et.indexOf(e) !== i; })) return true;
      if (!p) return true;
      c = sostituisci(c, p.nodo, valore(p.nodo));
    }
    return false;
  }
  function genera(liv, ottimo) {
    liv = Math.max(1, Math.min(4, liv | 0 || 1));
    for (var i = 0; i < 4000; i++) {
      var L = function (o) { return foglia(liv, o); }, t, o1 = pesca(OP12), o2 = pesca(OP34);
      if (liv === 1) {
        t = Math.random() < 0.6 ? O(o2, O(o1, L(), L()), L({ intero: true })) : O(o2, L({ intero: true }), O(o1, L(), L()));
      } else if (liv === 2) {
        var s = rnd(1, 3);
        t = s === 1 ? O(o1, L(), O(o2, L(), L({ intero: true }))) : s === 2 ? O(o1, O(o2, L(), L()), L()) : O(o1, L({ intero: true }), O(o2, L(), L()));
      } else if (liv === 3) {
        t = alberoCasuale(4, 3);
        if (parentesi(t) < 1 || (t.k === 'o' && t.l.k === 'n' && t.r.k === 'n')) continue;
      } else {
        var f = rnd(1, 4);
        t = f === 1 ? Fb(L(), L()) :
          f === 2 ? Fb(O(pesca(OP12), L(), L()), L({ intero: true })) :
          f === 3 ? Fb(O(o1, L(), L()), O(pesca(OP12), L(), L())) :
          O(pesca(OP12), L(), Fb(L(), L()));
        if (t.k === 'f' && f === 1 && t.t.k === 'n' && t.b.k === 'n' && t.b.d === 1) continue;
      }
      if (bello(t) && !ambigua(t)) return t;
    }
    return O('+', N(1, 2), N(1, 3));
  }

  /* ── i passi del tutor ── */
  var NOMEOP = { '+': 'somma', '−': 'sottrazione', '×': 'moltiplicazione', ':': 'divisione' };
  function aiutiCalcolo(o, x, y) {
    if (o === '+' || o === '−') {
      var m = lcm(x.d, y.d), a = x.n * m / x.d, b = y.n * m / y.d;
      if (x.d === y.d) return x.d === 1 ? ['Sono due numeri interi: fai il conto come al solito.'] : ['I denominatori sono già uguali: restano così. Calcola solo i numeratori.', 'Il denominatore resta ' + m + '. ' + (o === '+' ? 'Somma' : 'Sottrai') + ' solo i numeratori. Poi, se si può, semplifica.'];
      return ['Servono denominatori uguali: prendi il mcm dei denominatori (' + x.d + ' e ' + y.d + ').',
        'Il mcm è ' + m + ': ' + paroleFr(x) + ' = ' + a + '/' + m + ' e ' + paroleFr(y) + ' = ' + b + '/' + m + '. Ora ' + (o === '+' ? 'somma' : 'sottrai') + ' i numeratori e riduci.'];
    }
    if (o === '×') {
      return ['Moltiplica sopra per sopra e sotto per sotto.' + (x.d === 1 || y.d === 1 ? ' Un numero intero ha 1 come denominatore.' : ''),
        'Numeratore: ' + x.n + ' × ' + y.n + ' = ' + x.n * y.n + '. Denominatore: ' + x.d + ' × ' + y.d + ' = ' + x.d * y.d + '. Poi riduci ai minimi termini.'];
    }
    return ['Per dividere si capovolge la seconda frazione. Poi si moltiplica.',
      paroleFr(x) + ' : ' + paroleFr(y) + ' diventa ' + paroleFr(x) + ' × ' + paroleFr({ n: y.d, d: y.n }) + '. Poi moltiplica e riduci.'];
  }
  function spiegaCalcolo(o, x, y, r) {
    if (o === '+' || o === '−') {
      var m = lcm(x.d, y.d), a = x.n * m / x.d, b = y.n * m / y.d;
      if (m === 1) return x.n + (o === '+' ? ' + ' : ' − ') + y.n + ' = ' + r.n + '.';
      return 'Denominatore comune ' + m + ': ' + a + '/' + m + (o === '+' ? ' + ' : ' − ') + b + '/' + m + ' = ' + (o === '+' ? a + b : a - b) + '/' + m + (red(o === '+' ? a + b : a - b, m).d === m ? '' : ', che si riduce a ' + paroleFr(r)) + '.';
    }
    if (o === '×') return 'Sopra per sopra, sotto per sotto: ' + x.n * y.n + '/' + x.d * y.d + (red(x.n * y.n, x.d * y.d).d === x.d * y.d ? '' : ', che si riduce a ' + paroleFr(r)) + '.';
    return paroleFr(x) + ' × ' + paroleFr({ n: y.d, d: y.n }) + ' = ' + x.n * y.d + '/' + x.d * y.n + (red(x.n * y.d, x.d * y.n).d === x.d * y.n ? '' : ', che si riduce a ' + paroleFr(r)) + '.';
  }
  function leggiIntero(s) { s = String(s == null ? '' : s).replace(/[\s.']/g, ''); return /^-?\d+$/.test(s) ? parseInt(s, 10) : null; }
  /* verifica di una frazione scritta in due campi (denominatore vuoto = 1) */
  function giudicaFr(v, r, diag) {
    var n = leggiIntero(v && v.n), d = (v && String(v.d).trim() === '') ? 1 : leggiIntero(v && v.d);
    if (n === null || d === null || d === 0) return { ok: false, msg: 'Scrivi numeratore e denominatore con numeri interi (se il risultato è un numero intero, lascia vuoto il denominatore).' };
    if (n * r.d === r.n * d) {
      if (n === r.n && d === r.d) return { ok: true };
      return { ok: false, msg: 'Il valore è giusto, ma la frazione si può ancora semplificare: riducila ai minimi termini.' };
    }
    return { ok: false, msg: diag ? diag(n, d) : 'Non ancora: ricontrolla il calcolo.' };
  }
  function diagnosi(o, x, y) {
    return function (n, d) {
      if ((o === '+' || o === '−') && d === x.d + y.d) return 'I denominatori non si sommano. Prima rendili uguali con il mcm. Poi lavora solo sui numeratori.';
      if ((o === '+' || o === '−') && n === (o === '+' ? x.n + y.n : x.n - y.n) && d === x.d * y.d) return 'Il denominatore va bene, ma hai lasciato i numeratori di prima. Se moltiplichi sotto, devi moltiplicare anche sopra.';
      if (o === ':' ) { var senza = applica('×', x, y); if (n * senza.d === senza.n * d) return 'Hai moltiplicato senza capovolgere. Prima capovolgi la seconda frazione, poi moltiplica.'; }
      if (o === '×' && (n === x.n * y.d && d === x.d * y.n)) return 'Hai capovolto la seconda frazione: si fa solo nella divisione. Qui moltiplica sopra per sopra e sotto per sotto.';
      return 'Non ancora. ' + aiutiCalcolo(o, x, y)[0];
    };
  }
  function parte(t, nodo) { return t === nodo; }
  function etichettaPaio(c, t) {
    /* mostra la coppia di numeri adiacenti: l'ultimo numero di sinistra e il primo di destra */
    var x = c.nodo;
    function ultimo(y) { return y.k === 'n' ? y : y.k === 'o' ? ultimo(y.r) : y; }
    function primo(y) { return y.k === 'n' ? y : y.k === 'o' ? primo(y.l) : y; }
    var e = c.barra ? x : O(x.o, ultimo(x.l), primo(x.r));
    return '<span class="vh">' + (c.barra ? 'la frazione grande ' : '') + testo(e) + '</span><math aria-hidden="true">' + mml(e) + '</math>';
  }
  /* perché si comincia da qui */
  function perche(t, nodo) {
    if (t === nodo) return nodo.k === 'f' ? 'La linea di frazione grande è una divisione: il numero sopra diviso il numero sotto.' : 'C\'è una sola operazione da fare.';
    var par = false, bar = false;
    (function giro(x, p, b) {
      if (x === nodo) { par = p; bar = b; return; }
      if (x.k === 'o') { giro(x.l, p || serveParentesi(x, x.l, 'l'), b); giro(x.r, p || serveParentesi(x, x.r, 'r'), b); }
      else if (x.k === 'f') { giro(x.t, false, true); giro(x.b, false, true); }
    })(t, false, false);
    if (nodo.k === 'f') return 'La linea di frazione grande è una divisione: si calcola prima di ' + (t.k === 'o' && prec(t.o) === 1 ? 'somme e differenze.' : 'tutto il resto.');
    if (par) return 'Si comincia dalle parentesi.' + (prec(nodo.o) === 2 ? ' Lì dentro si fanno prima moltiplicazioni e divisioni.' : '');
    if (bar) return 'Prima si calcola quello che sta sopra e sotto la linea di frazione grande.';
    return prec(nodo.o) === 2 ? 'Moltiplicazioni e divisioni si fanno prima di somme e differenze.' : 'Sono rimaste solo somme e differenze: si va da sinistra a destra.';
  }
  /* il conto di una sola operazione: [regola a parole, righe] */
  function contoOp(o, x, y, r) {
    function MM(s) { return '<math><mrow>' + s + '</mrow></math>'; }
    function eg(a, b) { return MM(a + '<mo>=</mo>' + b); }
    function un(z) { return mfr(z.n, z.d); }
    var L = [], n, d;
    function riduci(n, d) { if (!n) { L.push(eg(mfr(n, d), mnum(r))); return; } root.PASSI.giri(n, d).forEach(function (g) { L.push('divido sopra e sotto per ' + g[0] + ': ' + eg(mfr(g[1], g[2]), g[4] === 1 ? mnum({ n: g[3], d: 1 }) : mfr(g[3], g[4]))); }); }
    if (o === '+' || o === '−') {
      var m = lcm(x.d, y.d), a = x.n * m / x.d, b = y.n * m / y.d, v = o === '+' ? 'sommano' : 'sottraggono';
      n = o === '+' ? a + b : a - b;
      if (m === 1) return ['Sono due numeri interi: il conto è quello di sempre.', [eg(mnum(x) + mo(o) + mnum(y), mnum(r))]];
      if (x.d !== m) L.push(eg(mnum(x), mfr(a, m))); if (y.d !== m) L.push(eg(mnum(y), mfr(b, m)));
      L.push(eg(mfr(a, m) + mo(o) + mfr(b, m), mfr(n, m))); if (r.d !== m) riduci(n, m);
      return [(x.d === y.d ? 'I denominatori sono già uguali.' : 'Serve lo stesso denominatore. Il mcm di ' + x.d + ' e ' + y.d + ' è ' + m + '.') + ' Il denominatore resta ' + m + ' e si ' + v + ' i numeratori.' + (r.d !== m ? ' Alla fine si semplifica.' : ''), L];
    }
    var w = y;
    if (o === ':') { w = { n: y.d, d: y.n }; if (x.d === 1 && y.d === 1 && r.d === 1) return ['Sono due numeri interi: il conto è quello di sempre.', [eg(mnum(x) + mo(':') + mnum(y), mnum(r))]]; L.push(eg(mnum(x) + mo(':') + mnum(y), mnum(x) + mo('×') + (w.d === 1 ? mnum(w) : un(w)))); }
    else if (x.d === 1 && y.d === 1) return ['Sono due numeri interi: il conto è quello di sempre.', [eg(mnum(x) + mo('×') + mnum(y), mnum(r))]];
    n = x.n * w.n; d = x.d * w.d;
    L.push(eg(un(x) + mo('×') + un(w), d === 1 ? '<mn>' + n + '</mn>' : mfr(n, d))); if (d !== 1 && r.d !== d) riduci(n, d);
    return [(o === ':' ? 'Per dividere si capovolge la seconda frazione. Poi si moltiplica: ' : 'Si moltiplica ') + 'sopra per sopra e sotto per sotto.' + (x.d === 1 || y.d === 1 && o === '×' || w.d === 1 ? ' Un numero intero ha 1 come denominatore.' : '') + (d !== 1 && r.d !== d ? ' Alla fine si semplifica.' : ''), L];
  }
  /* i passi della soluzione scritta, per SOLUZIONE.spiegata */
  function passiSol(t0) {
    var c = t0, L = [], g = 0, NOMI = { '+': 'Fai la somma', '−': 'Fai la sottrazione', '×': 'Fai la moltiplicazione', ':': 'Fai la divisione' };
    while (c.k !== 'n' && g++ < 12) {
      var nodo = candidati(c).filter(function (z) { return z.pronto; })[0].nodo, bar = nodo.k === 'f', x = bar ? nodo.t : nodo.l, y = bar ? nodo.b : nodo.r, o = bar ? ':' : nodo.o, r = applica(o, x, y), k = contoOp(o, x, y, r), dopo = sostituisci(c, nodo, r);
      var sola = bar && nodo === c;
      if (sola) L.push(['Leggi la linea di frazione grande', '<p class="mm-p">Vuol dire «diviso»: il numero sopra diviso il numero sotto.</p><p class="ri-conto">' + math(c) + ' = ' + math(O(o, x, y)) + '</p>']);
      L.push([NOMI[o] + ' ' + math(O(o, x, y)), (sola ? '' : '<p class="mm-p">' + perche(c, nodo) + '</p>') + '<p class="mm-p">' + k[0] + '</p><p class="ri-conto">' + k[1].join('<br>') + (dopo.k !== 'n' ? '<br>Riscrivo tutto: ' + math(dopo) : '') + '</p>']);
      c = dopo;
    }
    return L;
  }
  function soluzione(t, prima, unita, prova, et) {
    var S = root.SOLUZIONE, r = valore(t), dec = r.n / r.d, s = String(Math.round(dec * 100) / 100).replace('.', ',');
    return S.spiegata((prima || []).concat(passiSol(t)), mathFr(r) + (unita ? ' ' + unita : ''), prova || (candidati(t).length > 1 || !candidati(t)[0].pronto || t.k === 'f' && (t.t.k !== 'n' || t.b.k !== 'n') ? 'rileggi le righe «Riscrivo tutto». Da una riga all\'altra deve cambiare una sola operazione.' : 'riguarda il segno dell\'operazione e, se è una divisione, quale frazione hai capovolto.') + (r.d === 1 ? '' : ' Con la virgola il risultato è ' + (Math.abs(dec * 100 - Math.round(dec * 100)) < 1e-9 ? '' : 'circa ') + s + '.'), et || 'Controllo:');
  }
  function costruisci(t0) {
    var corrente = t0, passi = [], guardia = 0, ultimaLav = '';
    while (corrente.k !== 'n' && guardia++ < 12) {
      var cand = candidati(corrente), pronti = cand.filter(function (c) { return c.pronto; });
      if (!pronti.length) throw new ErroreEspr('espressione senza operazioni pronte');
      var canon = pronti[0], albero = corrente;
      if (cand.length > 1) {
        (function (cand, pronti, albero) {
          passi.push({
            titolo: 'Che cosa fare per prima',
            testo: 'Quale operazione devi svolgere <strong>per prima</strong>? Scegli la coppia di numeri.',
            ctx: math(albero),
            tipo: 'scelta',
            opzioni: cand.map(function (c, i) { return [String(i), etichettaPaio(c, albero)]; }),
            verifica: function (v) {
              var c = cand[+v];
              if (!c) return { ok: false, msg: 'Scegli una delle coppie.' };
              if (c.pronto) return { ok: true };
              var x = c.nodo, figliP = [x.l, x.r].some(function (f, i) { return f.k === 'o' && serveParentesi(x, f, i ? 'r' : 'l'); });
              if (figliP) return { ok: false, msg: 'Uno dei due numeri è dentro una parentesi, con un altro calcolo da fare. <strong>Prima si finisce la parentesi.</strong>' };
              if (x.l.k === 'f' || x.r.k === 'f') return { ok: false, msg: 'Qui c\'è una frazione a più piani. <strong>Prima calcola quella.</strong>' };
              if (prec(x.o) === 1 && [x.l, x.r].some(function (f) { return f.k === 'o' && prec(f.o) === 2; })) return { ok: false, msg: '<strong>Moltiplicazioni e divisioni si fanno prima di somme e differenze.</strong> Ce n\'è una da fare prima.' };
              return { ok: false, msg: 'Le operazioni sono dello stesso livello: si va da <strong>sinistra a destra</strong>. Ce n\'è una più a sinistra.' };
            },
            aiuti: ['Prima le parentesi. Poi moltiplicazioni e divisioni. Per ultime somme e differenze.', 'Ci sono parentesi? Comincia da lì. Se non ce ne sono, cerca × e :, da sinistra a destra.'],
            rivela: function () { return 'la coppia ' + etichettaPaio(canon, albero); },
            spiega: pronti.length > 1 ? 'Ci sono più operazioni che si possono fare subito. Cominciamo dalla prima a sinistra.' : canon.barra ? 'La linea di frazione grande è una divisione. Sopra e sotto ci sono già due numeri.' : perche(albero, canon.nodo),
            lav: ''
          });
        })(cand, pronti, albero);
      }
      var nodo = canon.nodo, x, y, o, r;
      if (canon.barra) { x = nodo.t; y = nodo.b; o = ':'; } else { x = nodo.l; y = nodo.r; o = nodo.o; }
      r = applica(o, x, y);
      var dopo = sostituisci(corrente, nodo, r);
      (function (corrente, nodo, x, y, o, r, dopo, barra) {
        var ctx = math(corrente, nodo);
        if (barra) passi.push({ tipo: 'scelta', titolo: 'La linea di frazione grande', ctx: ctx, testo: 'Guarda la parte evidenziata. Che operazione è la linea di frazione grande?', opzioni: [['+', 'una somma'], ['×', 'una moltiplicazione'], [':', 'una divisione']], verifica: function (v) { return v === ':' ? { ok: true } : { ok: false, msg: 'Una linea di frazione vuol dire «diviso»: il numero sopra diviso il numero sotto.' }; }, aiuti: ['Pensa a 6/2: è come scrivere 6 : 2.'], rivela: function () { return 'una divisione'; }, spiega: 'Il numero sopra si divide per il numero sotto: ' + paroleFr(x) + ' : ' + paroleFr(y) + '.' });
        if ([x.n, x.d, y.n, y.d].every(function (z) { return Math.abs(z) < 1e6; })) {
          root.PASSI.operazione(o, x, y, r, { ctx: ctx, lav: math(dopo), sola: corrente === nodo && !barra }).forEach(function (p) { passi.push(p); }); return;
        }
        var nome = barra ? 'la linea di frazione grande, cioè una divisione' : 'la ' + NOMEOP[o];
        passi.push({
          titolo: 'Calcola' + (barra ? ': la frazione a più piani' : ''),
          testo: barra ? 'La linea di frazione grande vuol dire <strong>divisione</strong>: il numero sopra diviso il numero sotto. Calcola la parte evidenziata. Scrivi il risultato ridotto ai minimi termini.' : 'Calcola ' + nome + ' evidenziata. Scrivi il risultato <strong>ridotto ai minimi termini</strong>. Se è un numero intero, lascia vuoto il denominatore.',
          ctx: math(corrente, nodo),
          tipo: 'frac',
          verifica: function (v) { return giudicaFr(v, r, diagnosi(o, x, y)); },
          aiuti: aiutiCalcolo(o, x, y),
          rivela: function () { return mathFr(r); },
          spiega: spiegaCalcolo(o, x, y, r),
          lav: math(dopo)
        });
      })(corrente, nodo, x, y, o, r, dopo, canon.barra);
      corrente = dopo;
    }
    return { passi: passi, risultato: valore(t0), testata: math(t0, null, true), testo: testo(t0) };
  }

  var API = { N: N, O: O, Fb: Fb, red: red, gcd: gcd, lcm: lcm, applica: applica, valore: valore, mml: mml, math: math, mathFr: mathFr, testo: testo, genera: genera, costruisci: costruisci, soluzione: soluzione, candidati: candidati, giudicaFr: giudicaFr, ErroreEspr: ErroreEspr, paroleFr: paroleFr, rnd: rnd, pesca: pesca, bello: bello };
  root.ESPR = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
