/* ════════════════════════════════════════════════════════════
   AULA · Matematica · simboli accanto alle parole (CAA)
   Si accende dal pannello «Leggi a modo tuo» (supporto «cs», classe sup-cs su <html>).
   Mette un pittogramma sopra le parole chiave dei testi facili (.tf-fac).
   La scelta dei simboli è personale: per ogni parola lo studente (o chi lo segue) sceglie
   tra alcuni simboli oppure «nessun simbolo», nella pagina «I miei simboli».
   La scelta resta solo su questo dispositivo (localStorage «aula-simboli»); il docente può
   passarla con un link (#cs=codice, nel frammento: non arriva mai al server).
   I pittogrammi sono file del sito (nessuna richiesta a server esterni).
   Pittogrammi: Sergio Palao, ARASAAC (arasaac.org), CC BY-NC-SA 4.0, Governo d'Aragona.
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.SIMBOLI) return;
  var CHIAVE = 'aula-simboli', DIR = '/aula/img/caa/', doc = document.documentElement;
  var FONTE = 'Pittogrammi: autore Sergio Palao. Origine: <a href="https://arasaac.org" rel="noopener">ARASAAC</a>. Licenza: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it" rel="noopener">CC BY-NC-SA 4.0</a>. Proprietà: Governo d\'Aragona (Spagna).';
  /* [chiave, parola come la vede lo studente, forme cercate nel testo, [[numero ARASAAC, descrizione], …], simbolo iniziale]
     Simbolo iniziale: 0 il primo (se manca), 1 il secondo, -1 nessuno. L'ordine delle parole e dei simboli non va
     cambiato: i link già dati agli studenti (#cs=) e le scelte salvate usano la posizione. */
  var PAROLE = [
    ['num', 'numeratore (il numero sopra)', 'numeratore|numeratori|sopra', [[5388, 'frazione con la parte sopra colorata'], [7814, 'quadrato sopra una linea']]],
    ['den', 'denominatore (il numero sotto)', 'denominatore|denominatori|sotto', [[5355, 'frazione con la parte sotto colorata'], [7047, 'quadrato sotto una linea']]],
    ['ugu', 'uguale', 'uguale|uguali', [[3423, 'segno uguale'], [4667, 'due quadrati uguali']]],
    ['som', 'sommare', 'sommo|somma|sommare|sommano|sommi', [[5868, 'somma in colonna']]],
    ['sot', 'sottrarre', 'sottraggo|sottrarre|sottrai|sottrazione', [[5841, 'sottrazione in colonna']]],
    ['mol', 'moltiplicare', 'moltiplico|moltiplica|moltiplicare|moltiplicazione', [[5798, 'moltiplicazione in colonna']]],
    ['div', 'dividere', 'divido|divide|dividere|dividi|divisione', [[5707, 'divisione in colonna'], [27070, 'palline divise in due gruppi']], 1],
    ['met', 'metà', 'metà', [[5516, 'cerchio colorato a metà'], [19570, 'ciotola piena a metà']]],
    ['int', 'intero', 'intero|intera|interi', [[5455, 'cerchio tutto colorato']]],
    ['par', 'parte, fetta', 'parte|parti|fetta|fette|pezzo|pezzi', [[5436, 'cerchio con una parte colorata'], [27093, 'torta senza una fetta']]],
    ['tag', 'tagliare', 'taglio|tagliare|tagli|taglia', [[5975, 'coltello che taglia'], [2547, 'forbici che tagliano']]],
    ['pre', 'prendere', 'prendo|prendere|prendi|prendono', [[6888, 'mano che prende']]],
    ['gra', 'più grande', 'grande|grandi|maggiore', [[4658, 'il quadrato più grande']]],
    ['pic', 'più piccolo', 'piccolo|piccola|piccoli|piccole|minore', [[4716, 'il quadrato più piccolo'], [16121, 'segno minore']]],
    ['nmr', 'numero', 'numero|numeri', [[2879, 'numeri 1 2 3']]],
    ['cap', 'capovolgere', 'capovolgo|capovolgere|capovolgi|capovolge', [[6006, 'mano che gira un disco']], -1],
    ['cam', 'cambiare', 'cambio|cambia|cambiare|cambiano', [[37360, 'due persone che si scambiano qualcosa']], -1],
    ['scr', 'scrivere', 'scrivo|scrivi|scrivere|scrivila', [[2380, 'mano che scrive su un foglio'], [8107, 'mano che scrive alla lavagna']]],
    ['gua', 'guardare', 'guardo|guarda|guardare', [[6564, 'testa che guarda'], [16907, 'persona che guarda lontano']]],
    ['sin', 'sinistra', 'sinistra', [[9203, 'freccia verso sinistra']]],
    ['des', 'destra', 'destra', [[9202, 'freccia verso destra']]],
    ['pri', 'prima', 'prima', [[32745, 'orologio: prima']]],
    ['poi', 'poi, dopo', 'poi|dopo', [[13080, 'orologi: dopo']]],
    ['giu', 'giusto', 'giusto|giusta|giusti|va bene', [[21381, 'foglio con il segno giusto'], [5397, 'pollice in su']]],
    ['err', 'errore', 'errore|errori|sbagli|sbagliato', [[22198, 'foglio con la croce rossa']]],
    ['aiu', 'suggerimento, aiuto', 'suggerimento|aiuto', [[19524, 'persona che chiede aiuto']], -1],
    ['dom', 'domanda', 'domanda|domande', [[7217, 'fumetto con il punto di domanda']]],
    ['pas', 'parentesi', 'parentesi', [[3416, 'parentesi']]],
    ['vir', 'virgola', 'virgola', [[3189, 'virgola']]],
    ['let', 'lettera', 'lettera|lettere', [[34361, 'lettere sparse']]]
  ];
  /* dove la parola vuol dire un'altra cosa il simbolo non c'è: [testo prima, testo dopo] */
  var NO = {
    par: [/(^|\s)(si|fa|fanno|oppure)\s+$/i, /^\s+(letteral|inter)/i], /* parte letterale, parte intera, si parte da, fa parte di, oppure parti da */
    tag: [/(^|\s)senza\s+$/i, null], /* «senza tagli»: il coltello direbbe il contrario */
    pri: [/(^|\s)la\s+$/i, null]                                         /* la prima (cifra) */
  };
  var L = 'A-Za-zÀ-ÖØ-öø-ÿ';

  function leggi() { try { return JSON.parse(localStorage.getItem(CHIAVE)) || {}; } catch (e) { return {}; } }
  function salva(s) { try { localStorage.setItem(CHIAVE, JSON.stringify(s)); } catch (e) {} }
  var scelte = leggi();
  /* indice del simbolo scelto per una parola: -1 = nessun simbolo; se non è mai stata scelta, quello iniziale */
  function scelta(k) { var p = PAROLE.filter(function (x) { return x[0] === k; })[0], v = scelte[k]; return v !== undefined && v >= -1 && v < p[3].length ? v : (p[4] || 0); }
  function codice() { return PAROLE.map(function (p) { return String(scelta(p[0]) + 1); }).join(''); }
  function daCodice(c) {
    var s = {}; PAROLE.forEach(function (p, i) { var n = parseInt(c.charAt(i), 10); if (!isNaN(n) && n - 1 < p[3].length) s[p[0]] = n - 1; });
    return s;
  }
  /* il link del docente: #cs=codice (una cifra per parola: 0 nessun simbolo, 1 il primo, 2 il secondo) */
  (function () {
    var h = location.hash.replace(/^#/, ''), m = /(?:^|&)cs=([0-9]+)/.exec(h); if (!m) return;
    scelte = daCodice(m[1]); salva(scelte);
    if (window.AULA_SUPPORTI && AULA_SUPPORTI.accendi) AULA_SUPPORTI.accendi('cs'); /* il link accende anche i simboli, senza toccare le altre scelte */
    var resto = h.split('&').filter(function (x) { return x && !/^cs=/.test(x); });
    try { history.replaceState(null, '', location.pathname + location.search + (resto.length ? '#' + resto.join('&') : '')); } catch (e) {}
  })();

  /* ───── i simboli nei testi facili ───── */
  var RE = PAROLE.map(function (p) { return new RegExp('(^|[^' + L + '])(' + p[2] + ')(?![' + L + '])', 'gi'); });
  /* la prima volta che la parola compare con il suo significato: { pos, len } oppure null */
  function cerca(i, testo, da) {
    var re = RE[i], no = NO[PAROLE[i][0]], m; re.lastIndex = da;
    while ((m = re.exec(testo))) {
      var pos = m.index + m[1].length, fine = pos + m[2].length;
      if (!no || !((no[0] && no[0].test(testo.slice(0, pos))) || (no[1] && no[1].test(testo.slice(fine))))) return { pos: pos, len: m[2].length };
      re.lastIndex = fine;
    }
    return null;
  }
  function simbolo(k, parola) {
    var p = PAROLE.filter(function (x) { return x[0] === k; })[0], i = scelta(k);
    var w = document.createElement('span'); w.className = 'cs-w';
    if (i >= 0) { var im = document.createElement('img'); im.className = 'cs-i'; im.src = DIR + p[3][i][0] + '.png'; im.alt = ''; im.width = 48; im.height = 48; w.appendChild(im); }
    var t = document.createElement('span'); t.className = 'cs-t'; t.textContent = parola; w.appendChild(t);
    return w;
  }
  function decora(el) {
    if (el.dataset.cs) return; el.dataset.cs = '1';
    var usate = {}, nodi = [], tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
    while ((n = tw.nextNode())) { if (!n.parentNode.closest('math, .cs-w, button, a')) nodi.push(n); }
    nodi.forEach(function (nodo) {
      var testo = nodo.nodeValue, pezzi = [], da = 0;
      for (;;) {
        var meglio = null;
        PAROLE.forEach(function (p, i) {
          if (usate[p[0]] || scelta(p[0]) < 0) return; /* «nessun simbolo»: la parola resta com'è */
          var m = cerca(i, testo, da); if (m && (!meglio || m.pos < meglio.pos)) meglio = { pos: m.pos, len: m.len, k: p[0] };
        });
        if (!meglio) break;
        usate[meglio.k] = 1;
        /* «l'intero», «un'altra»: la parte con l'apostrofo resta attaccata alla parola (anche per la voce) */
        var el = /[A-Za-z]+['’]$/.exec(testo.slice(da, meglio.pos));
        if (el) { meglio.pos -= el[0].length; meglio.len += el[0].length; }
        pezzi.push(document.createTextNode(testo.slice(da, meglio.pos)));
        pezzi.push(simbolo(meglio.k, testo.substr(meglio.pos, meglio.len)));
        da = meglio.pos + meglio.len;
      }
      if (!pezzi.length) return;
      pezzi.push(document.createTextNode(testo.slice(da)));
      var f = document.createDocumentFragment(); pezzi.forEach(function (x) { f.appendChild(x); });
      nodo.parentNode.replaceChild(f, nodo);
    });
  }
  function ridisegna() {
    /* toglie i simboli messi prima e li rimette con le scelte attuali */
    [].forEach.call(document.querySelectorAll('.cs-w'), function (w) { var t = w.querySelector('.cs-t'); w.parentNode.replaceChild(document.createTextNode(t ? t.textContent : ''), w); });
    [].forEach.call(document.querySelectorAll('[data-cs]'), function (e) { delete e.dataset.cs; e.normalize(); });
    if (doc.classList.contains('sup-cs')) mostra();
  }
  function mostra() {
    var fac = document.querySelectorAll('.tf-fac, .mp, .gl-voce'); if (!fac.length) return; /* testi facili, mappa della tappa, voci del glossario */
    [].forEach.call(fac, decora);
    if (!document.getElementById('cs-fonte')) {
      var m = document.querySelector('main'); if (!m) return;
      var p = document.createElement('p'); p.id = 'cs-fonte'; p.className = 'cs-fonte vo-no'; p.innerHTML = FONTE + ' <a href="aula/matematica/simboli.html">Scegli i tuoi simboli</a>.'; m.appendChild(p);
    }
  }
  function avvia() {
    if (doc.classList.contains('sup-cs')) mostra();
    new MutationObserver(function () { if (doc.classList.contains('sup-cs')) mostra(); }).observe(doc, { attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();

  window.SIMBOLI = {
    PAROLE: PAROLE, DIR: DIR, FONTE: FONTE,
    scelta: scelta, codice: codice,
    aggiorna: function () { if (doc.classList.contains('sup-cs')) mostra(); }, /* dopo aver aggiunto testo nuovo (il glossario) */
    scegli: function (k, i) { scelte[k] = i; salva(scelte); ridisegna(); },
    iniziali: function () { scelte = {}; salva(scelte); ridisegna(); }, /* torna ai simboli consigliati */
    tutti: function (i) { PAROLE.forEach(function (p) { scelte[p[0]] = i; }); salva(scelte); ridisegna(); }
  };
})();
