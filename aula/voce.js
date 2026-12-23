/* ════════════════════════════════════════════════════════════
   AULA · La voce che legge (sintesi vocale del dispositivo)
   - legge un pezzo di pagina evidenziando la frase e, dove il dispositivo lo permette, la parola;
   - in italiano legge anche le espressioni come le direbbe un insegnante:
     «due terzi più un quarto», «tre ics al quadrato», «aperta parentesi…», le frazioni in MathML;
   - nelle pagine di Matematica mette un pulsante «Ascolta» accanto a esercizi, passaggi e regole;
   - con il supporto «Tocca un testo e ascoltalo» (sup-vo) legge il paragrafo toccato.
   Usa SOLO le voci installate sul dispositivo (localService): mai le voci «in rete», che manderebbero
   il testo a un servizio esterno. Se manca una voce locale, lo dice e non legge. Il sito non invia e non salva niente.
   window.VOCE: leggi(el), dici(testo, {lang, btn, el, rate, fine}), leggiSelezione(), ferma(), parla(el) → testo parlato (per le prove)
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.VOCE) return;
  var S = window.speechSynthesis, doc = document.documentElement;

  /* ───────── dal segno alla parola ───────── */
  var LETTERE = { a: 'a', b: 'bi', c: 'ci', d: 'di', e: 'e', f: 'effe', g: 'gi', h: 'acca', i: 'i', j: 'i lunga', k: 'cappa', l: 'elle', m: 'emme', n: 'enne', o: 'o', p: 'pi', q: 'cu', r: 'erre', s: 'esse', t: 'ti', u: 'u', v: 'vu', w: 'doppia vu', x: 'ics', y: 'ipsilon', z: 'zeta' };
  var DEN = { 2: 'mezz', 3: 'terz', 4: 'quart', 5: 'quint', 6: 'sest', 7: 'settim', 8: 'ottav', 9: 'non', 10: 'decim' };
  var ESP = { 0: 'alla zero', 1: 'alla prima', 2: 'al quadrato', 3: 'al cubo', 4: 'alla quarta', 5: 'alla quinta', 6: 'alla sesta', 7: 'alla settima', 8: 'all\'ottava', 9: 'alla nona', 10: 'alla decima', 11: 'all\'undicesima', 12: 'alla dodicesima' };
  var SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', 'ⁿ': 'n' };
  var VULG = { '½': [1, 2], '⅓': [1, 3], '⅔': [2, 3], '¼': [1, 4], '¾': [3, 4], '⅕': [1, 5], '⅖': [2, 5], '⅗': [3, 5], '⅘': [4, 5], '⅙': [1, 6], '⅚': [5, 6], '⅛': [1, 8], '⅜': [3, 8], '⅝': [5, 8], '⅞': [7, 8] };
  var UNITA = { kg: ['chilo', 'chili'], g: ['grammo', 'grammi'], hg: ['etto', 'etti'], l: ['litro', 'litri'], dl: ['decilitro', 'decilitri'], cl: ['centilitro', 'centilitri'], ml: ['millilitro', 'millilitri'], cm: ['centimetro', 'centimetri'], mm: ['millimetro', 'millimetri'], km: ['chilometro', 'chilometri'], min: ['minuto', 'minuti'] };
  var SIGLE = { MCD: 'emme ci di', mcd: 'emme ci di', mcm: 'emme ci emme', 'm.c.m.': 'emme ci emme', 'M.C.D.': 'emme ci di', LIM: 'lim', DSA: 'di esse a', PDP: 'pi di pi', PEI: 'pei' };
  var VOCALI = { a: 1, e: 1, i: 1, o: 1 };
  var OPS = '+−-=·×÷:^≠<>≤≥≈±';

  function frazione(n, d) {
    n = +n; d = +d;
    var meno = (n < 0) !== (d < 0), a = Math.abs(n), b = Math.abs(d);
    if (DEN[b] && a <= 20) return (meno ? 'meno ' : '') + (a === 1 ? 'un' : a) + ' ' + DEN[b] + (a === 1 ? 'o' : 'i');
    return (meno ? 'meno ' : '') + a + ' fratto ' + b;
  }
  function potenza(e) {
    e = String(e).trim();
    if (/^-?\d+$/.test(e)) { var k = +e; if (k >= 0 && ESP[k]) return ESP[k]; return k < 0 ? 'alla meno ' + (-k) : 'elevato alla ' + k; }
    if (/^[a-z]$/.test(e)) return 'alla ' + LETTERE[e];
    return 'elevato a ' + e;
  }
  function lettere(w) { return w.split('').map(function (c) { return LETTERE[c] || c; }).join(' '); }
  function numero(t) { t = t.trim(); return /^[−-]/.test(t) ? 'meno ' + t.slice(1) : t; }

  /* ───────── MathML ───────── */
  var OPM = { '+': 'più', '−': 'meno', '-': 'meno', '=': 'uguale', '·': 'per', '×': 'per', '⋅': 'per', '*': 'per', ':': 'diviso', '÷': 'diviso', '/': 'fratto', '(': 'aperta parentesi', ')': 'chiusa parentesi', '[': 'aperta quadra', ']': 'chiusa quadra', '{': 'aperta graffa', '}': 'chiusa graffa', '≠': 'diverso da', '<': 'minore di', '>': 'maggiore di', '≤': 'minore o uguale a', '≥': 'maggiore o uguale a', '≈': 'circa', '±': 'più o meno', '→': 'diventa', '…': ',', '?': 'quanto', '%': 'per cento', ',': ',', '.': ',' };
  function semplice(n) {
    if (!n) return false;
    if (n.localName === 'mn') return /^\d+$/.test(n.textContent.trim());
    if (n.localName === 'mrow' && n.children.length === 2 && n.children[0].localName === 'mo' && /^[−-]$/.test(n.children[0].textContent.trim())) return semplice(n.children[1]);
    if (n.localName === 'mrow' && n.children.length === 1) return semplice(n.children[0]);
    return false;
  }
  function breve(n) { return n && ((n.localName === 'mn') || (n.localName === 'mi' && n.textContent.trim().length === 1) || (n.localName === 'mrow' && n.children.length === 1 && breve(n.children[0]))); }
  function valore(n) { var t = n.textContent.replace(/\s/g, ''); return +t.replace('−', '-'); }
  function mathParla(n) {
    var tag = n.localName, k = n.children, t;
    switch (tag) {
      case 'mn': return numero(n.textContent);
      case 'mi': t = n.textContent.trim(); return t.length === 1 && LETTERE[t] ? LETTERE[t] : t === 'π' ? 'pi greco' : t;
      case 'mo': t = n.textContent.trim(); return OPM.hasOwnProperty(t) ? OPM[t] : t;
      case 'mtext': return testoSemplice(n.textContent);
      case 'mspace': return ',';
      case 'mfrac':
        if (semplice(k[0]) && semplice(k[1])) return frazione(valore(k[0]), valore(k[1]));
        if (breve(k[0]) && breve(k[1])) return mathParla(k[0]) + ' fratto ' + mathParla(k[1]);
        return 'la frazione: sopra, ' + mathParla(k[0]) + '; sotto, ' + mathParla(k[1]) + ';';
      case 'msup':
        if (k[1] && k[1].localName === 'mn') return mathParla(k[0]) + ' ' + potenza(k[1].textContent);
        if (k[1] && k[1].localName === 'mi' && k[1].textContent.trim().length === 1) return mathParla(k[0]) + ' ' + potenza(k[1].textContent.trim());
        if (k[1] && k[1].children.length === 2 && /^[−-]$/.test(k[1].children[0].textContent.trim()) && breve(k[1].children[1])) return mathParla(k[0]) + ' alla meno ' + mathParla(k[1].children[1]);
        return mathParla(k[0]) + ' elevato a ' + mathParla(k[1]);
      case 'msub': return mathParla(k[0]) + ' ' + mathParla(k[1]);
      case 'msqrt': return 'radice quadrata di ' + figli(n);
      case 'mroot': return 'radice di indice ' + mathParla(k[1]) + ' di ' + mathParla(k[0]);
      case 'mtr': return figli(n) + '.';
      case 'annotation': case 'annotation-xml': return '';
      default: return k.length ? figli(n) : testoSemplice(n.textContent);
    }
  }
  function figli(n) { return Array.prototype.map.call(n.children, mathParla).filter(Boolean).join(' '); }

  /* ───────── il testo normale: parole, numeri e segni ───────── */
  var RE = /(\d+(?:[.,]\d+)*)|([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]+)|([½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])|([A-Za-zÀ-ÖØ-öø-ÿ]+(?:\.[A-Za-z]\.)*(?:['’][A-Za-zÀ-ÖØ-öø-ÿ]+)*)|(\s+)|([\s\S])/g;
  function tokenizza(s) {
    var l = [], m; RE.lastIndex = 0;
    while ((m = RE.exec(s))) {
      var k = m[1] ? 'num' : m[2] ? 'sup' : m[3] ? 'vul' : m[4] ? 'w' : m[5] ? 'sp' : 'c';
      l.push({ k: k, v: m[0], s: m.index, e: m.index + m[0].length });
    }
    return l;
  }
  function muto(c) { var x = c.charCodeAt(0); return (x >= 0xD800 && x <= 0xDFFF) || (x >= 0x2300 && x <= 0x23FF) || (x >= 0x2600 && x <= 0x27BF) || (x >= 0x2B00 && x <= 0x2BFF) || x === 0xFE0F || x === 0x200D || x === 0x20E3 || c === '«' || c === '»' || c === '"' || c === '*' || c === '_' || c === '|' || c === '←' || c === '↓' || c === '↑' || c === '↗' || c === '•'; }
  /* trasforma i gettoni in pezzi da dire: [{s, e, parla, segno}] (segno = va evidenziato) */
  function parlaGettoni(T, italiano, dopoSup) {
    var N = T.length, out = [], usato = {}, vari = {};
    function pns(i) { for (var j = i - 1; j >= 0; j--) if (T[j].k !== 'sp') return T[j]; return null; }
    function nns(i) { for (var j = i + 1; j < N; j++) if (T[j].k !== 'sp') return T[j]; return null; }
    function isOp(t) { return t && t.k === 'c' && OPS.indexOf(t.v) >= 0; }
    function variabile(i) {
      var t = T[i], w = t.v, p = T[i - 1], n = T[i + 1], P = pns(i), Nn = nns(i);
      if (!/^[a-z]{1,4}$/.test(w)) return false;
      if (SIGLE[w]) return false;
      if ((p && (p.k === 'num' || p.k === 'sup' || (p.k === 'c' && p.v === ')'))) || (n && (n.k === 'sup' || (n.k === 'c' && n.v === '^'))) || (!n && dopoSup)) return true;
      if (w.length === 1 && /[xyz]/.test(w)) return true;
      if (w.length === 1 && !VOCALI[w]) return true;
      if (w.length > 1 && !/^[abcxyz]+$/.test(w)) return false;
      return isOp(P) || isOp(Nn) || (P && P.k === 'c' && P.v === '(' && Nn && (isOp(Nn) || (Nn.k === 'c' && Nn.v === ')'))) ;
    }
    function matematico(t) { return t && (t.k === 'num' || t.k === 'sup' || t.k === 'vul' || (t.k === 'w' && vari[t.s]) || (t.k === 'c' && /[)\]}]/.test(t.v))); }
    function dopoMat(t) { return t && (t.k === 'num' || t.k === 'vul' || (t.k === 'w' && vari[t.s]) || (t.k === 'c' && /[(\[{−-]/.test(t.v))); }
    if (italiano) T.forEach(function (t, i) { if (t.k === 'w' && variabile(i)) vari[t.s] = 1; });
    /* parentesi: si leggono solo se dentro c'è un conto */
    var par = {}, pila = [];
    if (italiano) T.forEach(function (t, i) {
      if (t.k !== 'c') return;
      if ('([{'.indexOf(t.v) >= 0) pila.push(i);
      else if (')]}'.indexOf(t.v) >= 0 && pila.length) {
        var a = pila.pop(), conto = false;
        for (var j = a + 1; j < i; j++) if (T[j].k === 'sup' || isOp(T[j]) || (T[j].k === 'w' && vari[T[j].s] && j > a + 1)) { conto = true; break; }
        if (conto) { par[a] = 1; par[i] = 1; }
      }
    });
    for (var i = 0; i < N; i++) {
      if (usato[i]) continue;
      var t = T[i], d = null, segno = true, s = t.s, e = t.e;
      if (t.k === 'sp') { out.push({ s: s, e: e, parla: ' ', segno: false }); continue; }
      if (!italiano) {
        if (t.k === 'c' && muto(t.v)) continue;
        out.push({ s: s, e: e, parla: t.v, segno: t.k !== 'c' }); continue;
      }
      if (t.k === 'num') {
        /* 3/4 → tre quarti */
        if (T[i + 1] && T[i + 1].v === '/' && T[i + 2] && T[i + 2].k === 'num' && !(T[i + 3] && T[i + 3].v === '/') && !(T[i - 1] && T[i - 1].v === '/') && /^\d+$/.test(t.v) && /^\d+$/.test(T[i + 2].v)) {
          d = frazione(t.v, T[i + 2].v); e = T[i + 2].e; usato[i + 1] = usato[i + 2] = 1;
        } else d = t.v;
      } else if (t.k === 'sup') {
        var cifre = t.v.split('').map(function (c) { return SUP[c]; }).join('');
        d = potenza(cifre);
      } else if (t.k === 'vul') d = frazione(VULG[t.v][0], VULG[t.v][1]);
      else if (t.k === 'w') {
        var pr = pns(i), sotto = T[i - 1] && T[i - 1].k === 'sp' ? T[i - 2] : T[i - 1];
        if (SIGLE[t.v]) d = SIGLE[t.v];
        else if (UNITA[t.v] && sotto && sotto.k === 'num' && !(T[i + 1] && (T[i + 1].k === 'sup' || T[i + 1].v === '^'))) d = UNITA[t.v][sotto.v === '1' ? 0 : 1];
        else if (vari[t.s]) {
          if (t.v === 'x' && pr && pr.k === 'num' && T[i - 1] && T[i - 1].k === 'sp' && nns(i) && nns(i).k === 'num' && T[i + 1] && T[i + 1].k === 'sp') d = 'per';
          else d = lettere(t.v);
        } else d = t.v;
        void pr;
      } else { /* un segno */
        var c = t.v, P = pns(i), Nn = nns(i);
        segno = false;
        if (muto(c)) continue;
        if (c === '^') {
          var j = i + 1, neg = '';
          if (T[j] && T[j].v === '(') j++;
          if (T[j] && /^[−-]$/.test(T[j].v)) { neg = '-'; j++; }
          if (T[j] && (T[j].k === 'num' || (T[j].k === 'w' && T[j].v.length === 1))) {
            d = potenza(neg + T[j].v); e = T[j].e; for (var q = i + 1; q <= j; q++) usato[q] = 1;
            if (T[j + 1] && T[j + 1].v === ')' && T[i + 1].v === '(') { usato[j + 1] = 1; e = T[j + 1].e; }
            segno = true;
          } else d = 'elevato a';
        }
        else if (c === '−') { d = 'meno'; segno = true; }
        else if (c === '-') {
          if (T[i - 1] && T[i - 1].k === 'w' && T[i + 1] && T[i + 1].k === 'w') d = ' ';
          else if ((!P || isOp(P) || matematico(P) || P.v === '(' || P.v === '[') && dopoMat(Nn)) { d = 'meno'; segno = true; }
          else d = ',';
        }
        else if (c === '+') { d = 'più'; segno = true; }
        else if (c === '·' || c === '×' || c === '÷' || c === ':') {
          if (matematico(P) && dopoMat(Nn)) { d = c === '÷' || c === ':' ? 'diviso' : 'per'; segno = true; }
          else d = c === ':' ? ':' : ',';
        }
        else if (c === '/') d = matematico(P) && dopoMat(Nn) ? 'fratto' : ' ';
        else if (c === '=' ) { d = 'uguale'; segno = true; }
        else if ('≠≤≥≈±'.indexOf(c) >= 0) { d = OPM[c]; segno = true; }
        else if (c === '<' || c === '>') d = matematico(P) && dopoMat(Nn) ? OPM[c] : ' ';
        else if (c === '→') d = dopoMat(Nn) || (Nn && Nn.k === 'sup') ? 'diventa' : ',';
        else if (c === '…') d = ',';
        else if (c === '€') d = ' euro';
        else if ('()[]{}'.indexOf(c) >= 0) { d = par[i] ? OPM[c] : ','; segno = !!par[i]; }
        else d = c;
      }
      out.push({ s: s, e: e, parla: d, segno: segno });
    }
    return out;
  }
  function testoSemplice(s) { return parlaGettoni(tokenizza(s), true).map(function (p) { return p.parla; }).join(' ').replace(/\s+/g, ' ').trim(); }

  /* ───────── raccogliere i pezzi da leggere ───────── */
  var BLOCCHI = /^(p|div|li|ul|ol|h[1-6]|td|th|tr|table|thead|tbody|dt|dd|dl|section|article|aside|header|footer|figure|figcaption|blockquote|caption|legend|fieldset|details|summary|nav|main|pre)$/;
  var SALTA = /^(script|style|noscript|template|button|input|select|textarea|form|svg|canvas|iframe|video|audio|object)$/;
  function salta(n) {
    if (SALTA.test(n.localName)) return true;
    if (n.hidden || n.getAttribute('aria-hidden') === 'true' || n.id === 'vo-barra' || n.classList.contains('vo-btn') || n.classList.contains('vh') || n.classList.contains('sr-only') || n.classList.contains('vo-no')) return true;
    var cs = getComputedStyle(n); return cs.display === 'none' || cs.visibility === 'hidden';
  }
  function lingua(el) { var l = el.closest && el.closest('[lang]'); return ((l && l.getAttribute('lang')) || doc.lang || 'it').toLowerCase(); }
  function raccogli(root, rng) {
    var C = [], cur = nuovo(), it = /^it/.test(lingua(root));
    function nuovo() { return { testo: '', pezzi: [] }; }
    function chiudi() { if (/[^\s,.;:]/.test(cur.testo)) C.push(cur); cur = nuovo(); }
    function metti(parla, dove, segno) {
      if (parla === ' ') { cur.testo += ' '; return; }
      var spazio = /^[,.;:!?)]/.test(parla) ? '' : ' ';
      var a = cur.testo.length + spazio.length;
      cur.testo += spazio + parla;
      if (segno && dove) cur.pezzi.push({ s: a, e: cur.testo.length, dove: dove });
    }
    function testoNodo(n, s0, e0) {
      var testo = n.data.slice(s0, e0); if (!/\S/.test(testo)) { cur.testo += ' '; return; }
      var dopoSup = n.nextSibling && n.nextSibling.nodeType === 1 && n.nextSibling.localName === 'sup';
      parlaGettoni(tokenizza(testo), it, dopoSup).forEach(function (p) {
        var r = null;
        if (p.segno) { r = document.createRange(); r.setStart(n, s0 + p.s); r.setEnd(n, s0 + p.e); }
        metti(p.parla, r ? { r: r } : null, p.segno);
        if (/^[.!?;]$/.test(p.parla) && cur.testo.length > 25) chiudi();
        else if (p.parla === ' ' && cur.testo.length > 230) chiudi();
      });
    }
    function visita(n) {
      if (n.nodeType === 3) {
        if (rng && !rng.intersectsNode(n)) return;
        var s0 = 0, e0 = n.data.length;
        if (rng) { if (n === rng.startContainer) s0 = rng.startOffset; if (n === rng.endContainer) e0 = rng.endOffset; }
        testoNodo(n, s0, e0); return;
      }
      if (n.nodeType !== 1 || salta(n)) return;
      if (rng && !rng.intersectsNode(n)) return;
      var tag = n.localName;
      if (n.hasAttribute('data-parla')) { metti(n.getAttribute('data-parla'), { el: n }, true); return; }
      if (tag === 'math') { metti(it ? mathParla(n) : n.textContent, { el: n }, true); return; }
      if (tag === 'sup' && it) { metti(potenza(n.textContent), { el: n }, true); return; }
      if (tag === 'img') { var alt = n.getAttribute('alt'); if (alt) metti(alt, { el: n }, true); return; }
      if (tag === 'br') { chiudi(); return; }
      var b = BLOCCHI.test(tag); if (b) chiudi();
      for (var c = n.firstChild; c; c = c.nextSibling) visita(c);
      if (b) chiudi();
    }
    visita(root); chiudi();
    return C;
  }
  function parla(el) { return raccogli(el).map(function (c) { return c.testo.replace(/\s+/g, ' ').trim(); }).join(' | '); }

  /* ───────── evidenziare ───────── */
  var HL = !!(window.CSS && CSS.highlights && window.Highlight);
  var accesi = [];
  function spegni(cls) {
    if (HL) { if (!cls || cls === 'p') CSS.highlights.delete('vo-parola'); if (!cls || cls === 'f') CSS.highlights.delete('vo-frase'); }
    accesi = accesi.filter(function (x) { if (!cls || x.c === cls) { x.el.classList.remove(x.cl); return false; } return true; });
  }
  function accendi(dove, cls) {
    if (dove.el) { var cl = cls === 'p' ? 'vo-on' : 'vo-fr'; dove.el.classList.add(cl); accesi.push({ el: dove.el, cl: cl, c: cls }); }
    return dove.r;
  }
  function frase(c) {
    spegni();
    var rr = []; c.pezzi.forEach(function (p) { var r = accendi(p.dove, 'f'); if (r) rr.push(r); });
    if (HL && rr.length) { var h = new Highlight(); rr.forEach(function (r) { h.add(r); }); CSS.highlights.set('vo-frase', h); }
  }
  function parola(c, i) {
    var p = null; for (var k = 0; k < c.pezzi.length; k++) if (c.pezzi[k].s <= i && i < c.pezzi[k].e + 1) { p = c.pezzi[k]; break; }
    spegni('p'); if (!p) return;
    var r = accendi(p.dove, 'p'); if (HL && r) CSS.highlights.set('vo-parola', new Highlight(r));
  }

  /* ───────── la voce ───────── */
  function scegliVoce(l) {
    if (!S) return null;
    var vv = S.getVoices(), base = l.slice(0, 2);
    var stessa = vv.filter(function (v) { return (v.lang || '').toLowerCase().replace('_', '-').slice(0, 2) === base; });
    if (!stessa.length) return null;
    var esatta = function (v) { return base === 'it' ? /it-it/i.test(v.lang.replace('_', '-')) : true; };
    var locali = stessa.filter(function (v) { return v.localService && esatta(v); });
    if (!locali.length) locali = stessa.filter(function (v) { return v.localService; });
    /* tra le voci del dispositivo, quelle che suonano più naturali */
    return locali.filter(function (v) { return /natural|neural|elsa|alice|federica|hazel|libby|denise|helena/i.test(v.name); })[0] || locali[0] || null;
  }
  function velocita() { return window.AULA_SUPPORTI && AULA_SUPPORTI.velocita ? AULA_SUPPORTI.velocita() : 0.92; }
  var L = null, giro = 0, barra = null;
  function ferma() {
    giro++;
    if (S) S.cancel();
    spegni();
    if (L && L.root) L.root.classList.remove('vo-letto');
    if (L && L.btn) etichetta(L.btn, false);
    if (L && L.va) L.va.classList.remove('va'); /* i pulsanti 🔊 di Lingue e Sala studio */
    L = null; mostraBarra(false);
  }
  function avanti(mio) {
    if (mio !== giro || !L) return;
    if (L.i >= L.C.length) { var fine = L.fine; ferma(); if (fine) fine(); return; }
    var c = L.C[L.i], u = new SpeechSynthesisUtterance(c.testo.replace(/\s+/g, ' ').trim());
    u.lang = L.lang === 'it' || /^it/.test(L.lang) ? 'it-IT' : L.lang;
    var v = scegliVoce(L.lang); if (!v) { manca(L.lang); ferma(); return; }
    u.voice = v;
    u.rate = L.rate || velocita();
    u.onstart = function () { if (mio === giro) frase(c); };
    u.onboundary = function (ev) { if (mio === giro && (!ev.name || ev.name === 'word')) parola(c, ev.charIndex); };
    u.onend = function () { if (mio !== giro || !L || L.pausa) return; L.i++; avanti(mio); };
    u.onerror = function (ev) { if (mio !== giro || !L || L.pausa) return; if (ev.error === 'interrupted' || ev.error === 'canceled') { ferma(); return; } /* fermata da fuori (un'altra pagina o un altro script): si chiude anche la barretta */ L.i++; avanti(mio); };
    /* frase evidenziata subito: alcuni dispositivi non mandano onstart */
    frase(c);
    S.speak(u);
  }
  /* al primo uso l'elenco delle voci può essere ancora vuoto: si aspetta (al massimo 1 secondo) */
  function conVoci(cb) {
    if (S.getVoices().length) { cb(); return; }
    var fatto = false; function via() { if (!fatto) { fatto = true; cb(); } }
    try { S.addEventListener('voiceschanged', via, { once: true }); } catch (e) {}
    setTimeout(via, 1000);
  }
  var NOMI = { it: 'italiana', en: 'inglese', fr: 'francese', es: 'spagnola', de: 'tedesca', tr: 'turca', zh: 'cinese', pt: 'portoghese', ar: 'araba', ro: 'romena' };
  function manca(l) {
    avviso('Su questo dispositivo manca una voce ' + (NOMI[l.slice(0, 2)] || 'per questa lingua') + ' installata. Si aggiunge dalle impostazioni: Windows › Ora e lingua › Voce; Android › Sintesi vocale. Le voci «in rete» non si usano, per riservatezza.');
  }
  function leggiPezzi(C, root, btn) {
    if (!S) { avviso('Questo dispositivo non sa leggere ad alta voce.'); return; }
    ferma();
    if (!C.length) { avviso('Qui non c\'è niente da leggere.'); return; }
    var lang = lingua(root);
    conVoci(function () {
      if (!scegliVoce(lang)) { manca(lang); return; }
      parti(C, root, btn, lang);
    });
  }
  function parti(C, root, btn, lang, piu) {
    L = { C: C, i: 0, root: root, btn: btn, lang: lang, pausa: false };
    if (piu) for (var k in piu) L[k] = piu[k];
    if (L.va) L.va.classList.add('va');
    if (root && root.classList) root.classList.add('vo-letto');
    if (btn) etichetta(btn, true);
    mostraBarra(true);
    avanti(giro);
  }
  function leggi(el, btn) { if (!el) return; leggiPezzi(raccogli(el), el, btn); }
  /* un testo già pronto, in qualsiasi lingua (i pulsanti 🔊 di Lingue e Sala studio):
     o = { lang: 'en-GB', btn: pulsante (prende la classe «va» mentre legge), el: blocco da segnare, rate, fine: dopo l'ultima frase } */
  function dici(testo, o) {
    o = o || {};
    if (!S) { avviso('Questo dispositivo non sa leggere ad alta voce.'); return; }
    ferma();
    var lang = String(o.lang || 'it').toLowerCase().replace('_', '-'), it = /^it/.test(lang);
    var C = String(testo || '').replace(/\s+/g, ' ').trim().split(/(?<=[.!?;])\s+/).filter(function (x) { return x.trim(); })
      .map(function (x) { return { testo: it ? testoSemplice(x) : x, pezzi: [] }; });
    if (!C.length) return;
    conVoci(function () {
      if (!scegliVoce(lang)) { manca(lang); return; }
      parti(C, o.el || null, null, lang, { rate: o.rate || 0, fine: o.fine || null, va: o.btn || null });
    });
  }
  function leggiSelezione() {
    var sel = window.getSelection && getSelection();
    if (!sel || !String(sel).trim() || !sel.rangeCount) { avviso('Prima seleziona un testo: tienilo premuto e trascina.'); return; }
    var r = sel.getRangeAt(0), base = r.commonAncestorContainer; if (base.nodeType !== 1) base = base.parentElement;
    leggiPezzi(raccogli(base, r), base, null);
  }
  function pausa() {
    if (!L) return;
    if (!L.pausa) { L.pausa = true; giro++; S.cancel(); }
    else { L.pausa = false; avanti(giro); }
    disegnaBarra();
  }

  /* ───────── la barretta mentre legge, l'avviso ───────── */
  function mostraBarra(si) {
    if (!document.body) return;
    if (!barra) {
      barra = document.createElement('div'); barra.id = 'vo-barra'; barra.setAttribute('role', 'group'); barra.setAttribute('aria-label', 'Lettura ad alta voce'); barra.hidden = true;
      barra.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-pausa')) pausa(); else ferma(); });
      document.body.appendChild(barra);
    }
    barra.hidden = !si; if (si) disegnaBarra();
  }
  function disegnaBarra() {
    if (!barra || !L) return;
    barra.innerHTML = '<span class="vo-et" aria-hidden="true">🔊</span><button type="button" data-pausa>' + (L.pausa ? '▶ Riprendi' : '⏸ Pausa') + '</button><button type="button" data-ferma>⏹ Ferma</button>';
  }
  function avviso(t) {
    var a = document.getElementById('sup-toast');
    if (!a) { a = document.createElement('div'); a.id = 'sup-toast'; a.setAttribute('role', 'status'); document.body.appendChild(a); }
    a.textContent = t; a.hidden = false; clearTimeout(avviso.t); avviso.t = setTimeout(function () { a.hidden = true; }, t.length > 80 ? 8000 : 2600);
  }

  /* ───────── i pulsanti «Ascolta» in Matematica ───────── */
  var PUNTI = '.tt-testata, .tt-card, .tt-lav, .mm-sol-passi > li, .mm-sol-fine, .fz-reg, .mm-pr, .ef-ordine, .tt-fine > .tt-q, [data-ascolta]';
  function etichetta(b, on) { b.innerHTML = on ? '<span aria-hidden="true">⏹</span> Ferma' : '<span aria-hidden="true">🔊</span> Ascolta'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  function metti() {
    Array.prototype.forEach.call(document.querySelectorAll(PUNTI), function (el) {
      if (el.closest('.no-voce') || (el.firstElementChild && el.firstElementChild.classList.contains('vo-btn'))) return;
      if (el.parentElement && el.parentElement.closest(PUNTI) && !el.matches('.mm-sol-passi > li, .mm-sol-fine')) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'vo-btn'; etichetta(b, false);
      el.insertBefore(b, el.firstChild);
    });
  }
  var inCoda = false;
  function osserva() {
    if (!S || !/\/aula\/matematica\//.test(location.pathname) || !document.body) return;
    metti();
    new MutationObserver(function () { if (inCoda) return; inCoda = true; requestAnimationFrame(function () { inCoda = false; metti(); }); })
      .observe(document.body, { childList: true, subtree: true });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.vo-btn');
    if (b) {
      e.preventDefault();
      if (L && L.btn === b) { ferma(); return; }
      leggi(b.parentElement, b); return;
    }
    /* «Tocca un testo e ascoltalo» */
    if (!doc.classList.contains('sup-vo')) return;
    if (e.target.closest('a,button,input,select,textarea,label,summary,[contenteditable],[role=button],#sup-pann,#vo-barra,nav')) return;
    if (window.getSelection && String(getSelection()).trim()) return;
    var el = e.target.closest('p,li,h1,h2,h3,h4,h5,h6,td,th,dt,dd,figcaption,blockquote,caption,legend,math,.tt-testata,.tt-ctx');
    if (!el || !document.body.contains(el)) return;
    if (el.localName === 'math') el = el.closest('p,li,td,th,dd,div') || el;
    if (L && L.root === el) { ferma(); return; }
    leggi(el, null);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && L) ferma(); });
  addEventListener('pagehide', function () { if (S) S.cancel(); });
  if (S && S.addEventListener) S.addEventListener('voiceschanged', function () {});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', osserva); else osserva();

  window.VOCE = { leggi: leggi, dici: dici, leggiSelezione: leggiSelezione, ferma: ferma, parla: parla, testo: testoSemplice, math: mathParla, attiva: function () { return !!L; } };
})();
