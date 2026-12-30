/* ════════════════════════════════════════════════════════════
   AULA · Matematica · Tappa «Dal decimale alla frazione» (decimali finiti e periodici)
   Un decimale periodico è {i, a, p}: parte intera i, antiperiodo a (stringa), periodo p (stringa); 0,1(6) → i=0, a='1', p='6'.
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var ID = 'periodici', URL = 'aula/matematica/periodici.html';
  var T = window.TB, $ = T.$, rnd = T.rnd, pesca = T.pesca, gcd = T.gcd, M = T.M, Q = T.Q;
  var mfr = T.mfr;

  /* ── motore ── */
  function expand(n, d) {
    var i = Math.floor(n / d), r = n % d, dig = [], visto = {};
    while (r !== 0 && visto[r] === undefined) { visto[r] = dig.length; r *= 10; dig.push(Math.floor(r / d)); r %= d; }
    if (r === 0) return { i: i, a: dig.join(''), p: '' };
    return { i: i, a: dig.slice(0, visto[r]).join(''), p: dig.slice(visto[r]).join('') };
  }
  function resti(n, d) { var r = n % d, v = [], s = {}; while (r !== 0 && s[r] === undefined) { s[r] = v.length; v.push(r); r = (r * 10) % d; } return { lista: v, ripete: r !== 0 ? r : null }; }
  function testo(x) { return x.i + (x.a || x.p ? ',' + x.a + (x.p ? '(' + x.p + ')' : '') : ''); }
  function parse(s) {
    s = String(s == null ? '' : s).replace(/\s+/g, '').replace(/\./g, ',').replace(/[\[{]/g, '(').replace(/[\]}]/g, ')');
    var m = /^(\d+)(?:,(\d*)(?:\((\d+)\))?)?$/.exec(s); if (!m) return null;
    return { i: +m[1], a: m[2] || '', p: m[3] || '' };
  }
  /* valore come frazione {n, d} non ridotta: (Ap − A) / (10^|a| · (10^|p| − 1)) */
  function genera(x) {
    var A = x.i + x.a, Ap = x.i + x.a + x.p;
    if (!x.p) return { n: +Ap, d: Math.pow(10, x.a.length) };
    return { n: +Ap - +A, d: Math.pow(10, x.a.length) * (Math.pow(10, x.p.length) - 1) };
  }
  function ridotta(f) { var g = gcd(f.n, f.d); return { n: f.n / g, d: f.d / g }; }
  function fattori(n) { var f = [], p = 2; while (n > 1 && p * p <= n) { while (n % p === 0) { f.push(p); n /= p; } p++; } if (n > 1) f.push(n); return f; }
  function fattoriTesto(n) { var f = fattori(n), o = {}; f.forEach(function (x) { o[x] = (o[x] || 0) + 1; }); var k = Object.keys(o); return k.length ? k.map(function (p) { return o[p] > 1 ? p + '<sup>' + o[p] + '</sup>' : p; }).join(' · ') : '1'; }
  function finito(d) { return fattori(d).every(function (p) { return p === 2 || p === 5; }); }
  function fr(n, d) { return M(mfr(n, d)); }
  function giusta(x) { return x.i + ' ' + testo(x); }

  T.lim('mt-lim', 'main');

  /* ════════ IL CASO ════════ */
  (function () {
    var A = $('pc-caso');
    var D = [
      { t: 'Dividi <strong>1 torta in 3 parti uguali</strong>. Con la calcolatrice fai 1 : 3. Che cosa scrive?', o: [['a', '0,3'], ['b', '0,33'], ['c', '0,3333… (il 3 non finisce mai)']], g: 'c', s: 'Il 3 si ripete all\'infinito: 0,333… Non si può scrivere tutto, quindi si scrive <strong>0,(3)</strong>: il 3 tra parentesi è il <strong>periodo</strong>.' },
      { t: 'Ora prendi le tre fette e le rimetti insieme: <strong>0,333… × 3</strong>. Quanto fa?', o: [['a', '0,999… (non si arriva mai a 1)'], ['b', '1, una torta intera'], ['c', 'Non si può dire']], g: 'b', s: 'Tre fette da un terzo fanno <strong>una torta intera</strong>. Quindi 3 × 0,(3) = 1.' },
      { t: 'Ma 3 × 0,(3) si scrive anche <strong>0,(9)</strong>. Perciò 0,999… e 1 sono…', o: [['a', 'Due numeri vicinissimi ma diversi'], ['b', 'Lo stesso numero'], ['c', 'Diversi, ma di pochissimo']], g: 'b', s: '<strong>0,(9) = 1</strong>. Tra 0,999… e 1 non c\'è nessun altro numero: sono due modi di scrivere lo stesso numero, come 1/2 e 0,5.' }
    ];
    var i = 0, ok = 0;
    function disegna(ris) {
      if (i >= D.length) { A.innerHTML = '<div class="tt-fine"><p class="tt-et">Caso chiuso</p><p class="tt-q">Un numero può avere due scritture, e alcune non finiscono mai.</p><p class="tt-stat">Hai risposto giusto a ' + ok + ' su ' + D.length + '. Sotto: perché alcune divisioni non finiscono e come si torna alla frazione.</p><div class="fz-azioni"><button type="button" class="fz-btn sec" id="pc-rifai">Rifai il caso</button></div></div>'; return; }
      var d = D[i], h = '<div class="tt-prog"><span>Domanda ' + (i + 1) + ' di ' + D.length + '</span></div><p class="tt-q">' + d.t + '</p>';
      if (!ris) h += '<div class="tt-sc" role="group" aria-label="Scegli la risposta">' + d.o.map(function (o) { return '<button type="button" class="fz-btn sec" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
      else h += '<p class="fz-fb ' + (ris.ok ? 'si' : 'mezzo') + '" role="status">' + (ris.ok ? 'Esatto! ' : 'Quasi: ') + d.s + '</p><div class="fz-azioni"><button type="button" class="fz-btn" id="pc-avanti">' + (i + 1 >= D.length ? 'Chiudi il caso' : 'Avanti') + '</button></div>';
      A.innerHTML = h; if (ris) A.querySelector('#pc-avanti').focus();
    }
    A.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.v !== undefined) { var g = b.dataset.v === D[i].g; if (g) ok++; disegna({ ok: g }); return; }
      if (b.id === 'pc-avanti') { i++; disegna(); var x = A.querySelector('button'); if (x) x.focus(); return; }
      if (b.id === 'pc-rifai') { i = 0; ok = 0; disegna(); }
    });
    disegna();
  })();

  /* ════════ LA DIVISIONE CHE NON FINISCE ════════ */
  (function () {
    var SD = $('dv-d'), SN = $('dv-n'), OUT = $('dv-out'), BT = $('dv-btn');
    var S = { n: 1, d: 7, k: 0, dig: [], r: 1, seen: {}, fine: false, rip: null };
    var h = ''; for (var d = 2; d <= 20; d++) h += '<option value="' + d + '">' + d + '</option>'; SD.innerHTML = h; SD.value = '7';
    function nOpz() { var d = +SD.value, s = ''; for (var n = 1; n < d; n++) s += '<option value="' + n + '">' + n + '</option>'; SN.innerHTML = s; SN.value = String(Math.min(S.n, d - 1)); }
    function ricomincia() { var n = +SN.value, d = +SD.value; S = { n: n, d: d, dig: [], r: n % d, seen: {}, fine: false, rip: null, righe: [] }; disegna(); }
    function passo() {
      if (S.fine) return;
      var r = S.r;
      if (r === 0) { S.fine = true; return; }
      if (S.seen[r] !== undefined) { S.fine = true; S.rip = S.seen[r]; return; }
      S.seen[r] = S.dig.length; var x = r * 10, c = Math.floor(x / S.d), nr = x % S.d;
      S.righe.push({ x: x, c: c, r: nr, da: r }); S.dig.push(c); S.r = nr;
      if (nr === 0) S.fine = true; else if (S.seen[nr] !== undefined) { S.fine = true; S.rip = S.seen[nr]; }
    }
    function disegna() {
      var dd = S.dig.join(''), vista = '0,' + (S.rip !== null ? dd.slice(0, S.rip) + '(' + dd.slice(S.rip) + ')' : dd + (S.fine ? '' : '…'));
      var tab = S.righe.map(function (r, k) { var evid = S.rip !== null && k >= S.rip; return '<tr' + (evid ? ' class="dv-rip"' : '') + '><td>' + r.x + ' : ' + S.d + '</td><td>' + r.c + '</td><td>' + r.r + '</td></tr>'; }).join('');
      OUT.innerHTML = '<p class="dv-ris" aria-live="polite">' + S.n + ' : ' + S.d + ' = <strong>' + vista + '</strong></p>' + (S.righe.length ? '<table class="dv-tab"><caption class="vh">Passaggi della divisione</caption><thead><tr><th scope="col">Dividendo : divisore</th><th scope="col">Cifra</th><th scope="col">Resto</th></tr></thead><tbody>' + tab + '</tbody></table>' : '<p class="mm-p">Premi «Prossima cifra»: si porta uno zero e si divide, come in colonna.</p>') + (S.fine ? (S.rip !== null ? '<p class="fz-fb si" role="status">Il resto <strong>' + S.r + '</strong> era già comparso: da qui le cifre <strong>si ripetono per sempre</strong>. Il periodo è <strong>' + dd.slice(S.rip) + '</strong> (' + (dd.length - S.rip) + ' cifr' + (dd.length - S.rip === 1 ? 'a' : 'e') + '). Con divisore ' + S.d + ' i resti possibili sono al massimo ' + (S.d - 1) + ' (1, 2, … ' + (S.d - 1) + '): prima o poi uno si ripete.</p>' : '<p class="fz-fb si" role="status">Il resto è 0: la divisione <strong>finisce</strong>. Il decimale è finito.</p>') : '');
      BT.innerHTML = S.fine ? '<button type="button" class="fz-btn sec" data-a="r">Ricomincia</button>' : '<button type="button" class="fz-btn" data-a="p">Prossima cifra</button><button type="button" class="fz-btn sec" data-a="t">Fino in fondo</button>';
    }
    BT.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.a === 'p') passo(); else if (b.dataset.a === 't') { var g = 0; while (!S.fine && g++ < 60) passo(); } else { ricomincia(); BT.querySelector('button').focus(); return; }
      disegna(); var x = BT.querySelector('button'); if (x) x.focus();
    });
    SD.addEventListener('change', function () { nOpz(); ricomincia(); });
    SN.addEventListener('change', ricomincia);
    nOpz(); ricomincia();
  })();

  /* ════════ CHI FINISCE E CHI NO ════════ */
  (function () {
    var A = $('fn-area'), S = { n: 0, d: 0, serie: 0, best: 0, ris: false, ok: 0, tot: 0 };
    function nuovo() {
      var pool = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 30, 40, 45, 50], d = pesca(pool), n = rnd(1, d * 2 - 1);
      if (Math.random() < 0.3) { var g = pesca([2, 3, 4]); d *= g; n = rnd(1, 5) * g; }
      S.n = n; S.d = d; S.ris = false; disegna();
    }
    function disegna() {
      var h = '<p class="tt-q">La frazione ' + fr(S.n, S.d) + ' ha un decimale <strong>finito</strong> o <strong>periodico</strong>?</p><div class="tt-sc"><button type="button" class="fz-btn sec" data-v="f"' + (S.ris ? ' disabled' : '') + '>Finito</button><button type="button" class="fz-btn sec" data-v="p"' + (S.ris ? ' disabled' : '') + '>Periodico</button></div>';
      if (S.ris) {
        var rd = ridotta({ n: S.n, d: S.d }), f = finito(rd.d), x = expand(S.n, S.d);
        h += '<p class="fz-fb ' + (S.ultimoOk ? 'si' : 'no') + '" role="status">' + (S.ultimoOk ? 'Esatto! ' : 'Non proprio. ') + (rd.d !== S.d ? 'Prima riduci: ' + S.n + '/' + S.d + ' = ' + rd.n + '/' + rd.d + '. ' : '') + 'Il denominatore ' + rd.d + ' = ' + fattoriTesto(rd.d) + (f ? ': ci sono solo i fattori 2 e 5 (quelli di 10), quindi il decimale <strong>finisce</strong>: ' + S.n + ' : ' + S.d + ' = ' + testo(x) + '.' : ': c\'è un fattore diverso da 2 e 5, quindi il decimale è <strong>periodico</strong>: ' + testo(x) + '.') + '</p><div class="fz-azioni"><button type="button" class="fz-btn" id="fn-altra">Un\'altra frazione</button></div>';
      }
      h += '<p class="fz-conta">Giuste in fila: ' + S.serie + ' · record in questa visita: ' + S.best + '</p>';
      A.innerHTML = h;
    }
    A.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.id === 'fn-altra') { nuovo(); A.querySelector('[data-v]').focus(); return; }
      if (b.dataset.v && !S.ris) { var rd = ridotta({ n: S.n, d: S.d }), f = finito(rd.d); S.ultimoOk = (b.dataset.v === 'f') === f; S.serie = S.ultimoOk ? S.serie + 1 : 0; S.best = Math.max(S.best, S.serie); S.ris = true; disegna(); A.querySelector('#fn-altra').focus(); }
    });
    nuovo();
  })();

  /* ════════ LA MACCHINA DELLA GENERATRICE ════════ */
  (function () {
    var IA = $('gn-a'), IP = $('gn-p'), II = $('gn-i'), OUT = $('gn-out');
    function agg() {
      var i = II.value.replace(/\D/g, ''), a = IA.value.replace(/\D/g, ''), p = IP.value.replace(/\D/g, '');
      if (i === '') i = '0';
      if (!p) { OUT.innerHTML = '<p class="mm-p">Scrivi almeno una cifra di <strong>periodo</strong> (la parte che si ripete).</p>'; return; }
      if (i.length > 3 || a.length > 3 || p.length > 4) { OUT.innerHTML = '<p class="mm-p">Per questo gioco bastano fino a 3 cifre per la parte intera e l\'antiperiodo, 4 per il periodo.</p>'; return; }
      var x = { i: +i, a: a, p: p }, f = genera(x), r = ridotta(f), Ap = x.i + a + p, A = x.i + a, den = '9'.repeat(p.length) + '0'.repeat(a.length);
      var tutti9 = /^9+$/.test(p);
      OUT.innerHTML = '<p class="mm-p">Il numero è <strong>' + testo(x) + '</strong>.</p><ol class="gn-passi"><li>Numero fino alla fine del primo periodo, senza virgola: <strong>' + (+Ap) + '</strong>.</li><li>Numero fino all\'antiperiodo, senza virgola: <strong>' + (+A) + '</strong>.</li><li>Differenza: ' + (+Ap) + ' − ' + (+A) + ' = <strong>' + f.n + '</strong>.</li><li>Denominatore: tanti <strong>9</strong> quante le cifre del periodo (' + p.length + '), seguiti da tanti <strong>0</strong> quante le cifre dell\'antiperiodo (' + a.length + '): <strong>' + den + '</strong>.</li><li>La frazione è ' + fr(f.n, f.d) + (r.d !== f.d ? ' e, ridotta, ' + fr(r.n, r.d) : '') + (r.d === 1 ? ' = <strong>' + r.n + '</strong>' : '') + '.</li></ol>' + (tutti9 ? '<p class="fz-fb si" role="status">Con il periodo tutto di 9 la frazione è un numero intero: <strong>' + testo(x) + ' = ' + r.n + '</strong>. Il tuo 0,(9) è proprio 1!</p>' : '');
    }
    [IA, IP, II].forEach(function (e) { e.addEventListener('input', agg); });
    agg();
  })();

  /* ════════ DOMANDE E TUTOR ════════ */
  var POOL = { 1: [3, 6, 9, 11, 12, 15], 2: [3, 6, 7, 9, 11, 12, 13, 14, 15, 18, 22, 24, 30], 3: [7, 13, 14, 18, 21, 24, 28, 33, 36, 44, 45, 55, 60, 11, 12] };
  function sceltaFr(liv, vuoi) { /* vuoi: 'sem' | 'mis' | 'fin' | 'per' */
    for (var k = 0; k < 400; k++) {
      var pool = vuoi === 'fin' ? [2, 4, 5, 8, 10, 16, 20, 25, 40, 50] : POOL[liv], d = pesca(pool), n = rnd(1, d - 1);
      var g = gcd(n, d); n /= g; var dd = d / g; if (dd === 1) continue;
      var x = expand(n, dd), i = rnd(0, liv === 1 ? 0 : liv === 2 ? 2 : 9); x.i += i;
      if (vuoi === 'fin') { if (x.p) continue; return { n: n, d: dd, x: x, i: i, nn: n + i * dd, dd: dd }; }
      if (!x.p || x.a.length + x.p.length > 7) continue;
      if ((vuoi === 'sem' || vuoi === 'mis') && x.p.length > 3) continue;   /* periodi lunghi: conti troppo pesanti */
      if (vuoi === 'sem' && x.a) continue; if (vuoi === 'mis' && !x.a) continue;
      var ge = genera(x); if (PASSI.primi(gcd(ge.n, ge.d)).length > 3) continue;   /* troppe semplificazioni di fila */
      return { n: n, d: dd, x: x, i: i, nn: n + i * dd, dd: dd };
    }
    return { n: 1, d: 3, x: expand(1, 3), i: 0, nn: 1, dd: 3 };
  }
  function il(n) { return (/^(1|8\d*|11|11\d{3})$/.test(String(n)) ? 'l\'' : 'il ') + n; }   // il 7, l'8, l'11
  function nel(n) { return (/^(1|8\d*|11|11\d{3})$/.test(String(n)) ? 'nell\'' : 'nel ') + n; }
  function numI(att, aiuti, spiega, tit, testoP, lav) { return { tipo: 'num', atteso: att, titolo: tit, testo: testoP, lav: lav, verifica: function (v) { var x = T.intero(v); if (x === null) return { ok: false, msg: 'Scrivi un numero intero.' }; return { ok: x === att }; }, aiuti: aiuti, rivela: function () { return String(att); }, spiega: spiega }; }
  function perText(att, aiuti, spiega, tit, testoP, lav) {
    return { tipo: 'num', testo_libero: true, titolo: tit, testo: testoP, lav: lav, verifica: function (v) {
      var x = parse(v); if (!x) return { ok: false, msg: 'Scrivi il numero con la virgola e il periodo tra parentesi, per esempio 0,1(6).' };
      if (testo(x) === testo(att)) return { ok: true };
      var a = genera(x), b = genera(att); if (a.n * b.d === b.n * a.d) return { ok: false, msg: 'È lo stesso numero, ma scrivi il periodo più corto e l\'antiperiodo più breve possibile.' };
      return { ok: false };
    }, aiuti: aiuti, rivela: function () { return testo(att); }, spiega: spiega };
  }
  /* ── soluzioni commentate ── */
  var sp = T.sp, quanti = T.quanti;
  function fz(n, d) { return d === 1 ? String(n) : n + '/' + d; }
  /* la divisione in colonna, cifra per cifra, fino al resto 0 o a un resto già visto */
  function righe(n, d) {
    var r = n % d, visti = [], out = [];
    while (r !== 0 && visti.indexOf(r) < 0) { visti.push(r); out.push(r + '0 : ' + d + ' = ' + Math.floor(r * 10 / d) + ', resto ' + (r * 10 % d)); r = r * 10 % d; }
    return { righe: out, torna: r };
  }
  function passiDiv(n, d) {
    var x = expand(n, d), R = righe(n, d);
    return [
      sp('Dividi', 'Una frazione è una divisione: il numero sopra diviso il numero sotto.', n + ' : ' + d + ' = ' + x.i + ', resto ' + n % d),
      sp('Continua dopo la virgola', 'Aggiungi uno zero al resto e dividi di nuovo. Ogni divisione dà una cifra dopo la virgola.', R.righe.join('<br>')),
      x.p ? sp('Fermati quando un resto ritorna', 'Il resto ' + R.torna + ' c\'era già stato. Da lì in poi le cifre si ripetono sempre uguali: sono il <strong>periodo</strong>.', 'Periodo: ' + x.p)
        : sp('Fermati quando il resto è 0', 'Il resto è 0: la divisione è finita. Non c\'è periodo.', 'Cifre dopo la virgola: ' + x.a)
    ];
  }
  function solDecimale(n, d) {
    var x = expand(n, d);
    return T.spiegata(passiDiv(n, d).concat([sp('Scrivi il numero', x.p ? 'Il periodo si mette tra parentesi.' + (x.a ? ' Le cifre prima del periodo sono l\'<strong>antiperiodo</strong>: restano fuori dalle parentesi.' : '') : 'Scrivi la parte intera, la virgola e le cifre trovate.', fz(n, d) + ' = ' + testo(x))]), testo(x),
      x.p ? 'le parentesi dicono che ' + (x.p.length === 1 ? 'la cifra ' + x.p + ' si ripete' : 'le cifre ' + x.p + ' si ripetono') + ' senza fine.' : 'il resto è diventato 0, quindi il numero è esatto.', 'Che cosa significa:');
  }
  function solPeriodo(n, d) {
    var x = expand(n, d);
    return T.spiegata(passiDiv(n, d).concat([sp('Conta le cifre del periodo', 'Si contano solo le cifre che si ripetono' + (x.a ? ', non quelle che vengono prima' : '') + '.', x.p + ' → ' + quanti(x.p.length, 'cifra', 'cifre'))]), quanti(x.p.length, 'cifra', 'cifre'), fz(n, d) + ' = ' + testo(x), 'Il numero completo:');
  }
  function solFin(n, d) {
    var r = ridotta({ n: n, d: d }), g = gcd(n, d), f = finito(r.d), x = expand(n, d);
    var altri = fattori(r.d).filter(function (p, i, L) { return p !== 2 && p !== 5 && L.indexOf(p) === i; }), soli = r.d % 10 === 0 ? 'Ci sono solo 2 e 5' : r.d % 5 === 0 ? 'C\'è solo il 5' : 'C\'è solo il 2';
    return T.spiegata([
      g > 1 ? sp('Riduci la frazione', 'Si riduce prima di guardare il denominatore. ' + PASSI.COME, PASSI.righe(n, d)) : sp('Controlla la frazione', 'La frazione è già ridotta ai minimi termini: non si può semplificare.', fz(n, d)),
      sp('Scomponi il denominatore', fattori(r.d).length > 1 ? 'Scrivi ' + r.d + ' come prodotto di numeri primi.' : r.d + ' è già un numero primo: non si scompone.', fattori(r.d).length > 1 ? r.d + ' = ' + fattoriTesto(r.d) : String(r.d)),
      sp('Guarda quali numeri primi ci sono', f ? soli + '. Il 2 e il 5 sono i numeri primi che formano il 10: per questo la divisione finisce.' : 'C\'è anche ' + altri.join(' e ') + ', che non è né 2 né 5: la divisione non finisce mai.', f ? soli.replace('C\'è ', '').replace('Ci sono ', '') + ' → finito' : 'anche ' + altri.join(' e ') + ' → periodico')
    ], f ? 'finito' : 'periodico', n + ' : ' + d + ' = ' + testo(x), 'Prova con la divisione:');
  }
  function solGen(x) {
    var A = x.i + x.a, Ap = A + x.p, f = genera(x), r = ridotta(f), g = gcd(f.n, f.d), L = [];
    function nota(s) { return /^0+\d/.test(s) ? s + ' → ' + (+s) + ' (gli zeri davanti non contano)' : s; }
    L.push(sp('Scrivi tutte le cifre', 'Prendi il numero fino alla fine del periodo. Togli la virgola e le parentesi.', testo(x) + ' → ' + nota(Ap)));
    L.push(sp('Scrivi le cifre che non si ripetono', 'Prendi solo quello che viene <strong>prima</strong> del periodo' + (x.a ? ': la parte intera e l\'antiperiodo, senza virgola.' : '. Qui c\'è solo la parte intera.'), nota(A)));
    L.push(sp('Trova il numeratore', 'Sottrai il secondo numero dal primo.', (+Ap) + ' − ' + (+A) + ' = ' + f.n));
    L.push(sp('Trova il denominatore', 'Metti un 9 per ogni cifra del periodo. Il periodo ha ' + quanti(x.p.length, 'cifra', 'cifre') + '.' + (x.a ? ' Poi metti uno 0 per ogni cifra dell\'antiperiodo. L\'antiperiodo ha ' + quanti(x.a.length, 'cifra', 'cifre') + '.' : ' Non c\'è antiperiodo, quindi niente zeri.'), String(f.d)));
    L.push(g > 1 ? sp('Riduci la frazione', PASSI.COME, PASSI.righe(f.n, f.d)) : sp('Controlla la frazione', 'Non si può semplificare: è già ridotta ai minimi termini.', f.n + '/' + f.d));
    return T.spiegata(L, fz(r.n, r.d), r.n + ' : ' + r.d + ' = ' + testo(x), 'Prova con la divisione:');
  }
  var Gen = {};
  Gen.fin = function (liv) {
    var s = Math.random() < 0.5 ? sceltaFr(liv, 'fin') : sceltaFr(liv, 'per'), n = s.n, d = s.d, mult = pesca([1, 1, 2, 3]); n *= mult; d *= mult;
    var rd = ridotta({ n: n, d: d }), f = finito(rd.d), x = expand(n, d);
    var q = Q.scelta(f ? 'f' : 'p', [['f', 'Finito'], ['p', 'Periodico']], { html: '<p class="tt-q">Se dividi, ' + fr(n, d) + ' diventa un numero con la virgola <strong>finito</strong> o <strong>periodico</strong>?</p>', aiuti: ['Riduci prima la frazione ai minimi termini.', 'Scomponi il denominatore in numeri primi. Se ci sono solo 2 e 5, è finito. Altrimenti è periodico.'] });
    q.verifica = function (v) { return { ok: v === (f ? 'f' : 'p'), msg: 'Non ancora. Il denominatore della frazione ridotta è ' + rd.d + ': quali numeri primi contiene?' }; };
    q.rivela = function () { return f ? 'finito: ' + testo(x) : 'periodico: ' + testo(x); };
    q.soluzione = function () { return solFin(n, d); };
    return q;
  };
  Gen.periodo = function (liv) {
    var s = sceltaFr(liv, 'per'), x = s.x;
    var q = Q.num(x.p.length, { html: '<p class="tt-q">Trasforma ' + fr(s.nn, s.dd) + ' in numero con la virgola: fai la divisione. Quante cifre ha il <strong>periodo</strong>, cioè la parte che si ripete?</p>', aiuti: ['Fai la divisione in colonna. Quando un resto ritorna, le cifre ricominciano da capo.', 'I resti, nell\'ordine: ' + resti(s.nn % s.dd, s.dd).lista.join(', ') + '…'], formato: 'Scrivi quante cifre ha il periodo.' });
    q.rivela = function () { return x.p.length + ' (il periodo è ' + x.p + ')'; };
    q.soluzione = function () { return solPeriodo(s.nn, s.dd); };
    q.guida = function () { T.menuGuida('dec'); TU.avvia(function () { return defDec(s.nn, s.dd); }, $('metodo')); };
    return q;
  };
  function cifreI(s, aiuti, spiega, tit, testoP, lav) { /* una fila di cifre: gli zeri davanti si possono anche omettere */
    return Object.assign(numI(+s, aiuti, spiega, tit, testoP, lav), { rivela: function () { return s; } });
  }
  function defDec(nn, dd) {
    var x = expand(nn, dd), per = !!x.p, a = x.a, p = x.p, R = righe(nn, dd), int = Math.floor(nn / dd), r0 = nn % dd;
    var altri = fattori(dd).filter(function (k, i, L) { return k !== 2 && k !== 5 && L.indexOf(k) === i; });
    /* le cifre dopo la virgola, una alla volta */
    var cifre = [], visti = [], res = r0;
    R.righe.forEach(function (riga, k) {
      var r1 = res, z = r1 * 10, c = Math.floor(z / dd), r2 = z % dd, prima = visti.concat([r1]); visti = prima; res = r2;
      cifre.push(PASSI.num({ att: c, tit: 'La ' + (k + 1) + 'ª cifra dopo la virgola', testo: 'Il resto è ' + r1 + '. Aggiungi uno zero: diventa ' + z + '. Quante volte ' + il(dd) + ' sta ' + nel(z) + '?',
        aiuti: [z < dd ? 'Nemmeno una volta: ' + z + ' è più piccolo di ' + dd + '. Si scrive 0.' : dd + ' × ' + c + ' = ' + dd * c + '. ' + dd + ' × ' + (c + 1) + ' = ' + dd * (c + 1) + '. Quale non supera ' + z + '?'],
        msg: function (v) { return v * dd > z ? dd + ' × ' + v + ' = ' + v * dd + ': è più di ' + z + '. Prova un numero più piccolo.' : v < 0 ? 'Scrivi un numero da 0 a 9.' : dd + ' × ' + v + ' = ' + v * dd + ': ci sta ancora. Prova un numero più grande.'; },
        spiega: 'La cifra è ' + c + '. ' + dd + ' × ' + c + ' = ' + dd * c + ' e ' + z + ' − ' + dd * c + ' = ' + r2 + ': il nuovo resto è ' + r2 + '. ' + (r2 === 0 ? 'La divisione è finita.' : prima.indexOf(r2) >= 0 ? 'Il resto ' + r2 + ' c\'era già: ci si ferma qui.' : 'Si continua.'), lav: riga }));
    });
    if (per) cifre.push(cifreI(p, ['Cerca nell\'elenco la riga che comincia con ' + R.torna + '0: le cifre si ripetono da lì in poi.', 'Le cifre trovate sono, in ordine: ' + (a + p).split('').join(', ') + '.' + (a ? ' ' + (a.length === 1 ? 'La prima viene' : 'Le prime ' + a.length + ' vengono') + ' prima di quella riga, quindi non si ' + (a.length === 1 ? 'ripete.' : 'ripetono.') : ' La riga è la prima: si ripetono tutte.')], 'Il periodo è <strong>' + p + '</strong>.', 'Il periodo', 'Il resto ' + R.torna + ' è tornato. Da dove era comparso la prima volta, le cifre si ripetono sempre uguali. Quali cifre si ripetono?', 'Periodo: ' + p));
    if (per) cifre[cifre.length - 1].ctx = '<p class="ri-conto">' + R.righe.join('<br>') + '</p>';
    return { testata: '<p class="tt-q">Scrivi con la virgola la frazione ' + fr(nn, dd) + '.</p>', passi: [
      PASSI.scomponi(dd, { testo: fattoriTesto(dd) }),
      { tipo: 'scelta', titolo: 'La divisione finisce?', testo: 'Guarda la scomposizione di ' + dd + '. Ci sono solo il 2 e il 5, oppure c\'è anche un altro numero primo?', opzioni: [['f', 'Solo 2 e 5'], ['p', 'C\'è anche un altro numero']], ctx: '<p class="ri-conto">' + dd + ' = ' + fattoriTesto(dd) + '</p>',
        verifica: function (v) { return v === (per ? 'p' : 'f') ? { ok: true } : { ok: false, msg: per ? 'Guarda bene: c\'è ' + altri.join(' e ') + ', che non è né 2 né 5.' : 'Guarda bene: ' + dd + ' = ' + fattoriTesto(dd) + '. Non ci sono altri numeri oltre al 2 e al 5.' }; },
        aiuti: ['Leggi uno alla volta i numeri dopo il segno =. Va bene anche se c\'è solo il 2, o solo il 5.'], rivela: function () { return per ? 'che c\'è anche ' + altri.join(' e ') : 'che ci sono solo 2 e 5'; }, spiega: per ? 'C\'è ' + altri.join(' e ') + ': la divisione ' + nn + ' : ' + dd + ' non finisce mai, e nasce un periodo.' : 'Il 2 e il 5 formano il 10: per questo la divisione ' + nn + ' : ' + dd + ' finisce.' },
      numI(int, ['Quante volte ' + il(dd) + ' sta ' + nel(nn) + '?' + (int === 0 ? ' Nemmeno una: ' + nn + ' è più piccolo di ' + dd + '.' : '')], nn + ' : ' + dd + ' = ' + int + ' con resto ' + r0 + '.', 'La parte intera', 'Comincia la divisione ' + nn + ' : ' + dd + '. Qual è la parte intera, cioè il numero prima della virgola?', nn + ' : ' + dd + ' = ' + int + ', resto ' + r0),
      perText(x, [per ? 'Scrivi: parte intera, virgola' + (a ? ', le cifre che non si ripetono (' + a + ')' : '') + ', poi il periodo tra parentesi.' : 'Scrivi: parte intera, virgola, cifre trovate.'], nn + '/' + dd + ' = <strong>' + testo(x) + '</strong>.', 'Scrivi il numero', per ? 'Adesso scrivi il numero completo. Metti il periodo tra parentesi, come in 0,1(6).' + (a ? ' Attenzione: ' + (a.length === 1 ? 'la cifra ' + a + ' non si ripete e resta' : 'le cifre ' + a + ' non si ripetono e restano') + ' fuori dalle parentesi.' : '') : 'Adesso scrivi il numero completo, con la virgola.')
    ].reduce(function (L, p, i, T0) { return L.concat(i === T0.length - 1 ? cifre : [], [p]); }, []), fine: '<p class="tt-q">' + nn + '/' + dd + ' = ' + testo(x) + '</p><p class="mm-p">' + (per ? 'Quando un resto ritorna, le cifre ricominciano da capo: nasce il periodo.' : 'Quando il resto è 0, la divisione è finita.') + '</p>' };
  }
  function defGen(x) { /* periodico → frazione */
    var A = x.i + x.a, Ap = x.i + x.a + x.p, f = genera(x), r = ridotta(f), passi = [], np = x.p.length, na = x.a.length;
    passi.push(numI(+Ap, ['Il periodo si scrive una volta sola.', 'Togli la virgola e le parentesi da ' + testo(x) + (/^0/.test(Ap) ? '. Gli zeri davanti non contano.' : '.')], 'Da ' + testo(x) + ' si ottiene <strong>' + (+Ap) + '</strong>.', 'Tutte le cifre', 'Scrivi tutte le cifre di ' + testo(x) + ' in fila, senza virgola e senza parentesi. Quale numero ottieni?', 'Tutte le cifre: ' + (+Ap)));
    passi.push(numI(+A, [na ? 'Copri con un dito il periodo, cioè le cifre tra parentesi. Che cosa resta?' : 'Prima del periodo c\'è solo la parte intera, cioè il numero prima della virgola.'], 'Prima del periodo c\'è <strong>' + (+A) + '</strong>.', 'Le cifre prima del periodo', 'Ora scrivi solo le cifre che vengono prima del periodo, senza virgola. Quale numero ottieni?', 'Prima del periodo: ' + (+A)));
    passi.push(numI(f.n, ['Dal primo numero togli il secondo: ' + (+Ap) + ' − ' + (+A) + '.'], (+Ap) + ' − ' + (+A) + ' = <strong>' + f.n + '</strong>. È il numeratore.', 'Il numeratore', 'Per trovare il numeratore si sottraggono i due numeri. Quanto fa ' + (+Ap) + ' − ' + (+A) + '?', 'Numeratore: ' + (+Ap) + ' − ' + (+A) + ' = ' + f.n));
    passi.push(PASSI.num({ att: np, tit: 'Quante cifre ha il periodo?', testo: 'Ora il denominatore. In ' + testo(x) + ' quante cifre ci sono dentro le parentesi?', aiuti: ['Dentro le parentesi c\'è ' + x.p + '. Conta le sue cifre.'], spiega: 'Il periodo ha ' + quanti(np, 'cifra', 'cifre') + ': nel denominatore ci ' + (np === 1 ? 'va 1 nove.' : 'vanno ' + np + ' nove.') }));
    passi.push(PASSI.num({ att: na, tit: 'Quante cifre ci sono prima del periodo?', testo: 'In ' + testo(x) + ' quante cifre ci sono tra la virgola e le parentesi? Se non ce ne sono, scrivi 0.', aiuti: [na ? 'Tra la virgola e la parentesi c\'è ' + x.a + '. Conta le sue cifre.' : 'Subito dopo la virgola si apre la parentesi: in mezzo non c\'è niente.'], spiega: na ? (na === 1 ? 'C\'è 1 cifra: dopo i nove va 1 zero.' : 'Ci sono ' + na + ' cifre: dopo i nove vanno ' + na + ' zeri.') : 'Non ce ne sono: dopo i nove non si mettono zeri.' }));
    passi.push(numI(f.d, ['Scrivi ' + quanti(np, 'nove', 'nove') + (na ? ', poi ' + quanti(na, 'zero', 'zeri') + ', tutto attaccato.' : ', senza zeri.')], 'Il denominatore è <strong>' + f.d + '</strong>. La frazione è ' + f.n + '/' + f.d + '.', 'Il denominatore', 'Metti in fila ' + quanti(np, 'nove', 'nove') + (na ? ' e poi ' + quanti(na, 'zero', 'zeri') : '') + '. Quale numero ottieni?', fr(f.n, f.d)));
    passi = passi.concat(PASSI.semplifica(f.n, f.d));
    return { testata: '<p class="tt-q">Trova la frazione che genera <strong>' + testo(x) + '</strong> (si chiama <strong>frazione generatrice</strong>).</p>', passi: passi, fine: '<p class="tt-q">' + testo(x) + ' = ' + fz(r.n, r.d) + '</p><p class="mm-p">Numeratore: tutte le cifre meno quelle prima del periodo. Denominatore: un 9 per ogni cifra del periodo, poi uno 0 per ogni cifra dell\'antiperiodo.</p>' };
  }
  function gGen(vuoi, liv) {
    var s = sceltaFr(liv, vuoi), x = s.x, r = ridotta(genera(x)), q = Q.frac(r.n, r.d, { html: '<p class="tt-q">Trova la frazione generatrice di <strong>' + testo(x) + '</strong>' + (vuoi === 'sem' ? ' (periodo semplice)' : ' (periodo misto)') + '. Scrivila ridotta ai minimi termini.</p>', aiuti: ['Numeratore: scrivi tutte le cifre in fila e togli il numero che viene prima del periodo.', 'Denominatore: un 9 per ogni cifra del periodo, poi uno 0 per ogni cifra dell\'antiperiodo.'] });
    q.rivela = function () { return r.d === 1 ? String(r.n) : r.n + '/' + r.d; };
    var def = function () { return defGen(x); }; q.def = def; q.guida = function () { T.menuGuida(vuoi); TU.avvia(def, $('metodo')); }; q.x = x; q.soluzione = function () { return solGen(x); }; return q;
  }
  Gen.sem = function (liv) { return gGen('sem', liv); };
  Gen.mis = function (liv) { return gGen('mis', liv); };
  /* per decimale serve nn/dd nel def: rigenero con closure */
  Gen.decimale = (function () {
    return function (liv) {
      var s = Math.random() < 0.25 ? sceltaFr(liv, 'fin') : sceltaFr(liv, 'per'), x = s.x, nn = s.nn, dd = s.dd;
      var rs = resti(nn % dd, dd);
      var q = Q.dec('0', { html: '<p class="tt-q">Scrivi con la virgola la frazione ' + fr(nn, dd) + '.</p>', aiuti: ['Dividi ' + nn + ' per ' + dd + '. Fermati quando il resto è 0 oppure quando un resto ritorna.', 'I resti sono, in ordine: ' + rs.lista.join(', ') + (rs.ripete !== null ? '. Poi ritorna ' + rs.ripete + '.' : '. Poi il resto è 0.')], formato: 'Se è periodico, metti il periodo tra parentesi: 0,1(6).' });
      q.verifica = function (v) { var y = parse(v); if (!y) return { ok: false, msg: 'Scrivi il numero con la virgola e, se serve, il periodo tra parentesi: 0,1(6).' }; if (testo(y) === testo(x)) return { ok: true }; var a = genera(y), b = genera(x); if (a.n * b.d === b.n * a.d) return { ok: false, quasi: true, msg: 'È lo stesso numero, ma scrivi il periodo più corto e l\'antiperiodo più breve possibile.' }; return { ok: false }; };
      q.rivela = function () { return testo(x); };
      var def = function () { return defDec(nn, dd); }; q.def = def; q.guida = function () { T.menuGuida('dec'); TU.avvia(def, $('metodo')); }; q.soluzione = function () { return solDecimale(nn, dd); }; return q;
    };
  })();
  Gen.dec = Gen.decimale;
  var NOMI_TIPI = ['fin', 'periodo', 'decimale', 'sem', 'mis'];

  /* tutor: due tipi di percorso */
  var TU = TUTOR.crea($('tt-area'), { altro: function () { nuovoTutor(); }, allenati: URL + '#allenati' });
  function nuovoTutor() {
    var t = $('tu-tipo').value, liv = +$('tu-liv').value, q;
    if (t === 'dec') q = Gen.decimale(liv); else q = Gen[t](liv);
    TU.avvia(q.def);
  }
  $('tu-nuovo').addEventListener('click', nuovoTutor);
  ['tu-tipo', 'tu-liv'].forEach(function (id) { $(id).addEventListener('change', nuovoTutor); });
  nuovoTutor();

  /* ════════ ALLENATI ════════ */
  T.allenati({ area: 'ex-area', conta: 'ex-conta', cambia: ['ex-tipo', 'ex-liv'], spiega: true,
    genera: function () { var t = $('ex-tipo').value; if (t === 'tutto') t = pesca(NOMI_TIPI); var q = Gen[t](+$('ex-liv').value); q.et = 'Esercizio'; if (!q.guida && q.def) q.guida = function () { TU.avvia(q.def, $('metodo')); }; return q; },
    guida: function (q) { if (q.guida) q.guida(); } });
  T.scheda({ titolo: 'Dal decimale alla frazione', spiega: true, genera: function (t, l) { if (t === 'tutto') t = pesca(NOMI_TIPI); return Gen[t](l); } });

  /* ════════ IL SERVIZIO ════════ */
  var COM = [['fin', 1], ['periodo', 1], ['decimale', 2], ['sem', 2], ['mis', 3], ['mis', 3]];
  var CTX = ['Il tavolo 3 ordina:', 'Dalla cucina chiedono:', 'Il cassiere deve controllare:', 'Il magazziniere segnala:', 'Il pasticciere chiede:', 'L\'ordine speciale dello chef:'];
  T.servizio({ area: 'sv-area', chiave: ID, livelli: [0, 1, 2, 3, 4, 5], tempoMax: 90,
    genera: function (l, i) { var q = Gen[COM[i][0]](COM[i][1]); q.intro = CTX[i]; return q; } });

  /* ════════ MISSIONE ════════ */
  function mf(intro, n, d, hint, dopo) { var q = Q.frac(n, d, { hint: hint, dopo: dopo }); q.intro = intro; return q; }
  function mt(intro, att, hint, dopo) { var q = Q.dec('0', { hint: hint, dopo: dopo, formato: 'Periodo tra parentesi, per esempio 0,1(6).' }); q.verifica = function (v) { var y = parse(v); if (!y) return { ok: false, msg: 'Scrivi il numero con la virgola e il periodo tra parentesi, per esempio 0,1(6).' }; return { ok: testo(y) === att }; }; q.intro = intro; return q; }
  var MI = [
    T.con(mt('Dividi <strong>1 torta in 6 fette uguali</strong> e ne prendi una: è 1/6 di torta. Scrivi 1/6 con la virgola e metti il periodo tra parentesi.', '0,1(6)', 'Dividi 1 : 6. Quando un resto ritorna, le cifre si ripetono.', '1/6 = 0,1(6): il 6 si ripete.'), [
      ['Dividi', 'Una frazione è una divisione: il numero sopra diviso il numero sotto.', '1 : 6 = 0, resto 1'],
      ['Continua dopo la virgola', 'Aggiungi uno zero al resto e dividi di nuovo.', '10 : 6 = 1, resto 4<br>40 : 6 = 6, resto 4'],
      ['Fermati quando un resto ritorna', 'Il resto 4 è ritornato: da qui in poi esce sempre 6. Il 6 è il periodo.', 'Periodo: 6'],
      ['Scrivi il numero', 'La cifra 1 non si ripete e resta fuori dalle parentesi. Il 6 si ripete e va tra parentesi.', '1/6 = 0,1(6)']], '0,1(6)', 'le cifre sono 0,16666… e il 6 non finisce mai.', 'Che cosa significa:'),
    con2(mf('Una ricetta usa <strong>0,(36)</strong> kg di cioccolato. Scrivi questo numero come frazione ridotta ai minimi termini.', 4, 11, 'Il periodo ha due cifre: il denominatore è 99.', '0,(36) = 36/99 = 4/11.'), '0,(36)'),
    con2(mf('Un dolce cuoce per <strong>0,5(3)</strong> ore. Scrivi questo numero come frazione ridotta ai minimi termini.', 8, 15, 'Numeratore: 53 − 5. Denominatore: un 9 e uno 0.', '0,5(3) = 48/90 = 8/15.'), '0,5(3)'),
    con2(mf('Per una crema servono <strong>1,(6)</strong> litri di latte. Scrivi questo numero come frazione ridotta ai minimi termini. Il numeratore può essere più grande del denominatore.', 5, 3, 'Numeratore: 16 − 1. Denominatore: un 9.', '1,(6) = 15/9 = 5/3.'), '1,(6)'),
    con2(mf('La calcolatrice mostra <strong>0,(9)</strong>. Trasformalo in frazione e riducila: quale numero ottieni? Se è un numero intero, lascia vuoto il denominatore.', 1, 1, 'La frazione è 9/9. Quanto fa 9 : 9?', '0,(9) = 9/9 = 1: è lo stesso numero, scritto in un altro modo.'), '0,(9)', '3 × 0,(3) si scrive 0,(9). Ma 3 volte un terzo fa 1. Quindi 0,(9) e 1 sono lo stesso numero.')
  ];
  function con2(q, s, prova) { q.soluzione = function () { var h = solGen(parse(s)); return prova ? h.replace(/<p class="mm-p"><strong>Prova con la divisione:<\/strong>[^<]*<\/p>/, '<p class="mm-p"><strong>Un\'altra prova:</strong> ' + prova + '</p>') : h; }; return q; }
  T.missione({ area: 'mi-area', id: ID, titolo: 'Dal decimale alla frazione', icona: '🔁', items: MI, spiega: true, rip: [
    { d: 'Scrivi 1/3 come numero decimale.', r: '0,(3)', s: '1 : 3 dà sempre resto 1: il 3 si ripete.' },
    { d: 'Il decimale di 3/8 è finito o periodico?', r: 'Finito', s: '8 = 2 · 2 · 2: solo fattori 2, quindi finito (0,375).' },
    { d: 'Frazione generatrice di 0,(6).', r: '2/3', s: '6/9 = 2/3.' }
  ], url: URL });

  if (window.RIPASSO) RIPASSO.invito($('mt-ripasso'), 'mate-' + ID);
  if (window.PERCORSO) PERCORSO.vicine($('mt-tappe-nav'), ID);
  window.PERIODICI = { Gen: Gen, MI: MI, defGen: defGen, defDec: defDec, expand: expand, genera: genera, testo: testo, parse: parse, NOMI_TIPI: NOMI_TIPI, finito: finito, ridotta: ridotta };
})();
