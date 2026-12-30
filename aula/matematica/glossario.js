/* ════════════════════════════════════════════════════════════
   AULA · Matematica · Il glossario: le parole delle tappe spiegate in modo facile
   - nella pagina glossario.html: tutte le parole in ordine alfabetico, con la ricerca;
   - in ogni tappa: «📖 Le parole di questa tappa», un riquadro da aprire in cima a «Scopri» (o alla prima sezione).
   Ogni voce si ascolta («Ascolta» di voce.js) e, con i simboli accesi, prende il suo simbolo.
   Non salva e non invia niente.
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.GLOSSARIO) return;

  var TAPPE = {
    'mcd-mcm': 'Numeri primi, MCD e mcm',
    'frazioni-cosa': 'Che cos\'è una frazione',
    'frazioni': 'Operazioni con le frazioni',
    'decimali': 'I numeri decimali',
    'periodici': 'Dal decimale alla frazione',
    'ordine': 'L\'ordine delle operazioni',
    'espressioni-frazioni': 'Espressioni con le frazioni',
    'monomi': 'Dalle lettere ai monomi',
    'monomi-operazioni': 'Operazioni con i monomi',
    'polinomi': 'I polinomi',
    'prodotti-notevoli': 'I prodotti notevoli',
    'ricetta': 'La ricetta da 4 a 35 persone'
  };

  /* [id, parola, tappe, che cosa vuol dire, esempio] */
  var VOCI = [
    ['divisore', 'Divisore', ['mcd-mcm'], 'Un numero che divide un altro numero senza resto.', '3 è un divisore di 12: 12 : 3 = 4, resto 0.'],
    ['multiplo', 'Multiplo', ['mcd-mcm'], 'Il risultato di un numero moltiplicato per 1, 2, 3, 4 e così via.', 'I multipli di 4: 4, 8, 12, 16, 20…'],
    ['numero-primo', 'Numero primo', ['mcd-mcm'], 'Un numero più grande di 1 che si divide solo per 1 e per sé stesso.', '2, 3, 5, 7, 11 e 13 sono primi. 9 no: si divide anche per 3.'],
    ['scomporre', 'Scomporre in fattori primi', ['mcd-mcm'], 'Scrivere un numero come prodotto di numeri primi.', '60 = 2² · 3 · 5'],
    ['mcd', 'MCD (massimo comune divisore)', ['mcd-mcm'], 'Il numero più grande che divide due o più numeri senza resto.', 'MCD(12, 18) = 6'],
    ['mcm', 'mcm (minimo comune multiplo)', ['mcd-mcm', 'frazioni'], 'Il numero più piccolo, diverso da 0, che è multiplo di due o più numeri.', 'mcm(4, 6) = 12'],

    ['frazione', 'Frazione', ['frazioni-cosa'], 'Due numeri, uno sopra e uno sotto una linea: dicono quale parte di un intero prendo.', '3/4 della teglia: la taglio in 4 parti uguali e ne prendo 3.'],
    ['numeratore', 'Numeratore', ['frazioni-cosa'], 'Il numero sopra la linea della frazione: quante parti prendo.', 'In 3/4 il numeratore è 3.'],
    ['denominatore', 'Denominatore', ['frazioni-cosa'], 'Il numero sotto la linea della frazione: in quante parti uguali taglio l\'intero. Non può essere 0.', 'In 3/4 il denominatore è 4.'],
    ['propria', 'Frazione propria', ['frazioni-cosa'], 'Il numeratore è più piccolo del denominatore: la frazione vale meno di 1.', '2/5'],
    ['impropria', 'Frazione impropria', ['frazioni-cosa'], 'Il numeratore è più grande del denominatore, ma non è un suo multiplo: la frazione vale più di 1.', '7/4 è più di un intero.'],
    ['apparente', 'Frazione apparente', ['frazioni-cosa'], 'Il numeratore è un multiplo del denominatore: la frazione vale un numero intero.', '8/4 = 2'],
    ['equivalenti', 'Frazioni equivalenti', ['frazioni-cosa'], 'Frazioni scritte in modo diverso che valgono lo stesso.', '1/2 = 2/4 = 3/6'],
    ['semplificare', 'Semplificare', ['frazioni-cosa', 'espressioni-frazioni'], 'Dividere il numeratore e il denominatore per lo stesso numero. La frazione vale lo stesso.', '6/8 = 3/4: divido sopra e sotto per 2.'],
    ['minimi-termini', 'Minimi termini', ['frazioni-cosa', 'espressioni-frazioni'], 'Una frazione è ai minimi termini quando non si può più semplificare.', '3/4 è ai minimi termini: 3 e 4 si dividono insieme solo per 1.'],
    ['numero-misto', 'Numero misto', ['frazioni-cosa'], 'Un numero intero insieme a una frazione propria.', '1 e 3/4 = 7/4'],

    ['denominatore-comune', 'Denominatore comune', ['frazioni', 'espressioni-frazioni'], 'Lo stesso denominatore per due o più frazioni. Di solito si usa il mcm dei denominatori.', '1/4 + 1/6 = 3/12 + 2/12 = 5/12'],
    ['reciproco', 'Reciproco', ['frazioni', 'espressioni-frazioni'], 'La frazione capovolta: il numeratore e il denominatore si scambiano. Un numero per il suo reciproco fa 1.', 'Il reciproco di 2/3 è 3/2.'],
    ['potenza', 'Potenza', ['frazioni', 'ordine', 'monomi-operazioni'], 'Un modo breve di scrivere una moltiplicazione di fattori tutti uguali.', '2³ = 2 · 2 · 2 = 8'],
    ['base', 'Base', ['frazioni', 'ordine'], 'Nella potenza, il numero che si moltiplica per sé stesso.', 'In 2³ la base è 2.'],
    ['esponente', 'Esponente', ['frazioni', 'ordine', 'monomi', 'monomi-operazioni'], 'Il numero piccolo in alto nella potenza: quante volte moltiplico la base.', 'In 2³ l\'esponente è 3.'],
    ['esponente-0', 'Esponente 0 o negativo', ['frazioni', 'espressioni-frazioni'], 'Con l\'esponente 0 il risultato è 1, se la base non è 0. Con l\'esponente negativo capovolgo la base e l\'esponente diventa positivo.', '5⁰ = 1 e (2/3)⁻² = (3/2)² = 9/4'],

    ['decimale', 'Numero decimale', ['decimali'], 'Un numero con la virgola: prima della virgola ci sono gli interi, dopo la virgola le parti più piccole.', '3,25: 3 interi, 2 decimi e 5 centesimi.'],
    ['decimi', 'Decimi, centesimi, millesimi', ['decimali'], 'Le cifre dopo la virgola: la prima conta i decimi, la seconda i centesimi, la terza i millesimi.', '0,1 = 1/10, 0,01 = 1/100, 0,001 = 1/1000'],
    ['arrotondare', 'Arrotondare', ['decimali'], 'Scrivere un numero più semplice, vicino a quello vero. Guardo la cifra dopo quella che tengo: se è 5 o più, salgo di uno.', '2,47 arrotondato ai decimi: 2,5'],
    ['frazione-decimale', 'Frazione decimale', ['decimali'], 'Una frazione con 10, 100, 1000 al denominatore. Si scrive subito con la virgola.', '7/10 = 0,7'],

    ['limitato', 'Decimale limitato (o finito)', ['periodici'], 'Un numero decimale che finisce: ha un numero preciso di cifre dopo la virgola.', '3/4 = 0,75'],
    ['periodico', 'Numero periodico', ['periodici'], 'Un numero decimale che non finisce mai: alcune cifre si ripetono sempre.', '1/3 = 0,333… = 0,(3)'],
    ['periodo', 'Periodo', ['periodici'], 'Le cifre che si ripetono sempre. Si scrivono una volta, tra parentesi.', 'In 0,(36) il periodo è 36.'],
    ['antiperiodo', 'Antiperiodo', ['periodici'], 'Le cifre tra la virgola e il periodo: vengono una volta sola e non si ripetono.', 'In 0,1(6) l\'antiperiodo è 1.'],
    ['semplice-misto', 'Periodico semplice e misto', ['periodici'], 'Semplice: il periodo comincia subito dopo la virgola. Misto: prima del periodo c\'è l\'antiperiodo.', '0,(3) è semplice; 0,1(6) è misto.'],
    ['generatrice', 'Frazione generatrice', ['periodici'], 'La frazione che, divisa, dà quel numero decimale.', '0,(3) = 3/9 = 1/3'],

    ['espressione', 'Espressione', ['ordine', 'espressioni-frazioni'], 'Una catena di numeri e operazioni da calcolare in un ordine preciso.', '3 + 4 · 2 = 3 + 8 = 11'],
    ['ordine-operazioni', 'Ordine delle operazioni', ['ordine', 'espressioni-frazioni'], 'Prima le parentesi, poi le potenze, poi moltiplicazioni e divisioni, alla fine addizioni e sottrazioni. A pari livello, da sinistra a destra.', '2 + 3 · 4 = 2 + 12 = 14'],
    ['parentesi', 'Parentesi', ['ordine', 'espressioni-frazioni'], 'Tonde ( ), quadre [ ] e graffe { }. Si calcola prima dentro le tonde, poi dentro le quadre, poi dentro le graffe.', '2 · [3 + (4 − 1)] = 2 · [3 + 3] = 2 · 6 = 12'],

    ['monomio', 'Monomio', ['monomi'], 'Un numero moltiplicato per una o più lettere. Non ci sono somme e non ci sono lettere al denominatore.', '−3a²b'],
    ['coefficiente', 'Coefficiente', ['monomi'], 'Il numero davanti alle lettere del monomio, con il suo segno.', 'In −3a²b il coefficiente è −3.'],
    ['parte-letterale', 'Parte letterale', ['monomi'], 'Le lettere del monomio, con i loro esponenti.', 'In −3a²b la parte letterale è a²b.'],
    ['grado', 'Grado', ['monomi', 'polinomi'], 'Di un monomio: la somma degli esponenti delle lettere. Di un polinomio: il grado più alto fra i suoi termini.', '−3a²b ha grado 3, perché 2 + 1 = 3.'],
    ['simili', 'Monomi simili', ['monomi', 'monomi-operazioni', 'polinomi'], 'Monomi con la stessa parte letterale: stesse lettere con gli stessi esponenti.', '5x²y e −2x²y sono simili.'],
    ['sostituire', 'Sostituire (calcolare il valore)', ['monomi'], 'Mettere i numeri al posto delle lettere e fare il calcolo.', '3x con x = 2: 3 · 2 = 6'],
    ['opposto', 'Opposto', ['monomi-operazioni', 'polinomi'], 'Lo stesso numero, o monomio, con il segno cambiato. Un numero più il suo opposto fa 0.', 'L\'opposto di 4x è −4x.'],
    ['segni', 'Regola dei segni', ['monomi-operazioni'], 'Nella moltiplicazione e nella divisione: segni uguali danno +, segni diversi danno −.', '(−2) · (−3) = +6 e (−2) · 3 = −6'],

    ['polinomio', 'Polinomio', ['polinomi'], 'Una somma di monomi non simili fra loro.', '3x² − 5x + 2'],
    ['termine', 'Termine', ['polinomi'], 'Ognuno dei monomi che formano un polinomio.', '3x² − 5x + 2 ha tre termini: 3x², −5x e 2.'],
    ['binomio', 'Binomio e trinomio', ['polinomi', 'prodotti-notevoli'], 'Un polinomio con due termini è un binomio; con tre termini è un trinomio.', 'x + 3 è un binomio; x² + 2x + 1 è un trinomio.'],
    ['ridurre', 'Ridurre', ['polinomi'], 'Sommare i termini simili, così il polinomio diventa più corto.', '2x + 3x − x = 4x'],
    ['termine-noto', 'Termine noto', ['polinomi'], 'Il termine senza lettere.', 'In x² − 5x + 6 il termine noto è 6.'],

    ['prodotto-notevole', 'Prodotto notevole', ['prodotti-notevoli'], 'Una moltiplicazione che capita spesso e ha una regola veloce.', '(a + b)² = a² + 2ab + b²'],
    ['quadrato-binomio', 'Quadrato di un binomio', ['prodotti-notevoli'], 'Il primo termine al quadrato, più il doppio prodotto, più il secondo termine al quadrato.', '(x + 3)² = x² + 6x + 9'],
    ['doppio-prodotto', 'Doppio prodotto', ['prodotti-notevoli'], 'Due volte il prodotto dei due termini del binomio: è il termine di mezzo del quadrato.', 'In (x + 3)² il doppio prodotto è 2 · x · 3 = 6x.'],
    ['somma-differenza', 'Somma per differenza', ['prodotti-notevoli'], 'La somma di due termini per la loro differenza: viene il quadrato del primo meno il quadrato del secondo.', '(x + 4)(x − 4) = x² − 16'],

    ['proporzione', 'Proporzione', ['ricetta'], 'Quattro numeri in cui i primi due stanno fra loro come gli altri due.', '4 : 35 = 320 : 2.800'],
    ['percentuale', 'Percentuale', ['ricetta'], 'Quante parti su cento.', '20% vuol dire 20 su 100.'],
    ['peso-lordo', 'Peso lordo', ['ricetta'], 'Il peso di quello che compri, prima di pulirlo.', '1.000 g di patate con la buccia.'],
    ['scarto', 'Scarto', ['ricetta'], 'La parte che si butta: bucce, gambi, foglie rovinate.', '200 g di bucce su 1.000 g: scarto 20%.'],
    ['peso-netto', 'Peso netto', ['ricetta'], 'Il peso che resta dopo la pulizia, quello che usi davvero.', '1.000 g − 200 g di scarto = 800 g.'],
    ['resa', 'Resa', ['ricetta'], 'La parte che usi, in percentuale. Resa e scarto insieme fanno 100%.', 'Scarto 20%, resa 80%.']
  ];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function voce(v, h, conTappe) {
    var t = conTappe ? '<p class="gl-tappe vo-no">Nella tappa: ' + v[2].map(function (k) { return '<a href="aula/matematica/' + k + '.html">' + esc(TAPPE[k]) + '</a>'; }).join(', ') + '</p>'
      : '<p class="gl-tappe vo-no"><a href="aula/matematica/glossario.html#g-' + v[0] + '">Nel glossario</a></p>';
    return '<article class="gl-voce" id="' + (conTappe ? 'g-' : 'gt-') + v[0] + '" data-ascolta><' + h + ' class="gl-parola">' + esc(v[1]) + '</' + h + '>' +
      '<p class="gl-def">' + esc(v[3]) + '</p><p class="gl-es"><small>Esempio<span class="vh">: </span></small>' + esc(v[4]) + '</p>' + t + '</article>';
  }
  function simboli() { if (window.SIMBOLI && SIMBOLI.aggiorna) SIMBOLI.aggiorna(); }
  var chiave = function (v) { return v[1].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  function ordinate() { return VOCI.slice().sort(function (a, b) { return chiave(a).localeCompare(chiave(b), 'it'); }); }

  /* ───── la pagina del glossario ───── */
  function pagina(box) {
    var lettere = {}, ordine = [];
    ordinate().forEach(function (v) { var l = chiave(v).charAt(0).toUpperCase(); if (!lettere[l]) { lettere[l] = []; ordine.push(l); } lettere[l].push(v); });
    box.innerHTML = ordine.map(function (l) {
      return '<section class="gl-lettera" aria-labelledby="gl-l-' + l + '"><h2 class="gl-l" id="gl-l-' + l + '">' + l + '</h2><div class="gl-griglia">' +
        lettere[l].map(function (v) { return voce(v, 'h3', true); }).join('') + '</div></section>';
    }).join('');
    var ind = document.getElementById('gl-indice');
    if (ind) ind.innerHTML = '<ul>' + ordine.map(function (l) { return '<li><a href="aula/matematica/glossario.html#gl-l-' + l + '">' + l + '</a></li>'; }).join('') + '</ul>';
    var q = document.getElementById('gl-q'), st = document.getElementById('gl-stato');
    if (q) q.addEventListener('input', function () {
      var s = q.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''), n = 0;
      [].forEach.call(box.querySelectorAll('.gl-voce'), function (a) {
        var si = !s || a.textContent.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').indexOf(s) >= 0;
        a.hidden = !si; if (si) n++;
      });
      [].forEach.call(box.querySelectorAll('.gl-lettera'), function (sez) { sez.hidden = !sez.querySelector('.gl-voce:not([hidden])'); });
      if (st) st.textContent = s ? (n ? (n === 1 ? '1 parola trovata.' : n + ' parole trovate.') : 'Nessuna parola trovata. Prova con un\'altra parola.') : '';
    });
    simboli();
  }

  /* ───── nelle tappe: le parole di questa tappa ───── */
  function tappa(k) {
    /* prima le parole nate in questa tappa, nell'ordine in cui le spiega; poi quelle riprese dalle tappe di prima */
    var qui = VOCI.filter(function (v) { return v[2][0] === k; }).concat(VOCI.filter(function (v) { return v[2][0] !== k && v[2].indexOf(k) >= 0; }));
    /* in cima a «Scopri»; dove non c'è, nella prima sezione dopo la «Domanda lampo» */
    var sez = document.getElementById('scopri') || document.querySelector('main section.au-sez:not(.fz-hero):not(#lampo)'), tit = sez && sez.querySelector('h2');
    if (!qui.length || !tit || document.getElementById('gl-box')) return;
    var d = document.createElement('details'); d.className = 'gl-box no-stampa'; d.id = 'gl-box';
    d.innerHTML = '<summary><span aria-hidden="true">📖</span> Le parole di questa tappa (' + qui.length + ')</summary>' +
      '<div class="gl-griglia">' + qui.map(function (v) { return voce(v, 'h3', false); }).join('') + '</div>' +
      '<p class="gl-tutto"><a href="aula/matematica/glossario.html">Tutte le parole nel glossario</a></p>';
    tit.parentNode.insertBefore(d, tit.nextSibling);
    simboli();
  }

  function avvia() {
    var box = document.getElementById('gl-voci');
    if (box) { pagina(box); return; }
    var m = /\/aula\/matematica\/([a-z-]+)\.html$/.exec(location.pathname);
    if (m && TAPPE[m[1]]) tappa(m[1]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();

  window.GLOSSARIO = { VOCI: VOCI, TAPPE: TAPPE };
})();
