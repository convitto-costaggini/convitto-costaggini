/* Nuova home dell'Aula. Non salva e non invia nulla: le risposte restano nella pagina aperta. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var form = $('a3-form'), campo = $('a3-c'), aiuto = $('a3-aiuto'), ingressi = $('a3-ingressi'), guida = $('a3-guida');

  form.addEventListener('submit', function (e) {
    var c = campo.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (c.length === 6 || c === 'DEMO') { campo.value = c; return; }
    e.preventDefault();
    aiuto.textContent = 'Il codice ha 6 caratteri, lettere e numeri. Controlla sotto il QR della lezione.';
    aiuto.className = 'a3-aiuto err';
    campo.focus();
  });

  var COSA = [['verifica', 'Ho una verifica o un\'interrogazione'], ['compiti', 'Devo fare i compiti'], ['ripasso', 'Voglio ripassare un po\'']];
  var MATERIA = [['lingue', 'Una lingua'], ['mate', 'Matematica'], ['altra', 'Un\'altra materia']];
  /* titolo, spiegazione, pulsante, indirizzo (null = torna al campo del codice) */
  var CODICE = ['Chiedi se c\'è già una lezione', 'Chiedi all\'educatore o al docente se c\'è una lezione su questo argomento. Si apre con un codice di 6 caratteri.', 'Ho il codice', null];
  var ESITI = {
    lingue: {
      verifica: ['Allenati con gli esercizi', 'Scegli la lingua e l\'argomento della verifica. Gli errori ti dicono che cosa ripassare.', 'Vai agli esercizi', 'aula/lingue/esercizi.html'],
      compiti: ['Tieni aperto il vocabolario', 'Cerca le parole che ti servono mentre fai i compiti.', 'Apri il vocabolario', 'aula/lingue/vocabolario.html'],
      ripasso: ['Ripassa con un gioco', 'Scegline uno solo e fallo fino in fondo.', 'Vai ai giochi', 'aula/lingue/giochi.html']
    },
    mate: {
      verifica: ['Parti dalla tappa della verifica', 'Apri la tappa del tuo argomento e vai alla parte «Allenati».', 'Scegli la tappa', 'aula/matematica/'],
      compiti: ['Tieni aperto il formulario', 'Trovi le regole che ti servono mentre fai gli esercizi.', 'Apri il formulario', 'aula/matematica/formulario.html'],
      ripasso: ['Fai una sola tappa', 'Riparti dalla prima che non hai ancora fatto.', 'Vai alle tappe', 'aula/matematica/']
    },
    altra: {
      verifica: CODICE, compiti: CODICE,
      ripasso: ['Riprendi una lezione già aperta', 'Nella Sala studio ritrovi le lezioni aperte su questo dispositivo.', 'Vai alla Sala studio', 'aula/studio/']
    }
  };
  var cosa;

  function bottone(testo, classe, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = classe; b.textContent = testo; b.addEventListener('click', fn);
    return b;
  }
  function schermata(passo, titolo, indietro) {
    guida.textContent = '';
    var p = document.createElement('p'); p.className = 'a3-passo'; p.textContent = passo;
    var h = document.createElement('h2'); h.tabIndex = -1; h.textContent = titolo;
    var corpo = document.createElement('div');
    guida.append(p, h, corpo, bottone('← Indietro', 'a3-lk', indietro));
    ingressi.hidden = true; guida.hidden = false;
    h.focus();
    return corpo;
  }
  function scelte(corpo, voci, fn) {
    corpo.className = 'a3-fondo';
    voci.forEach(function (v) { corpo.append(bottone(v[1], 'a3-btn', function () { fn(v[0]); })); });
  }
  function chiudi(el) { guida.hidden = true; ingressi.hidden = false; el.focus(); }
  function prima() {
    scelte(schermata('Domanda 1 di 2', 'Che cosa devi fare?', function () { chiudi($('a3-via')); }), COSA, function (v) { cosa = v; seconda(); });
  }
  function seconda() {
    scelte(schermata('Domanda 2 di 2', 'Quale materia?', prima), MATERIA, esito);
  }
  function esito(materia) {
    var r = ESITI[materia][cosa], corpo = schermata('Comincia da qui', r[0], seconda);
    var p = document.createElement('p'); p.textContent = r[1]; corpo.append(p);
    var f = document.createElement('div'); f.className = 'a3-fondo'; corpo.append(f);
    if (r[3]) {
      var a = document.createElement('a'); a.className = 'a3-btn pieno'; a.href = r[3]; a.textContent = r[2]; f.append(a);
    } else f.append(bottone(r[2], 'a3-btn pieno', function () { chiudi(campo); }));
  }
  $('a3-via').addEventListener('click', prima);
})();
