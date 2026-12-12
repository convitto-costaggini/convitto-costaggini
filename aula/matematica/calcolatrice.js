/* ════════════════════════════════════════════════════════════
   AULA · Matematica · la calcolatrice (strumento compensativo, legge 170/2010)
   Compare solo a chi la sceglie nel pannello «Leggi a modo tuo» (supporto «cm», classe sup-cm su <html>):
   nessuna etichetta, nessun dato raccolto. Si apre con il pulsante 🧮 e si chiude quando non serve.
   - tasti grandi, il conto si vede scritto per intero (con la virgola, ×, ÷, le potenze);
   - il risultato dice anche «con resto» nelle divisioni tra interi;
   - il nastro tiene gli ultimi conti: un tocco e il risultato torna nel conto nuovo;
   - 🔊 legge il conto con la voce dell'Aula (solo voci del dispositivo).
   Il conto si calcola con un piccolo analizzatore, senza eval. Non salva e non invia niente.
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.CALCOLATRICE) return;
  var doc = document.documentElement, E = '', nastro = [], aperta = false, lanc = null, box = null;

  /* ───── calcolo: + − × ÷ ^ e parentesi, meno davanti ───── */
  function calcola(s) {
    var t = s.match(/\d+(?:\.\d*)?|\.\d+|[-+*/^()]/g) || [], i = 0;
    var aperte = 0; t.forEach(function (x) { if (x === '(') aperte++; else if (x === ')') aperte--; });
    while (aperte-- > 0) t.push(')');
    function guarda() { return t[i]; }
    function prendi() { return t[i++]; }
    function espr() { var v = termine(); while (guarda() === '+' || guarda() === '-') { var o = prendi(), w = termine(); v = o === '+' ? v + w : v - w; } return v; }
    function termine() { var v = unario(); while (guarda() === '*' || guarda() === '/') { var o = prendi(), w = unario(); if (o === '/' && w === 0) throw new Error('zero'); v = o === '*' ? v * w : v / w; } return v; }
    function unario() { if (guarda() === '-') { prendi(); return -unario(); } if (guarda() === '+') { prendi(); return unario(); } return potenza(); }
    function potenza() { var b = primo(); if (guarda() === '^') { prendi(); var e = unario(); return Math.pow(b, e); } return b; }
    function primo() {
      var x = prendi();
      if (x === undefined) throw new Error('fine');
      if (x === '(') { var v = espr(); if (prendi() !== ')') throw new Error('par'); return v; }
      if (/^[\d.]/.test(x)) return parseFloat(x);
      throw new Error('segno');
    }
    var r = espr(); if (i < t.length) throw new Error('segno');
    if (!isFinite(r)) throw new Error('grande');
    return r;
  }
  function numero(r) {
    var x = Math.round(r * 1e8) / 1e8, circa = Math.abs(x - r) > 1e-12 ? '≈ ' : ''; if (Object.is(x, -0)) x = 0;
    var s = Math.abs(x) >= 1e15 ? x.toExponential(6) : String(x);
    var p = s.split('.'), int = p[0].replace('-', ''), gruppi = int.length > 4 ? int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : int;
    return circa + (x < 0 ? '−' : '') + gruppi + (p[1] ? ',' + p[1] : '');
  }
  /* il conto scritto come sul quaderno (HTML) e come si dice (voce) */
  function scritto(s) {
    return s.replace(/\./g, ',').replace(/\*/g, ' × ').replace(/\//g, ' ÷ ').replace(/\^(\d+)/g, '<sup>$1</sup>').replace(/(^|[(\s])-/g, '$1−').replace(/([^\s(−])-/g, '$1 − ').replace(/\+/g, ' + ') || '0';
  }
  function detto(s) {
    return s.replace(/\./g, ',').replace(/\^2(?!\d)/g, ' al quadrato').replace(/\^3(?!\d)/g, ' al cubo').replace(/\^/g, ' elevato alla ').replace(/\*/g, ' per ').replace(/\//g, ' diviso ').replace(/-/g, ' meno ').replace(/\+/g, ' più ').replace(/\(/g, ' aperta parentesi ').replace(/\)/g, ' chiusa parentesi ');
  }
  function resto(s, r) {
    var m = /^(\d+)\/(\d+)$/.exec(s); if (!m || Number.isInteger(r)) return '';
    var a = +m[1], b = +m[2]; return 'oppure ' + Math.floor(a / b) + ' con resto ' + (a % b);
  }

  /* ───── i tasti ───── */
  var TASTI = [
    ['C', 'c', 'Cancella tutto', 'fn'], ['(', '(', 'aperta parentesi', 'op'], [')', ')', 'chiusa parentesi', 'op'], ['⌫', 'b', 'cancella l\'ultimo', 'fn'],
    ['7', '7'], ['8', '8'], ['9', '9'], ['÷', '/', 'diviso', 'op'],
    ['4', '4'], ['5', '5'], ['6', '6'], ['×', '*', 'per', 'op'],
    ['1', '1'], ['2', '2'], ['3', '3'], ['−', '-', 'meno', 'op'],
    ['0', '0'], [',', '.', 'virgola', 'op'], ['x²', '^2', 'al quadrato', 'op'], ['+', '+', 'più', 'op'],
    ['xⁿ', '^', 'elevato alla', 'op'], ['🔊', 'v', 'leggi il conto', 'fn'], ['=', '=', 'uguale', 'ug']
  ];
  function tasto(k) {
    var vis = k[2] ? '<span aria-hidden="true">' + k[0] + '</span><span class="vh">' + k[2] + '</span>' : k[0];
    return '<button type="button" class="cm-t' + (k[3] ? ' cm-' + k[3] : '') + '" data-k="' + k[1] + '">' + vis + '</button>';
  }
  function costruisci() {
    if (box) return;
    lanc = document.createElement('button'); lanc.type = 'button'; lanc.id = 'cm-apri'; lanc.setAttribute('aria-expanded', 'false'); lanc.setAttribute('aria-controls', 'cm-box');
    lanc.innerHTML = '<span aria-hidden="true">🧮</span> Calcolatrice';
    box = document.createElement('section'); box.id = 'cm-box'; box.hidden = true; box.setAttribute('aria-labelledby', 'cm-tit');
    box.innerHTML = '<div class="cm-testa"><h2 id="cm-tit"><span aria-hidden="true">🧮</span> Calcolatrice</h2><button type="button" class="cm-x" data-k="x">Chiudi</button></div>' +
      '<div class="cm-schermo"><p class="cm-conto"><span class="vh">Il conto: </span><span id="cm-conto">0</span></p><p class="cm-ris" id="cm-ris" role="status"></p></div>' +
      '<div class="cm-tasti">' + TASTI.map(tasto).join('') + '</div>' +
      '<div class="cm-nastro" id="cm-nastro" hidden><p class="cm-et">I conti fatti <span>(tocca un risultato per usarlo)</span></p><ol id="cm-lista"></ol></div>';
    document.body.appendChild(lanc); document.body.appendChild(box);
    lanc.addEventListener('click', function () { apri(!aperta); });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.usa !== undefined) { scrivi(b.dataset.usa); return; }
      premi(b.dataset.k);
    });
    box.addEventListener('keydown', function (e) {
      if (e.target.closest('button') && (e.key === 'Enter' || e.key === ' ')) return; /* i tasti si premono normalmente */
      var k = e.key, m = { '*': '*', 'x': '*', 'X': '*', ':': '/', '/': '/', '+': '+', '-': '-', '(': '(', ')': ')', ',': '.', '.': '.', '^': '^', 'Enter': '=', '=': '=', 'Backspace': 'b', 'Delete': 'c' };
      if (/^\d$/.test(k)) { premi(k); e.preventDefault(); } else if (m[k]) { premi(m[k]); e.preventDefault(); } else if (k === 'Escape') { apri(false); e.preventDefault(); }
    });
    mostra();
  }
  function apri(si) {
    aperta = si; box.hidden = !si; lanc.setAttribute('aria-expanded', si ? 'true' : 'false');
    doc.classList.toggle('cm-aperta', si);
    if (si) { var p = box.querySelector('[data-k="7"]'); if (p) p.focus(); } else lanc.focus();
  }
  var fatto = false;
  function scrivi(x) { if (fatto && /^[\d.(]/.test(x)) E = ''; fatto = false; E += x; disegna(''); }
  function premi(k) {
    if (k === 'x') return apri(false);
    if (k === 'c') { E = ''; fatto = false; return disegna(''); }
    if (k === 'b') { fatto = false; E = E.slice(0, -1); return disegna(''); }
    if (k === 'v') {
      var r0 = document.getElementById('cm-ris'), sch = box.querySelector('.cm-schermo');
      sch.setAttribute('data-parla', (detto(E) || 'zero') + (r0.dataset.parla ? ', uguale ' + r0.dataset.parla : ''));
      if (window.VOCE) VOCE.leggi(sch, null); return;
    }
    if (k === '=') {
      if (!E) return;
      try {
        var r = calcola(E), n = numero(r), extra = resto(E, r);
        nastro.unshift({ e: E, r: r, n: n }); nastro = nastro.slice(0, 6);
        disegna((n.charAt(0) === '≈' ? '' : '= ') + n + (extra ? ' <small>(' + extra + ')</small>' : ''), n.replace('≈ ', 'circa ').replace('−', 'meno ').replace(/ /g, '') + (extra ? ', ' + extra : ''));
        fatto = true;
      } catch (err) {
        disegna(err.message === 'zero' ? 'Non si può dividere per zero.' : err.message === 'grande' ? 'Il numero è troppo grande.' : 'Il conto non è finito: controlla segni e parentesi.', '');
      }
      return;
    }
    if (fatto) { E = /^[-+*/^]/.test(k) ? String(Math.round(nastro[0].r * 1e10) / 1e10) : ''; fatto = false; }
    var ult = E.split(/[-+*/^()]/).pop();
    if (k === '.') { if (ult.indexOf('.') >= 0) return; if (!ult) E += '0'; }
    E += k; disegna('');
  }
  function disegna(ris, parla) {
    document.getElementById('cm-conto').innerHTML = scritto(E);
    var r = document.getElementById('cm-ris'); r.innerHTML = ris; r.dataset.parla = parla || '';
    var lista = document.getElementById('cm-lista');
    document.getElementById('cm-nastro').hidden = !nastro.length;
    lista.innerHTML = nastro.map(function (x) { return '<li><span class="cm-n-e">' + scritto(x.e) + ' =</span> <button type="button" class="cm-usa" data-usa="' + (Math.round(x.r * 1e10) / 1e10) + '" aria-label="Usa ' + x.n + '">' + x.n + '</button></li>'; }).join('');
  }
  function mostra() {
    var si = doc.classList.contains('sup-cm');
    if (!si && aperta) apri(false);
    lanc.hidden = !si;
  }
  function avvia() {
    if (!document.body) return;
    costruisci();
    new MutationObserver(mostra).observe(doc, { attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
  window.CALCOLATRICE = { calcola: calcola, numero: numero, scritto: scritto, detto: detto };
})();
