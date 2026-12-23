/* ════════════════════════════════════════════════════════
   SALA STUDIO — altri modi di studiare la stessa lezione
   Nessun lavoro in più per il docente: tutto nasce dal JSON che la lezione ha già
   (quiz, vero_falso, completa, abbina, sequenza, concetti, mnemonica).
   FORMATI.escape(lezione, el)   🔐 Escape room: lucchetti da aprire, una lettera per lucchetto, la porta finale
   FORMATI.mappa(lezione, el)    🗺️ Costruisci la mappa: ogni idea al suo posto (con aiuti, poi a memoria)
   FORMATI.squadre(lezione, el)  🏆 Sfida a squadre alla LIM: turni, rubapalla, classifica
   FORMATI.caccia(lezione, el)   🔍 Caccia all'errore: il riassunto di un compagno distratto, da correggere
   FORMATI.intervista(lezione, el) 🎭 Intervista impossibile: l'ospite risponde, tu scegli la risposta vera
   FORMATI.minuto(lezione, el)   ⚡ Il minuto: quante risposte giuste in 60 (o 90) secondi
   FORMATI.memory(lezione, el)   🃏 Memory: le carte coperte, si cercano le coppie (nessun timer)
   FORMATI.detective(lezione, el) 🕵️ Il detective: indizi uno alla volta, chi riconosce l'idea prima prende più punti
   FORMATI.sicuro(lezione, el)   🎲 Quanto sei sicuro?: rispondi e scommetti; alla fine le «false certezze»
   FORMATI.parola(lezione, el)   🔤 Indovina la parola: dalla definizione, una lettera alla volta
   Usa gli aiutanti di STUDIO (aula/studio/studio.js).
   ════════════════════════════════════════════════════════ */
window.FORMATI = (function () {
  'use strict';
  var S = window.STUDIO, esc = S.esc, mescola = S.mescola, toast = S.toast;
  function arr(x) { return Array.isArray(x) ? x : []; }

  /* il riquadro «Come funziona», uguale per tutti i formati: niente è dato per scontato */
  function comeFunziona(ic, titolo, frase, passi, pulsante) {
    return '<div class="st-card fm-intro st-entra"><div class="fm-ic" aria-hidden="true">' + ic + '</div><h2>' + esc(titolo) + '</h2>' +
      (frase ? '<p class="st-sot">' + frase + '</p>' : '') +
      '<h3 class="fm-come">Come funziona</h3><ol class="fm-passi">' + passi.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol>' +
      '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn oro fm-via">' + pulsante + '</button></div></div>';
  }

  /* ───── le domande, prese dalla lezione ───── */
  function daQuiz(q) {
    var ord = mescola(arr(q.opzioni).map(function (_, i) { return i; }));
    return { testo: q.domanda, opz: ord.map(function (i) { return q.opzioni[i]; }), giusta: ord.indexOf(q.corretta), spiega: q.spiegazione };
  }
  function daVF(q) { return { testo: q.affermazione, opz: ['👍 Vero', '👎 Falso'], giusta: q.vero ? 0 : 1, spiega: (q.vero ? 'Vero. ' : 'Falso. ') + (q.spiegazione || ''), vf: true }; }
  function daCompleta(q) {
    var opz = mescola([q.risposta].concat(arr(q.distrattori).slice(0, 3))), p = String(q.frase || '').split(/_{2,}/);
    return { testo: String(q.frase || '').replace(/_{2,}/, ' … '), html: esc(p[0]) + '<span class="st-buco">?</span>' + esc(p.slice(1).join(' ')), opz: opz, giusta: opz.indexOf(q.risposta), chips: true, buco: true };
  }
  /* «di quale idea parla?»: funziona con qualsiasi lezione, perché le idee chiave ci sono sempre */
  function daConcetti(C) {
    return mescola(C).map(function (c) {
      var altri = mescola(C.filter(function (x) { return x !== c; })).slice(0, 2), opz = mescola([c].concat(altri));
      return { testo: 'Di quale idea parla questa frase? «' + c.spiegazione + '»', html: '<small class="st-cont">Di quale idea parla?</small><br>«' + esc(c.spiegazione) + '»', opz: opz.map(function (x) { return x.titolo; }), giusta: opz.indexOf(c) };
    });
  }

  /* una serie di domande: si va avanti solo con la risposta giusta; dopo un errore arriva l'aiuto */
  function serie(box, domande, fatto, conto) {
    var k = 0;
    function una() {
      if (k >= domande.length) return fatto();
      var d = domande[k], sbagliate = 0;
      box.innerHTML = '<div class="fm-dom st-entra">' + S.tastoVoce(d.testo + '. ' + d.opz.join('. ')) +
        '<p class="st-cont">' + (k + 1) + ' di ' + domande.length + '</p><p class="st-dom">' + (d.html || esc(d.testo)) + '</p>' +
        '<div class="' + (d.vf ? 'st-vf' : d.chips ? 'st-chips' : 'st-scelte') + '">' + d.opz.map(function (o, i) { return '<button type="button" class="st-scelta" data-i="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div>' +
        '<div class="st-esito" aria-live="polite"></div></div>';
      box.querySelectorAll('.st-scelta').forEach(function (b) {
        b.onclick = function () {
          var i = +b.getAttribute('data-i'), esito = box.querySelector('.st-esito');
          if (i === d.giusta) {
            box.querySelectorAll('.st-scelta').forEach(function (x) { x.disabled = true; });
            b.classList.add('ok'); toast(S.pesca(S.BRAVO)); if (!sbagliate) S.esito(d.testo, true);
            if (d.buco) { var bu = box.querySelector('.st-buco'); bu.textContent = d.opz[i]; bu.classList.add('ok'); }
            setTimeout(function () { k++; una(); }, d.spiega && sbagliate ? 1600 : 900);
          } else {
            b.classList.add('no'); b.disabled = true; if (!sbagliate) S.esito(d.testo, false); sbagliate++; if (conto) conto();
            esito.innerHTML = '<div class="st-spiega no">🤔 Non è questa. ' + (d.spiega ? '<br>💡 Aiuto: ' + esc(d.spiega) : 'Rileggi con calma e riprova.') + '</div>';
          }
        };
      });
    }
    una();
  }
  function abbina(box, coppie, fatto, conto) {
    var C = mescola(coppie), sx = mescola(C), dx = mescola(C), sel = null, n = 0;
    box.innerHTML = '<div class="fm-dom st-entra"><p class="st-dom" style="padding:0">Tocca un elemento a sinistra, poi quello che gli corrisponde a destra.</p><div class="st-abbina"><div class="col">' +
      sx.map(function (c) { return '<button type="button" class="st-scelta" data-sx="' + C.indexOf(c) + '">' + esc(c.sinistra) + '</button>'; }).join('') + '</div><div class="col">' +
      dx.map(function (c) { return '<button type="button" class="st-scelta" data-dx="' + C.indexOf(c) + '">' + esc(c.destra) + '</button>'; }).join('') + '</div></div></div>';
    box.querySelectorAll('[data-sx]').forEach(function (b) { b.onclick = function () { box.querySelectorAll('[data-sx]').forEach(function (x) { x.classList.remove('sel'); }); sel = b; b.classList.add('sel'); }; });
    box.querySelectorAll('[data-dx]').forEach(function (b) {
      b.onclick = function () {
        if (!sel) return toast('Prima scegli a sinistra 👈');
        if (sel.getAttribute('data-sx') === b.getAttribute('data-dx')) {
          [sel, b].forEach(function (x) { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; });
          sel = null; n++; if (n === C.length) setTimeout(fatto, 700);
        } else { b.classList.add('no'); if (conto) conto(); setTimeout(function () { b.classList.remove('no'); }, 450); }
      };
    });
  }
  function ordina(box, titolo, passi, fatto, conto) {
    var ord = mescola(passi.map(function (_, i) { return i; }));
    if (ord.every(function (v, i) { return v === i; })) ord.reverse();
    function disegna(controllato) {
      box.innerHTML = '<div class="fm-dom st-entra"><p class="st-dom" style="padding:0">' + esc(titolo || 'Metti in ordine') + '</p><p class="st-nota">Usa le frecce ↑ ↓ per spostare i passaggi, poi premi «Prova la combinazione».</p><ol class="st-ordina">' +
        ord.map(function (v, i) {
          return '<li class="' + (controllato ? (v === i ? 'ok' : 'no') : '') + '"><span>' + esc(passi[v]) + '</span><button type="button" data-su="' + i + '" aria-label="Sposta su"' + (i ? '' : ' disabled') + '>↑</button><button type="button" data-giu="' + i + '" aria-label="Sposta giù"' + (i < ord.length - 1 ? '' : ' disabled') + '>↓</button></li>';
        }).join('') + '</ol><div class="st-azioni"><button type="button" class="st-btn pieno" data-prova>🔢 Prova la combinazione</button></div><div class="st-esito"></div></div>';
      box.querySelectorAll('[data-su],[data-giu]').forEach(function (b) {
        b.onclick = function () { var i = +(b.getAttribute('data-su') || b.getAttribute('data-giu')), j = b.hasAttribute('data-su') ? i - 1 : i + 1, t = ord[i]; ord[i] = ord[j]; ord[j] = t; disegna(); };
      });
      box.querySelector('[data-prova]').onclick = function () {
        var giusti = ord.filter(function (v, i) { return v === i; }).length;
        disegna(true);
        if (giusti === ord.length) { box.querySelector('[data-prova]').remove(); setTimeout(fatto, 700); }
        else { if (conto) conto(); box.querySelector('.st-esito').innerHTML = '<div class="st-spiega no">' + giusti + ' su ' + ord.length + ' al posto giusto (in verde). Sposta quelli rossi e riprova.</div>'; }
      };
    }
    disegna();
  }

  /* risposta da scrivere (ricordare senza suggerimenti è più efficace che riconoscere).
     Pensata per tutti: maiuscole, accenti e un piccolo errore di battitura vanno bene;
     dopo un errore compare l'iniziale, dopo due si può scegliere fra tre parole. */
  function norm(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function vicine(a, b) {
    a = norm(a); b = norm(b); if (a === b) return true;
    if (b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
    var d = [], i, j; /* distanza di modifica: al massimo 1 */
    for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= b.length; j++) d[i][j] = i ? Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : j; }
    return d[a.length][b.length] <= 1;
  }
  function scrivi(box, voci, fatto, conto) {
    var k = 0;
    function una() {
      if (k >= voci.length) return fatto();
      var v = voci[k], errori = 0;
      box.innerHTML = '<div class="fm-dom st-entra">' + S.tastoVoce(v.voce) + '<p class="st-cont">' + (k + 1) + ' di ' + voci.length + '</p><p class="st-dom">' + v.html + '</p>' +
        '<div class="fm-scrivi"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Scrivi la risposta" placeholder="Scrivi qui la parola"/><button type="button" class="st-btn pieno" data-ok>Controlla</button></div>' +
        '<div class="fm-aiuti" aria-live="polite"></div><div class="st-esito" aria-live="polite"></div></div>';
      var inp = box.querySelector('input'), aiuti = box.querySelector('.fm-aiuti');
      function giusta() {
        inp.disabled = true; box.querySelector('[data-ok]').remove(); inp.value = v.risposta; inp.classList.add('ok'); toast(S.pesca(S.BRAVO));
        setTimeout(function () { k++; una(); }, 1100);
      }
      function prova(t) {
        if (!norm(t)) return inp.focus();
        if (vicine(t, v.risposta)) return giusta();
        errori++; if (conto) conto(); inp.classList.add('no'); setTimeout(function () { inp.classList.remove('no'); }, 450);
        if (errori === 1) {
          var r = String(v.risposta), n = r.replace(/[^A-Za-zÀ-ÿ]/g, '').length, parole = r.trim().split(/\s+/).length;
          aiuti.innerHTML = '<div class="st-spiega no">🤔 Non è questa. 💡 Inizia con <b>«' + esc(r.charAt(0).toUpperCase()) + '»</b>' +
            (/\d/.test(r) ? ' (è un numero)' : parole > 1 ? ' ed è formata da ' + parole + ' parole' : ' e ha ' + n + ' lettere') + '.</div>';
        }
        else {
          var opz = mescola([v.risposta].concat(v.altre.slice(0, 2)));
          aiuti.innerHTML = '<div class="st-spiega no">💡 Scegli fra queste:</div><div class="st-chips">' + opz.map(function (o) { return '<button type="button" class="st-scelta">' + esc(o) + '</button>'; }).join('') + '</div>';
          aiuti.querySelectorAll('.st-scelta').forEach(function (b) { b.onclick = function () { if (b.textContent === v.risposta) giusta(); else { b.classList.add('no'); b.disabled = true; if (conto) conto(); } }; });
        }
        inp.select();
      }
      box.querySelector('[data-ok]').onclick = function () { prova(inp.value); };
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') prova(inp.value); });
      inp.focus({ preventScroll: true });
    }
    una();
  }
  /* «tre di fila»: un errore azzera il conto, le domande continuano dal mazzo */
  function raffica(box, mazzo, quante, fatto, conto) {
    var fila = 0, k = 0, M = mescola(mazzo);
    function una() {
      if (fila >= quante) return fatto();
      if (k >= M.length) { M = mescola(mazzo); k = 0; }
      var d = M[k++];
      box.innerHTML = '<div class="fm-dom st-entra">' + S.tastoVoce(d.testo + '. ' + d.opz.join('. ')) +
        '<div class="fm-fila" aria-label="Risposte giuste di fila">' + Array.from({ length: quante }, function (_, i) { return '<span class="' + (i < fila ? 'si' : '') + '">' + (i < fila ? '✔' : i + 1) + '</span>'; }).join('') + '</div>' +
        '<p class="st-dom">' + (d.html || esc(d.testo)) + '</p><div class="' + (d.vf ? 'st-vf' : 'st-scelte') + '">' + d.opz.map(function (o, i) { return '<button type="button" class="st-scelta" data-i="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div><div class="st-esito" aria-live="polite"></div></div>';
      box.querySelectorAll('.st-scelta').forEach(function (b) {
        b.onclick = function () {
          box.querySelectorAll('.st-scelta').forEach(function (x) { x.disabled = true; });
          var es = box.querySelector('.st-esito'); S.esito(d.testo, +b.getAttribute('data-i') === d.giusta);
          if (+b.getAttribute('data-i') === d.giusta) { b.classList.add('ok'); fila++; toast(S.pesca(S.BRAVO)); setTimeout(una, 900); }
          else {
            b.classList.add('no'); box.querySelectorAll('.st-scelta')[d.giusta].classList.add('ok'); if (conto) conto();
            es.innerHTML = '<div class="st-spiega no">❌ Lo chef scuote la testa: si ricomincia da zero.' + (d.spiega ? '<br>💡 ' + esc(d.spiega) : '') + '</div><div class="st-azioni"><button type="button" class="st-btn pieno">Riprova →</button></div>';
            fila = 0; es.querySelector('button').onclick = una; es.querySelector('button').focus();
          }
        };
      });
    }
    una();
  }

  /* ═══════════════ 🔐 ESCAPE ROOM ═══════════════ */
  /* la parola segreta e il biglietto che lo chef lascia alla porta: l'indizio per metterla in ordine
     è sempre dentro il gioco, anche per chi non ha fatto il percorso guidato */
  function lettere(L) {
    function pulisci(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, ''); }
    var A = (L.mnemonica || {}).acronimo || {}, p = pulisci(A.parola);
    var LT = arr(A.lettere).filter(function (l) { return l && l.lettera && l.significato; });
    if (p.length >= 3 && p.length <= 10) {
      var sig = LT.length === p.length ? LT.map(function (l) { return l.significato; }) : null;
      var maiuscole = A.frase && String(A.frase).normalize('NFD').replace(/[^A-Z]/g, '') === p;
      return {
        parola: p, significati: sig, lettere: sig && LT.length <= 8 ? LT : null,
        /* la frase buffa, se le sue maiuscole formano la parola; altrimenti l'elenco dei significati, in ordine */
        biglietto: maiuscole ? '«' + A.frase + '»' : sig ? '«' + sig.join(' · ') + '»' : A.frase ? '«' + A.frase + '»' : '',
        regola: maiuscole ? 'Guarda le lettere <b>maiuscole</b> del biglietto: ti dicono l\'ordine.' : sig || A.frase ? 'Le <b>iniziali</b> del biglietto ti dicono l\'ordine delle lettere.' : 'È la parola magica della lezione.',
        /* le parole-guida: una per lettera, nell'ordine giusto; sotto ognuna va la tessera con la stessa iniziale */
        guida: maiuscole ? String(A.frase).split(/[\s,;.:!?'’]+/).filter(function (w) { return /^[A-ZÀ-Ý]/.test(w); }) : sig
      };
    }
    var c = arr(L.concetti).filter(function (x) { var k = pulisci(x.parola_chiave); return k.length >= 4 && k.length <= 9 && x.spiegazione && new RegExp(String(x.parola_chiave).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(x.spiegazione); })[0];
    if (c) return { parola: pulisci(c.parola_chiave), biglietto: '«' + String(c.spiegazione).replace(new RegExp(String(c.parola_chiave).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '_____') + '»', regola: 'La parola segreta è quella che manca nel biglietto.' };
    return { parola: 'STUDIO', biglietto: '«È quello che stai facendo adesso, in sala studio.»', regola: 'Indovina la parola.' };
  }
  function escape(L, R) {
    var C = arr(L.concetti), seg = lettere(L), prove = [], errori = 0, t0 = 0;
    var haSeq = L.sequenza && arr(L.sequenza.passi).length >= 3;
    function conto() { errori++; }
    var VF = arr(L.vero_falso), Q = arr(L.quiz), CO = arr(L.completa), PA = arr(L.parole).filter(function (p) { return p.termine && p.definizione; });
    /* 1. vero o falso, e poi «perché?»: non basta indovinare, bisogna sapere il motivo */
    if (VF.length >= 3) prove.push({ ic: '🖍️', nome: 'La lavagna dello chef', scena: 'Sulla lavagna lo chef ha scritto delle frasi. Per ognuna: è vera o falsa? E soprattutto: perché?', gioca: function (b, f) {
      var spiegate = VF.filter(function (q) { return q.spiegazione; }), d = [];
      mescola(VF).slice(0, 3).forEach(function (q) {
        d.push(daVF(q));
        var altre = mescola(spiegate.filter(function (x) { return x !== q; })).slice(0, 2).map(function (x) { return x.spiegazione; });
        if (q.spiegazione && altre.length === 2) {
          var o = mescola([q.spiegazione].concat(altre));
          d.push({ testo: 'Perché? «' + q.affermazione + '» è ' + (q.vero ? 'vera' : 'falsa') + ' perché…', html: '<small class="st-cont">Perché è ' + (q.vero ? 'vera' : 'falsa') + '?</small><br>«' + esc(q.affermazione) + '»', opz: o, giusta: o.indexOf(q.spiegazione) });
        }
      });
      serie(b, d, f, conto);
    } });
    /* 2. frasi da completare scrivendo la parola, senza suggerimenti */
    if (CO.length >= 2) prove.push({ ic: '📜', nome: 'Il ricettario strappato', scena: 'Nel ricettario mancano delle parole e non ci sono foglietti da scegliere: la parola va scritta. (Un piccolo errore di battitura va bene.)', gioca: function (b, f) {
      scrivi(b, mescola(CO).slice(0, 3).map(function (q) {
        var p = String(q.frase || '').split(/_{2,}/);
        return { html: esc(p[0]) + '<span class="st-buco">?</span>' + esc(p.slice(1).join(' ')), voce: String(q.frase || '').replace(/_{2,}/, ' … '), risposta: q.risposta, altre: arr(q.distrattori) };
      }), f, conto);
    } });
    /* 3. il messaggio cifrato: dalla definizione al termine, da scrivere */
    if (PA.length >= 3) prove.push({ ic: '📨', nome: 'Il messaggio cifrato', scena: 'Sul frigorifero c\'è un biglietto con delle definizioni. Scrivi la parola che descrivono.', gioca: function (b, f) {
      scrivi(b, mescola(PA).slice(0, 3).map(function (p) {
        return { html: '«' + esc(p.definizione) + '»', voce: p.definizione, risposta: p.termine, altre: mescola(PA.filter(function (x) { return x !== p; })).map(function (x) { return x.termine; }) };
      }), f, conto);
    } });
    /* 4. tutte le coppie */
    if (arr(L.abbina).length >= 4) prove.push({ ic: '🗄️', nome: 'I cassetti delle spezie', scena: 'Tutte le etichette sono cadute dai cassetti. Rimettile tutte al posto giusto.', gioca: function (b, f) { abbina(b, mescola(arr(L.abbina)).slice(0, 6), f, conto); } });
    /* 5. la sequenza */
    if (haSeq) prove.push({ ic: '🔢', nome: 'Il lucchetto a combinazione', scena: 'La combinazione è l\'ordine giusto. Metti i passaggi in fila.', gioca: function (b, f) { ordina(b, L.sequenza.titolo, arr(L.sequenza.passi), f, conto); } });
    /* 6. dall'esempio all'idea: riconoscere un concetto in una situazione concreta */
    var conEsempio = C.filter(function (c) { return c.esempio && c.titolo; });
    if (conEsempio.length >= 3 && C.length >= 4) prove.push({ ic: '📦', nome: 'Le scatole misteriose', scena: 'In ogni scatola c\'è un esempio preso dalla vita di tutti i giorni. A quale idea della lezione appartiene?', gioca: function (b, f) {
      serie(b, mescola(conEsempio).slice(0, 3).map(function (c) {
        var o = mescola([c].concat(mescola(C.filter(function (x) { return x !== c; })).slice(0, 3)));
        return { testo: 'A quale idea appartiene questo esempio? ' + c.esempio, html: '<small class="st-cont">A quale idea appartiene?</small><br>📦 «' + esc(c.esempio) + '»', opz: o.map(function (x) { return x.titolo; }), giusta: o.indexOf(c) };
      }), f, conto);
    } });
    else if (C.length >= 3) prove.push({ ic: '📦', nome: 'Le scatole senza etichetta', scena: 'In dispensa ci sono scatole con una descrizione ma senza nome. Riconosci l\'idea giusta.', gioca: function (b, f) { serie(b, daConcetti(C).slice(0, 3), f, conto); } });
    /* 7. lo chef vuole tre risposte giuste di fila */
    var mazzoChef = Q.map(daQuiz).concat(VF.map(daVF));
    if (mazzoChef.length >= 5) prove.push({ ic: '🧑‍🍳', nome: 'Lo chef guardiano', scena: 'Lo chef ti lascia passare solo con 3 risposte giuste DI FILA. Se ne sbagli una, il conto riparte da zero.', gioca: function (b, f) { raffica(b, Q.length >= 3 ? Q.map(daQuiz) : mazzoChef, 3, f, conto); } });
    /* al massimo 6 lucchetti, sempre con lo chef per ultimo */
    var chef = prove.filter(function (p) { return p.ic === '🧑‍🍳'; });
    prove = prove.filter(function (p) { return p.ic !== '🧑‍🍳'; }).slice(0, chef.length ? 5 : 6).concat(chef);
    /* le lettere della parola segreta, distribuite fra i lucchetti */
    var P = seg.parola.split(''), m = Math.min(prove.length, P.length), base = Math.floor(P.length / m), resto = P.length % m, da = 0;
    var tessere = mescola(P.map(function (l, i) { return { l: l, i: i, sig: seg.significati ? seg.significati[i] : '' }; }));
    prove = prove.slice(0, m);
    prove.forEach(function (p, i) { var quante = base + (i < resto ? 1 : 0); p.lettere = tessere.slice(da, da + quante); da += quante; });
    function tessera(t) { return '<span class="fm-tessera"><b>' + esc(t.l) + '</b>' + (t.sig ? '<small>come ' + esc(t.sig) + '</small>' : '') + '</span>'; }
    var aperti = 0;

    R.innerHTML = '<div class="st-palco">' + comeFunziona('🔐', 'Chiusi in dispensa!', 'Lo chef ha chiuso la porta della dispensa e ha nascosto la chiave dietro <b>' + prove.length + ' lucchetti</b>. Per uscire devi dimostrare di sapere: <b>' + esc(L.titolo) + '</b>.', [
      'Apri i lucchetti <b>uno alla volta</b>. Ognuno è una prova diversa: in alcune devi <b>scrivere</b> la risposta, in altre spiegare <b>perché</b>.',
      'Se sbagli compare un <b>aiuto</b> e riprovi. Nessun timer ti mette fretta, ma lo chef finale è severo!',
      'Ogni lucchetto aperto ti dà <b>una o più lettere</b>, che finiscono nel tuo <b>taccuino</b>. Alla porta trovi un <b>biglietto</b>: sotto ogni sua parola metti la lettera con la stessa iniziale, e la porta si apre.'
    ], 'Entra nella dispensa →') + '</div>';
    R.querySelector('.fm-via').onclick = function () { t0 = Date.now(); stanza(); };

    function stanza() {
      S.zitto();
      var trovate = [].concat.apply([], prove.slice(0, aperti).map(function (p) { return p.lettere; }));
      var taccuino = '<div class="fm-taccuino"><p class="fm-tac-t">📒 Il tuo taccuino · ' + trovate.length + ' lettere su ' + P.length + '</p>' +
        (trovate.length ? '<div class="fm-tessere-v">' + trovate.map(tessera).join('') + '</div>' : '<p class="st-nota" style="margin:0">Ancora vuoto: apri il primo lucchetto.</p>') + '</div>';
      R.innerHTML = '<div class="st-palco"><h2>🔐 La dispensa</h2><p class="st-sot">' + (aperti < prove.length ? 'Tocca il lucchetto acceso per aprirlo.' : 'Tutti i lucchetti sono aperti: ora la porta!') + '</p>' +
        taccuino +
        '<div class="fm-lucchetti">' + prove.map(function (p, i) {
          var stato = i < aperti ? 'aperto' : i === aperti ? 'pronto' : 'chiuso';
          return '<button type="button" class="fm-lucchetto ' + stato + '" data-l="' + i + '"' + (stato === 'pronto' ? '' : ' disabled') + '>' +
            '<span class="ic" aria-hidden="true">' + (stato === 'aperto' ? '🔓' : '🔒') + '</span><span class="n">' + (i + 1) + '. ' + esc(p.nome) + '</span>' +
            '<small>' + (stato === 'aperto' ? 'Aperto: ' + (p.lettere.length > 1 ? 'lettere ' : 'lettera ') + esc(p.lettere.map(function (t) { return t.l; }).join(' ')) : stato === 'pronto' ? 'Tocca per aprirlo' : 'Prima apri quello prima') + '</small></button>';
        }).join('') +
        '<button type="button" class="fm-lucchetto porta ' + (aperti >= prove.length ? 'pronto' : 'chiuso') + '" data-porta' + (aperti >= prove.length ? '' : ' disabled') + '><span class="ic" aria-hidden="true">🚪</span><span class="n">La porta</span><small>' + (aperti >= prove.length ? 'Tocca per uscire' : 'Si apre con tutte le lettere') + '</small></button>' +
        '</div></div>';
      var b = R.querySelector('.fm-lucchetto.pronto'); if (b) b.focus();
      R.querySelectorAll('[data-l]').forEach(function (x) { x.onclick = function () { prova(+x.getAttribute('data-l')); }; });
      var porta = R.querySelector('[data-porta]'); if (porta) porta.onclick = finale;
    }
    function prova(i) {
      var p = prove[i];
      R.innerHTML = '<div class="st-palco"><div class="st-card st-entra fm-prova"><p class="st-cont">Lucchetto ' + (i + 1) + ' di ' + prove.length + '</p><h2><span aria-hidden="true">' + p.ic + '</span> ' + esc(p.nome) + '</h2><p class="st-sot">' + esc(p.scena) + '</p><div id="fm-gioco"></div>' +
        '<div class="st-azioni"><button type="button" class="st-btn" data-torna>← Torna alla dispensa</button></div></div></div>';
      R.querySelector('[data-torna]').onclick = stanza;
      p.gioca(R.querySelector('#fm-gioco'), function () {
        aperti = Math.max(aperti, i + 1);
        R.querySelector('#fm-gioco').innerHTML = '<div class="fm-premio st-entra"><div class="ic" aria-hidden="true">🔓</div><p>Lucchetto aperto! Nel taccuino scrivi ' + (p.lettere.length > 1 ? 'queste lettere' : 'questa lettera') + ':</p><div class="fm-tessere-v">' + p.lettere.map(tessera).join('') + '</div>' +
          '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn pieno" data-avanti>' + (aperti < prove.length ? 'Al prossimo lucchetto →' : 'Alla porta! 🚪') + '</button></div></div>';
        R.querySelector('[data-torna]').hidden = true;
        R.querySelector('[data-avanti]').onclick = stanza; R.querySelector('[data-avanti]').focus();
      });
    }
    function finale() {
      var scelte = [], mazzo = mescola(tessere), aiuti = 0, G = seg.guida && seg.guida.length === P.length ? seg.guida : null;
      if (mazzo.every(function (x, k) { return x.i === k; })) mazzo.reverse();
      function parolaGuida(w) { return '<b>' + esc(w.charAt(0)) + '</b>' + esc(w.slice(1)); }
      function disegna(msg) {
        var n = scelte.length;
        R.innerHTML = '<div class="st-palco"><div class="st-card st-entra fm-prova"><h2><span aria-hidden="true">🚪</span> La porta</h2>' +
          (G
            ? '<div class="fm-biglietto"><p class="fm-tac-t">✉️ Il biglietto dello chef</p><p class="st-nota" style="margin:0">Sotto ogni parola del biglietto metti la tessera che comincia con <b>la stessa lettera</b>. Si parte dalla prima parola, a sinistra.</p>' +
                '<div class="fm-guida">' + G.map(function (w, i) {
                  return '<div class="col' + (i === n ? ' ora' : '') + '"><span class="w">' + parolaGuida(w) + '</span><span class="casella' + (scelte[i] ? ' si' : '') + '">' + (scelte[i] ? esc(scelte[i].l) : i === n ? '?' : '') + '</span></div>';
                }).join('') + '</div></div>' +
              (n < P.length ? '<p class="st-sot">Ora tocca la tessera che comincia con <b>' + esc(G[n].charAt(0).toUpperCase()) + '</b>, come «' + esc(G[n]) + '».</p>' : '')
            : '<div class="fm-biglietto"><p class="fm-tac-t">✉️ Il biglietto dello chef</p>' + (seg.biglietto ? '<p class="fm-big-testo">' + esc(seg.biglietto) + '</p>' : '') + '<p class="st-nota" style="margin:0">' + seg.regola + '</p></div>' +
              '<p class="st-sot">Tocca le lettere del taccuino nell\'ordine giusto.</p>' +
              '<div class="fm-lettere grandi">' + P.map(function (_, i) { return '<span class="' + (scelte[i] ? 'si' : '') + '">' + (scelte[i] ? esc(scelte[i].l) : '_') + '</span>'; }).join('') + '</div>') +
          '<p class="fm-tac-t" style="text-align:center;margin-top:.8rem">📒 Le tessere del tuo taccuino</p>' +
          '<div class="fm-tessere fm-tessere-v">' + mazzo.map(function (x, k) { return '<button type="button" class="fm-tessera" data-k="' + k + '"' + (scelte.indexOf(x) >= 0 ? ' disabled' : '') + '><b>' + esc(x.l) + '</b>' + (x.sig ? '<small>come ' + esc(x.sig) + '</small>' : '') + '</button>'; }).join('') + '</div>' +
          '<div class="st-esito" aria-live="polite">' + (msg || '') + '</div>' +
          (G ? '' : '<div class="st-azioni"><button type="button" class="st-btn" data-canc>↺ Ricomincia la parola</button><button type="button" class="st-btn" data-aiuto>💡 Un aiuto</button></div>') + '</div></div>';
        R.querySelectorAll('[data-k]').forEach(function (b) {
          b.onclick = function () {
            var t = mazzo[+b.getAttribute('data-k')];
            if (G) {
              /* con il biglietto-guida la tessera sbagliata non entra, e si dice subito perché */
              if (t.l !== P[scelte.length]) {
                conto(); b.classList.add('no'); setTimeout(function () { b.classList.remove('no'); }, 450);
                R.querySelector('.st-esito').innerHTML = '<div class="st-spiega no">«' + esc(G[scelte.length]) + '» comincia con <b>' + esc(P[scelte.length]) + '</b>, non con ' + esc(t.l) + '. Cerca la tessera con la ' + esc(P[scelte.length]) + '.</div>';
                return;
              }
              scelte.push(t);
              if (scelte.length === P.length) return seg.lettere ? significati() : fuori();
              return disegna();
            }
            scelte.push(t); disegna();
            if (scelte.length === P.length) {
              if (scelte.map(function (x) { return x.l; }).join('') === seg.parola) return seg.lettere ? significati() : fuori();
              conto(); R.querySelector('.st-esito').innerHTML = '<div class="st-spiega no">🔒 La porta non si apre: l\'ordine non è giusto. Rileggi il biglietto, premi «Ricomincia la parola» e riprova.</div>';
            }
          };
        });
        var c = R.querySelector('[data-canc]'); if (c) c.onclick = function () { scelte = []; disegna(); };
        /* un aiuto alla volta: ogni volta si scopre la lettera successiva */
        var a = R.querySelector('[data-aiuto]'); if (a) a.onclick = function () {
          aiuti = Math.min(P.length - 1, aiuti + 1);
          R.querySelector('.st-esito').innerHTML = '<div class="st-spiega">💡 La parola comincia così: <b>' + esc(seg.parola.slice(0, aiuti)) + '…</b></div>';
        };
      }
      disegna();
    }
    /* la porta ha una seconda serratura: cosa vuol dire ogni lettera della parola magica */
    function significati() {
      R.innerHTML = '<div class="st-palco"><div class="st-card st-entra fm-prova"><h2><span aria-hidden="true">🚪</span> L\'ultima serratura</h2>' +
        '<p class="st-sot">La parola è giusta: <b>' + esc(seg.parola) + '</b>! Ma la porta ha un\'ultima serratura: senza guardare il taccuino, abbina ogni lettera a quello che vuol dire.</p><div id="fm-gioco"></div></div></div>';
      abbina(R.querySelector('#fm-gioco'), seg.lettere.map(function (l, i) { return { sinistra: (i + 1) + ' · ' + l.lettera, destra: l.significato }; }), fuori, conto);
    }
    function fuori() {
      var min = Math.max(1, Math.round((Date.now() - t0) / 60000)), chiavi = errori <= 3 ? 3 : errori <= 8 ? 2 : 1;
      S.coriandoli();
      R.innerHTML = '<div class="st-palco"><div class="st-card st-finale st-entra"><div class="st-medaglia">🗝️</div><h2>Sei fuori dalla dispensa!</h2>' +
        '<p class="st-sot">La parola segreta era <b>' + esc(seg.parola) + '</b>.</p>' +
        '<div class="st-stelle">' + [0, 1, 2].map(function (k) { return '<span style="animation-delay:' + (0.3 + k * 0.25) + 's">' + (k < chiavi ? '🔑' : '▫️') + '</span>'; }).join('') + '</div>' +
        '<p class="st-nota">Circa ' + min + (min === 1 ? ' minuto' : ' minuti') + ' · ' + (errori ? errori + (errori === 1 ? ' tentativo a vuoto' : ' tentativi a vuoto') : 'nessun errore!') + '</p>' +
        '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn pieno" data-ancora>🔁 Rigioca (domande diverse)</button></div></div></div>';
      R.querySelector('[data-ancora]').onclick = function () { escape(L, R); };
    }
  }

  /* ═══════════════ 🗺️ COSTRUISCI LA MAPPA ═══════════════ */
  /* le 8 caselle intorno al centro di una griglia 3×3, in senso orario partendo dall'alto */
  var GIRO = [[1, 2], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [2, 1], [1, 1]];
  function primaFrase(t) { var m = String(t || '').match(/^.*?[.!?](\s|$)/); return (m ? m[0] : String(t || '')).trim(); }
  function mappa(L, R, livello) {
    var C = arr(L.concetti).slice(0, 8), n = C.length, posti = {}, errori = 0, cur = null, scelte = [], sbagliate = 0;
    if (n < 2) { R.innerHTML = '<div class="st-palco"><div class="st-card">Questa lezione ha troppe poche idee chiave per una mappa.</div></div>'; return; }
    var pos = C.map(function (_, i) { return GIRO[Math.round(i * 8 / n) % 8]; });
    var titoloGioco = livello === 2 ? 'La mappa a memoria' : 'Costruisci la mappa';
    function aiuto(c) {
      if (livello === 2) { var t = String(c.titolo || ''); return esc(c.emoji || '💡') + ' <b>' + esc(t.charAt(0)) + '</b>…'; }
      return esc(c.emoji || '💡') + ' ' + esc(primaFrase(c.spiegazione));
    }
    /* ciò che legge il pulsante 🔊: la domanda, l'indizio e le tre risposte */
    function leggibile(c) {
      return (livello === 2 ? 'Quale idea è? Comincia con la lettera ' + String(c.titolo || '').charAt(0) + '.' : 'Quale idea corrisponde a questa frase? ' + primaFrase(c.spiegazione)) +
        ' Le risposte sono: ' + scelte.map(function (k) { return C[k].titolo; }).join('; ') + '.';
    }
    function prossimo() { for (var i = 0; i < n; i++) if (!posti[i]) return i; return null; }
    /* tre risposte: quella giusta e due diverse (prima quelle ancora da mettere) */
    function opzioni(i) {
      var altri = C.map(function (_, k) { return k; }).filter(function (k) { return k !== i; });
      var dis = mescola(altri.filter(function (k) { return !posti[k]; })).concat(mescola(altri.filter(function (k) { return posti[k]; }))).slice(0, 2);
      return mescola([i].concat(dis));
    }
    function vai(i) { cur = i; scelte = opzioni(i); sbagliate = 0; }
    function inizio() {
      R.innerHTML = '<div class="st-palco">' + comeFunziona('🗺️', titoloGioco, livello === 2 ? 'Stessa mappa, ma senza la frase di aiuto: ti restano l\'immagine e la <b>prima lettera</b>.' : 'Al centro c\'è l\'argomento. Intorno ci sono le idee chiave: le riempi una alla volta.', [
        'In alto leggi un <b>indizio</b>: ti dice di quale idea si parla.',
        'Tra <b>tre risposte</b> tocca quella giusta: la casella della mappa si riempie.',
        'Se sbagli non succede nulla: ricevi un <b>suggerimento</b> e riprovi.'
      ], 'Inizia la mappa →') + '</div>';
      R.querySelector('.fm-via').onclick = function () { vai(prossimo()); disegna(); };
    }
    function disegna() {
      var mancano = C.filter(function (c, i) { return !posti[i]; }).length, c = cur === null ? null : C[cur];
      S.zitto();
      R.innerHTML = '<div class="st-palco"><h2>🗺️ ' + titoloGioco + '</h2>' +
        '<p class="st-sot">' + (mancano ? 'Tocca la risposta giusta: si riempie la casella col bordo giallo. Mancano <b>' + mancano + '</b>.' : 'Mappa completa! 🎉') + '</p>' +
        (mancano ? '<div class="st-card fm-quesito st-entra">' + S.tastoVoce(leggibile(c)) +
          '<p class="st-cont">' + (n - mancano + 1) + ' di ' + n + '</p>' +
          '<p class="st-dom">' + (livello === 2 ? 'Quale idea è? Ti aiutano l\'immagine e l\'iniziale.' : 'Quale idea corrisponde a questa frase?') + '</p>' +
          '<p class="fm-indizio">' + aiuto(c) + '</p>' +
          '<div class="st-scelte" role="group" aria-label="Le risposte">' + scelte.map(function (k) {
            return '<button type="button" class="st-scelta" data-r="' + k + '">' + esc(C[k].titolo) + '</button>';
          }).join('') + '</div><div class="st-esito" aria-live="polite"></div></div>' : '') +
        '<div class="fm-mappa">' +
          '<div class="fm-centro"><span aria-hidden="true">' + esc(L.icona || '📚') + '</span>' + esc(L.titolo) + '</div>' +
          C.map(function (x, i) {
            return '<button type="button" class="fm-nodo' + (posti[i] ? ' ok' : '') + (i === cur && !posti[i] ? ' cur' : '') + '" data-n="' + i + '" style="--r:' + pos[i][0] + ';--c:' + pos[i][1] + '"' + (posti[i] ? ' disabled' : '') + (i === cur && !posti[i] ? ' aria-current="true"' : '') + '>' +
              (posti[i] ? '<b class="tit">' + esc(x.titolo) + '</b>' : '<span class="vuoto">?</span>') + '<span class="aiuto">' + aiuto(x) + '</span></button>';
          }).join('') +
        '</div>' +
        '<div id="fm-fine"></div></div>';
      R.querySelectorAll('[data-r]').forEach(function (b) {
        b.onclick = function () {
          var k = +b.getAttribute('data-r');
          if (k === cur) { posti[cur] = true; toast(S.pesca(S.BRAVO)); var p = prossimo(); if (p !== null) vai(p); else cur = null; disegna(); return; }
          errori++; sbagliate++; b.classList.add('no'); b.disabled = true;
          var nodo = R.querySelector('.fm-nodo[data-n="' + cur + '"]'); if (nodo) { nodo.classList.add('no'); setTimeout(function () { nodo.classList.remove('no'); }, 450); }
          var t = String(C[cur].titolo || ''), lettere = Math.min(t.length - 1, sbagliate + (livello === 2 ? 1 : 0));
          R.querySelector('.st-esito').innerHTML = '<div class="st-spiega no">🤔 Non è questa. <br>💡 Suggerimento: il titolo comincia con <b>«' + esc(t.slice(0, lettere)) + '…»</b>' +
            (livello === 2 ? '<br>Rileggi: ' + esc(primaFrase(C[cur].spiegazione)) : '') + '</div>';
        };
      });
      /* il pulsante 🔊 si accende e si spegne con lo stesso tocco */
      R.querySelectorAll('.fm-quesito .st-leggi').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); S.leggi(b.getAttribute('data-leggi'), b); }; });
      /* si può anche scegliere da sé la casella da riempire */
      R.querySelectorAll('[data-n]').forEach(function (b) {
        b.onclick = function () { var i = +b.getAttribute('data-n'); if (posti[i] || i === cur) return; vai(i); disegna(); };
      });
      if (!mancano) fine();
    }
    function fine() {
      S.coriandoli();
      var voce = L.titolo + '. ' + C.map(function (c) { return c.titolo + ': ' + c.spiegazione; }).join(' ');
      R.querySelector('#fm-fine').innerHTML = '<div class="st-card st-finale st-entra"><div class="st-medaglia">🗺️</div><h2>Mappa completata!</h2><p class="st-sot">' + (errori ? errori + (errori === 1 ? ' tentativo a vuoto' : ' tentativi a vuoto') : 'Nessun errore!') + '</p>' +
        '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn" data-leggi="' + esc(voce) + '">🔊 Ascolta la mappa</button>' +
        (livello === 2 ? '<button type="button" class="st-btn pieno" data-ancora>🔁 Rifai a memoria</button>' : '<button type="button" class="st-btn pieno" data-due>🧠 Livello 2: a memoria →</button>') + '</div></div>';
      var l = R.querySelector('[data-leggi]'); l.onclick = function () { S.leggi(l.getAttribute('data-leggi'), l); };
      var d = R.querySelector('[data-due]'); if (d) d.onclick = function () { mappa(L, R, 2); };
      var a = R.querySelector('[data-ancora]'); if (a) a.onclick = function () { mappa(L, R, 2); };
    }
    inizio();
  }

  /* ═══════════════ 🏆 SFIDA A SQUADRE (LIM) ═══════════════ */
  var SQUADRE = [['🔴', 'Rossi'], ['🔵', 'Blu'], ['🟢', 'Verdi'], ['🟡', 'Gialli']];
  function squadre(L, R) {
    var pool = arr(L.quiz).map(daQuiz).concat(arr(L.vero_falso).map(daVF));
    if (pool.length < 3) pool = pool.concat(daConcetti(arr(L.concetti)));
    var conf = { n: 2, domande: Math.min(10, pool.length), tempo: 0 }, gioco = null, timer = null;
    R.classList.add('fm-lim-radice');

    function impostazioni() {
      clearInterval(timer);
      var tagli = [6, 10, 15].filter(function (x) { return x < pool.length; }).concat(Math.min(pool.length, 20)); /* l'ultima scelta: tutte */
      if (tagli.indexOf(conf.domande) < 0) conf.domande = tagli.indexOf(10) >= 0 ? 10 : tagli[tagli.length - 1];
      R.innerHTML = '<div class="st-palco">' + comeFunziona('🏆', 'Sfida a squadre', 'Da fare <b>alla LIM</b> (o al proiettore) con tutta la classe, su: <b>' + esc(L.titolo) + '</b>.', [
        'Dividete la classe in squadre. A ogni domanda <b>tocca a una squadra</b>, a turno.',
        'La squadra risponde a voce; il docente <b>tocca sulla LIM</b> la risposta detta. Giusta: 1 punto.',
        'Se sbaglia, scatta il <b>rubapalla</b>: la squadra successiva può rispondere e prendersi il punto.'
      ], 'Prepara la sfida ↓') +
        '<div class="st-card fm-imp" id="fm-imp" hidden>' +
          '<h3>1. Quante squadre?</h3><div class="fm-scelte" data-g="n">' + [2, 3, 4].map(function (x) { return '<button type="button" aria-pressed="' + (conf.n === x) + '" data-v="' + x + '">' + x + '</button>'; }).join('') + '</div>' +
          '<div class="fm-nomi">' + SQUADRE.map(function (s, i) { return '<label' + (i < conf.n ? '' : ' hidden') + '><span aria-hidden="true">' + s[0] + '</span><input type="text" maxlength="20" value="' + esc(s[1]) + '" data-nome="' + i + '" aria-label="Nome della squadra ' + (i + 1) + '"/></label>'; }).join('') + '</div>' +
          '<h3>2. Quante domande?</h3><div class="fm-scelte" data-g="domande">' + tagli.map(function (x) { return '<button type="button" aria-pressed="' + (conf.domande === x) + '" data-v="' + x + '">' + x + '</button>'; }).join('') + '</div>' +
          '<h3>3. Tempo per rispondere</h3><div class="fm-scelte" data-g="tempo">' + [[0, 'Senza tempo'], [30, '30 secondi'], [60, '1 minuto']].map(function (x) { return '<button type="button" aria-pressed="' + (conf.tempo === x[0]) + '" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
          '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn oro" data-parti>🏁 Si comincia!</button></div>' +
          '<p class="st-nota" style="text-align:center">Consiglio: premi <b>⛶ Schermo intero</b> durante la sfida, così si legge anche dal fondo dell\'aula.</p>' +
        '</div></div>';
      R.querySelector('.fm-via').onclick = function () { var b = R.querySelector('#fm-imp'); b.hidden = false; this.parentNode.remove(); b.scrollIntoView({ behavior: 'smooth' }); };
      R.querySelectorAll('.fm-scelte').forEach(function (g) {
        g.onclick = function (e) {
          var b = e.target.closest('[data-v]'); if (!b) return;
          conf[g.getAttribute('data-g')] = +b.getAttribute('data-v');
          g.querySelectorAll('[data-v]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
          R.querySelectorAll('.fm-nomi label').forEach(function (l, i) { l.hidden = i >= conf.n; });
        };
      });
      R.querySelector('[data-parti]').onclick = function () {
        var nomi = [].map.call(R.querySelectorAll('[data-nome]'), function (x, i) { return x.value.trim() || SQUADRE[i][1]; });
        gioco = { sq: SQUADRE.slice(0, conf.n).map(function (s, i) { return { ic: s[0], nome: nomi[i], punti: 0 }; }), dom: mescola(pool).slice(0, conf.domande), k: 0 };
        domanda();
      };
    }
    function tabellone(turno) {
      return '<div class="fm-tab">' + gioco.sq.map(function (s, i) { return '<div class="' + (i === turno ? 'turno' : '') + '"><span>' + s.ic + ' ' + esc(s.nome) + '</span><b>' + s.punti + '</b></div>'; }).join('') + '</div>';
    }
    function domanda() {
      clearInterval(timer);
      if (gioco.k >= gioco.dom.length) return podio();
      var d = gioco.dom[gioco.k], turno = gioco.k % gioco.sq.length, chi = turno, finita = false, LET = ['A', 'B', 'C', 'D'];
      R.innerHTML = '<div class="fm-lim">' +
        '<div class="fm-lim-su"><span>Domanda ' + (gioco.k + 1) + ' di ' + gioco.dom.length + '</span><button type="button" class="st-btn" data-schermo>⛶ Schermo intero</button></div>' +
        tabellone(turno) +
        '<p class="fm-turno" aria-live="polite">Risponde: <b>' + gioco.sq[turno].ic + ' ' + esc(gioco.sq[turno].nome) + '</b></p>' +
        (conf.tempo ? '<div class="fm-tempo"><i></i></div>' : '') +
        '<p class="fm-domanda">' + (d.vf ? '<small>Vero o falso?</small><br>' : '') + (d.html || esc(d.testo)) + '</p>' +
        '<div class="fm-opz' + (d.vf ? ' due' : '') + '">' + d.opz.map(function (o, i) { return '<button type="button" data-o="' + i + '"><span class="l">' + (d.vf ? '' : LET[i]) + '</span>' + esc(o) + '</button>'; }).join('') + '</div>' +
        '<div class="fm-esito" aria-live="polite"></div></div>';
      R.querySelector('[data-schermo]').onclick = schermo;
      /* il pulsante «Prossima domanda» sta in fondo e sparisce: senza questo la pagina resta in basso, sul piè di pagina */
      R.scrollIntoView({ block: 'start' });
      if (conf.tempo) {
        var tmp = conf.tempo * (window.AULA_SUPPORTI && AULA_SUPPORTI.ha('te') ? 1.5 : 1), fine = Date.now() + tmp * 1000, barra = R.querySelector('.fm-tempo i');
        timer = setInterval(function () {
          var resto = fine - Date.now(); barra.style.width = Math.max(0, resto / (tmp * 10)) + '%';
          if (resto <= 0) { clearInterval(timer); if (!finita) svela('⏰ Tempo scaduto!'); }
        }, 200);
      }
      function svela(msg, chiPrende) {
        finita = true; clearInterval(timer);
        R.querySelectorAll('[data-o]').forEach(function (b) { b.disabled = true; if (+b.getAttribute('data-o') === d.giusta) b.classList.add('ok'); });
        if (chiPrende != null) { gioco.sq[chiPrende].punti++; S.coriandoli(); }
        R.querySelector('.fm-tab').outerHTML = tabellone(-1);
        R.querySelector('.fm-esito').innerHTML = '<p class="fm-msg">' + msg + '</p>' + (d.spiega ? '<p class="fm-spiega">💡 ' + esc(d.spiega) + '</p>' : '') +
          '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn oro" data-prossima>' + (gioco.k + 1 < gioco.dom.length ? 'Prossima domanda →' : 'Vediamo la classifica 🏆') + '</button></div>';
        var p = R.querySelector('[data-prossima]'); p.onclick = function () { gioco.k++; domanda(); }; p.focus();
      }
      R.querySelectorAll('[data-o]').forEach(function (b) {
        b.onclick = function () {
          if (finita) return;
          var i = +b.getAttribute('data-o');
          if (i === d.giusta) return svela('✅ Giusto! Un punto a ' + gioco.sq[chi].ic + ' ' + esc(gioco.sq[chi].nome), chi);
          b.classList.add('no'); b.disabled = true;
          var restano = R.querySelectorAll('[data-o]:not(:disabled)').length;
          if (chi === turno && gioco.sq.length > 1 && restano > 1) {
            chi = (turno + 1) % gioco.sq.length;
            R.querySelector('.fm-turno').innerHTML = '🔄 <b>Rubapalla!</b> Ora può rispondere: <b>' + gioco.sq[chi].ic + ' ' + esc(gioco.sq[chi].nome) + '</b>';
            R.querySelector('.fm-tab').outerHTML = tabellone(chi);
          } else svela('❌ Risposta sbagliata. Ecco quella giusta, in verde.');
        };
      });
    }
    function podio() {
      var ord = gioco.sq.slice().sort(function (a, b) { return b.punti - a.punti; }), top = ord[0].punti, vincitori = ord.filter(function (s) { return s.punti === top; });
      S.coriandoli();
      R.innerHTML = '<div class="fm-lim"><div class="st-medaglia" style="text-align:center">🏆</div><h2 class="fm-domanda" style="margin-top:0">' +
        (vincitori.length > 1 ? 'Pareggio!' : 'Vince la squadra ' + vincitori[0].ic + ' ' + esc(vincitori[0].nome) + '!') + '</h2>' +
        '<ol class="fm-podio">' + ord.map(function (s) { var pos = ord.filter(function (x) { return x.punti > s.punti; }).length; /* a pari punti, stessa medaglia */ return '<li><span>' + ['🥇', '🥈', '🥉', '4°'][pos] + '</span><span>' + s.ic + ' ' + esc(s.nome) + '</span><b>' + s.punti + '</b></li>'; }).join('') + '</ol>' +
        '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn oro" data-ancora>🔁 Un\'altra partita</button></div></div>';
      R.querySelector('[data-ancora]').onclick = impostazioni;
      R.scrollIntoView({ block: 'start' });
    }
    function schermo() {
      var el = R.closest('main') || R;
      if (document.fullscreenElement) document.exitFullscreen();
      else if (el.requestFullscreen) el.requestFullscreen().catch(function () { toast('Questo browser non permette lo schermo intero'); });
      else toast('Questo browser non permette lo schermo intero');
    }
    /* tastiera della LIM: A B C D per le risposte, Invio per andare avanti */
    document.addEventListener('keydown', function tasti(e) {
      if (!document.body.contains(R)) return document.removeEventListener('keydown', tasti);
      if (!R.querySelector('.fm-lim') || /input|textarea|select/i.test((e.target.tagName || ''))) return;
      var k = 'ABCD'.indexOf(e.key.toUpperCase()), b = k >= 0 ? R.querySelector('[data-o="' + k + '"]') : null;
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
    });
    impostazioni();
  }

  /* ═══════════════ 🔍 CACCIA ALL'ERRORE ═══════════════ */
  /* Il riassunto di un compagno distratto: alcune frasi sono giuste, altre hanno un errore.
     Le frasi sbagliate vengono dai «vero o falso» falsi e dalle frasi da completare con la parola sbagliata. */
  function caccia(L, R) {
    var VF = arr(L.vero_falso), CO = arr(L.completa).filter(function (q) { return q.risposta && arr(q.distrattori).length && /_{2,}/.test(q.frase); });
    function riempi(q, parola) { return String(q.frase).replace(/_{2,}/, parola); }
    var sbagliate = [], giuste = [];
    mescola(CO).forEach(function (q, i) {
      if (i % 2 === 0) { var d = S.pesca(arr(q.distrattori)); sbagliate.push({ testo: riempi(q, d), errore: true, sbagliata: d, giusta: q.risposta, opz: mescola([q.risposta].concat(arr(q.distrattori).slice(0, 2))), corretta: riempi(q, q.risposta) }); }
      else giuste.push({ testo: riempi(q, q.risposta) });
    });
    VF.forEach(function (q) { if (q.vero) giuste.push({ testo: q.affermazione }); else sbagliate.push({ testo: q.affermazione, errore: true, spiega: q.spiegazione }); });
    var N = Math.min(3, sbagliate.length);
    var frasi = mescola(mescola(sbagliate).slice(0, N).concat(mescola(giuste).slice(0, Math.max(3, 7 - N))));
    if (!N) { R.innerHTML = '<div class="st-palco"><div class="st-card">Questa lezione non ha abbastanza frasi per la caccia all\'errore.</div></div>'; return; }
    var trovati = 0, controllate = {}, sviste = 0;
    R.innerHTML = '<div class="st-palco">' + comeFunziona('🔍', 'Caccia all\'errore', 'Un compagno distratto ha scritto il riassunto di <b>' + esc(L.titolo) + '</b>, ma ha fatto <b>' + N + (N === 1 ? ' errore' : ' errori') + '</b>.', [
      'Leggi le frasi con calma, una alla volta. Puoi ascoltarle con 🔊.',
      'Quando trovi una frase <b>sbagliata</b>, toccala.',
      'Poi <b>correggila</b>: scegli la parola giusta oppure leggi perché è sbagliata. Trova tutti gli errori!'
    ], 'Apri il quaderno →') + '</div>';
    R.querySelector('.fm-via').onclick = function () { disegna(); };
    function disegna(msg) {
      R.innerHTML = '<div class="st-palco"><h2>🔍 Il quaderno del compagno</h2><p class="st-sot">Errori trovati: <b>' + trovati + ' di ' + N + '</b>. Tocca una frase che secondo te è sbagliata.</p>' +
        '<div class="fm-quaderno">' + frasi.map(function (f, i) {
          var st = f.fatta ? 'corretta' : controllate[i] ? 'giusta' : '';
          return '<div class="fm-riga ' + st + '"><button type="button" class="fm-frase" data-f="' + i + '"' + (st ? ' disabled' : '') + '><span class="n">' + (i + 1) + '</span><span class="t">' + (f.fatta && f.corretta ? esc(f.corretta) : esc(f.testo)) + '</span>' +
            (st === 'corretta' ? '<span class="tag">✏️ corretta</span>' : st === 'giusta' ? '<span class="tag">✔ era giusta</span>' : '') + '</button>' + S.tastoVoce(f.fatta && f.corretta ? f.corretta : f.testo) + '</div>' +
            (f.fatta && f.spiega && !f.corretta ? '<p class="fm-nota-err">💡 ' + esc(f.spiega) + '</p>' : '');
        }).join('') + '</div><div id="fm-correggi" aria-live="polite">' + (msg || '') + '</div></div>';
      R.querySelectorAll('.fm-riga .st-leggi').forEach(function (b) { b.onclick = function () { S.leggi(b.getAttribute('data-leggi'), b); }; });
      R.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { tocca(+b.getAttribute('data-f')); }; });
    }
    function tocca(i) {
      var f = frasi[i], box;
      if (!f.errore) { controllate[i] = true; sviste++; disegna('<div class="st-spiega no">🙂 Questa frase è giusta! Il compagno qui non ha sbagliato. Cerca ancora.</div>'); return; }
      if (f.opz) {
        disegna(); box = R.querySelector('#fm-correggi');
        box.innerHTML = '<div class="st-card st-entra"><p class="st-dom" style="padding:0">🎯 Trovato! Nella frase ' + (i + 1) + ' la parola sbagliata è <b class="fm-barrata">' + esc(f.sbagliata) + '</b>. Qual è quella giusta?</p><div class="st-chips">' +
          f.opz.map(function (o) { return '<button type="button" class="st-scelta">' + esc(o) + '</button>'; }).join('') + '</div></div>';
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
        box.querySelectorAll('.st-scelta').forEach(function (b) {
          b.onclick = function () {
            if (b.textContent !== f.giusta) { b.classList.add('no'); b.disabled = true; sviste++; return; }
            f.fatta = true; trovati++; toast(S.pesca(S.BRAVO)); avanti();
          };
        });
      } else { f.fatta = true; trovati++; toast('🎯 Trovato!'); avanti(); }
    }
    function avanti() {
      if (trovati < N) return disegna();
      disegna(); S.coriandoli();
      R.querySelector('#fm-correggi').innerHTML = '<div class="st-card st-finale st-entra"><div class="st-medaglia">🔍</div><h2>Tutti gli errori trovati!</h2><p class="st-sot">' + (sviste ? sviste + (sviste === 1 ? ' tentativo a vuoto' : ' tentativi a vuoto') : 'Nessun tentativo a vuoto: occhio di falco!') + '</p>' +
        '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn pieno" data-ancora>🔁 Un altro quaderno</button></div></div>';
      R.querySelector('[data-ancora]').onclick = function () { caccia(L, R); };
    }
  }

  /* ═══════════════ 🎭 INTERVISTA IMPOSSIBILE ═══════════════ */
  /* Se la lezione ha «intervista» (personaggio + domande), si usa quella; altrimenti l'ospite è l'argomento stesso
     e le domande sono le flashcard. */
  function intervista(L, R) {
    var I = L.intervista || {}, D = arr(I.domande).filter(function (d) { return d && d.domanda && d.risposta && arr(d.sbagliate).length; });
    var ospite = I.personaggio, chi = I.chi, ic = I.emoji || '🎭';
    if (D.length < 3) {
      var F = arr(L.flashcard).filter(function (f) { return f.fronte && f.retro; });
      if (F.length < 3) { R.innerHTML = '<div class="st-palco"><div class="st-card">Questa lezione non ha abbastanza materiale per un\'intervista.</div></div>'; return; }
      ospite = L.titolo + ' in persona'; chi = 'L\'argomento di oggi, venuto in studio a rispondere alle tue domande.'; ic = L.icona || '🎭';
      D = mescola(F).slice(0, 6).map(function (f) { return { domanda: f.fronte, risposta: f.retro, sbagliate: mescola(F.filter(function (x) { return x !== f; })).slice(0, 2).map(function (x) { return x.retro; }) }; });
    }
    D = D.slice(0, 6);
    var k = 0, chat = [], sbagli = 0;
    R.innerHTML = '<div class="st-palco">' + comeFunziona('🎙️', 'Intervista impossibile', 'Oggi in studio c\'è un ospite speciale: <b>' + esc(ic + ' ' + ospite) + '</b>. ' + esc(chi || ''), [
      'Tu sei il <b>giornalista</b>: fai una domanda alla volta.',
      'Il microfono gracchia e senti <b>tre risposte</b>: tocca quella che l\'ospite ha detto davvero.',
      'Ogni battuta si ascolta con 🔊, anche le tre risposte prima di scegliere. Alla fine rileggi o ascolti tutta l\'intervista.'
    ], 'Accendi il microfono 🎙️') + '</div>';
    R.querySelector('.fm-via').onclick = giro;
    function bolle() {
      return '<div class="fm-chat">' + '<div class="fm-ospite"><span class="av" aria-hidden="true">' + esc(ic) + '</span><b>' + esc(ospite) + '</b></div>' +
        chat.map(function (m) { return '<div class="fm-bolla ' + m.da + '"><small>' + (m.da === 'io' ? '🎤 Tu' : esc(ic + ' ' + ospite)) + '</small>' + esc(m.t) + ' <button type="button" class="fm-ascolta" data-leggi="' + esc(m.t) + '" aria-label="Ascolta la battuta" title="Ascolta">🔊</button></div>'; }).join('') + '</div>';
    }
    /* ogni battuta, e le tre risposte prima di scegliere, si ascoltano con 🔊 */
    function voci() { R.querySelectorAll('[data-leggi]').forEach(function (b) { b.onclick = function () { S.leggi(b.getAttribute('data-leggi'), b); }; }); }
    function giro() {
      if (k >= D.length) return fine();
      var d = D[k], opz = mescola([d.risposta].concat(arr(d.sbagliate).slice(0, 2)));
      chat.push({ da: 'io', t: d.domanda });
      R.innerHTML = '<div class="st-palco"><h2>🎙️ In onda</h2><p class="st-cont">Domanda ' + (k + 1) + ' di ' + D.length + '</p>' + bolle() +
        '<p class="st-sot" style="margin-top:.8rem">Che cosa ha risposto ' + esc(ospite) + '? <button type="button" class="st-btn fm-tre" data-leggi="' + esc(opz.map(function (o, i) { return ['Prima', 'Seconda', 'Terza'][i] + ' risposta: ' + o; }).join('. ')) + '">🔊 Ascolta le tre risposte</button></p><div class="st-scelte">' + opz.map(function (o, i) { return '<button type="button" class="st-scelta" data-i="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div><div class="st-esito" aria-live="polite"></div></div>';
      var ultima = R.querySelector('.fm-bolla:last-child'); if (ultima) ultima.scrollIntoView({ block: 'center' });
      voci();
      R.querySelectorAll('[data-i]').forEach(function (b) {
        b.onclick = function () {
          if (opz[+b.getAttribute('data-i')] === d.risposta) { chat.push({ da: 'lui', t: d.risposta }); k++; toast(S.pesca(S.BRAVO)); giro(); }
          else { sbagli++; b.classList.add('no'); b.disabled = true; R.querySelector('.st-esito').innerHTML = '<div class="st-spiega no">🎙️ «No no, non l\'ho mai detto!» Riprova.</div>'; }
        };
      });
    }
    function fine() {
      S.coriandoli();
      var testo = chat.map(function (m) { return (m.da === 'io' ? 'Domanda: ' : ospite + ': ') + m.t; }).join(' ');
      R.innerHTML = '<div class="st-palco"><div class="st-card st-finale st-entra"><div class="st-medaglia">📰</div><h2>Intervista in pagina!</h2><p class="st-sot">' + (sbagli ? sbagli + (sbagli === 1 ? ' risposta sbagliata' : ' risposte sbagliate') + ' scartata lungo la strada.' : 'Nessuna risposta sbagliata: giornalismo di precisione!') + '</p>' +
        '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn" data-leggi="' + esc(testo) + '">🔊 Ascolta l\'intervista</button><button type="button" class="st-btn pieno" data-ancora>🔁 Rifai l\'intervista</button></div></div>' +
        '<h3>📰 L\'intervista completa</h3>' + bolle() + '</div>';
      voci();
      R.querySelector('[data-ancora]').onclick = function () { intervista(L, R); };
    }
  }

  /* ═══════════════ ⚡ IL MINUTO ═══════════════ */
  /* Quante risposte giuste in un minuto (o in un minuto e mezzo, con più calma). Alla fine: il record e gli errori da ripassare. */
  function minuto(L, R) {
    var pool = arr(L.vero_falso).map(daVF).concat(arr(L.quiz).map(daQuiz), arr(L.completa).map(daCompleta));
    if (pool.length < 5) { R.innerHTML = '<div class="st-palco"><div class="st-card">Questa lezione non ha abbastanza domande per «Il minuto».</div></div>'; return; }
    var chiave = 'studio-minuto-' + (L.titolo || ''), record = 0;
    try { record = +localStorage.getItem(chiave) || 0; } catch (e) {}
    R.innerHTML = '<div class="st-palco">' + comeFunziona('⚡', 'Il minuto', 'Quante risposte giuste riesci a dare prima che finisca il tempo?' + (record ? ' Il tuo record è <b>' + record + '</b>.' : ''), [
      'Scegli il tempo: <b>60 secondi</b>, oppure <b>90 secondi</b> se vuoi più calma.',
      'Rispondi più domande che puoi. Sbagliare non toglie punti: si passa subito alla prossima.',
      'Alla fine vedi il tuo punteggio e <b>le domande sbagliate, con la risposta giusta</b>, da ripassare.'
    ], 'Scegli il tempo ↓') + '<div class="st-azioni" style="justify-content:center" id="fm-tempi" hidden><button type="button" class="st-btn oro" data-s="60">⚡ 60 secondi</button><button type="button" class="st-btn" data-s="90">🐢 90 secondi</button></div></div>';
    R.querySelector('.fm-via').onclick = function () { R.querySelector('#fm-tempi').hidden = false; this.parentNode.remove(); R.querySelector('[data-s]').focus(); };
    R.querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { via(+b.getAttribute('data-s')); }; });
    function via(sec) {
      if (window.AULA_SUPPORTI && AULA_SUPPORTI.ha('te')) sec = Math.round(sec * 1.5);
      var mazzo = mescola(pool), k = 0, giuste = 0, errori = [], fineT = Date.now() + sec * 1000, finito = false, timer;
      R.innerHTML = '<div class="st-palco"><div class="fm-crono-box"><div class="fm-crono"><div class="fm-crono-n"><span id="fm-sec">' + sec + '</span><small>secondi</small></div><div class="fm-crono-p">✅ <b id="fm-punti">0</b></div></div><div class="fm-tempo"><i></i></div></div><div id="fm-q"></div></div>';
      R.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var barra = R.querySelector('.fm-tempo i');
      timer = setInterval(function () {
        if (!document.body.contains(R)) return clearInterval(timer);
        var resto = Math.max(0, fineT - Date.now());
        R.querySelector('#fm-sec').textContent = Math.ceil(resto / 1000); barra.style.width = (resto / (sec * 10)) + '%';
        if (!resto) { clearInterval(timer); fine(); }
      }, 200);
      function una() {
        if (finito) return;
        if (k >= mazzo.length) { mazzo = mescola(pool); k = 0; }
        var d = mazzo[k++], q = R.querySelector('#fm-q');
        q.innerHTML = '<div class="fm-dom">' + '<p class="st-dom">' + (d.vf ? '<small class="st-cont">Vero o falso?</small><br>' : '') + (d.html || esc(d.testo)) + '</p><div class="' + (d.vf ? 'st-vf' : d.chips ? 'st-chips' : 'st-scelte') + '">' + d.opz.map(function (o, i) { return '<button type="button" class="st-scelta" data-i="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div></div>';
        q.querySelectorAll('[data-i]').forEach(function (b) {
          b.onclick = function () {
            q.querySelectorAll('[data-i]').forEach(function (x) { x.disabled = true; });
            S.esito(d.testo, +b.getAttribute('data-i') === d.giusta);
            if (+b.getAttribute('data-i') === d.giusta) { giuste++; b.classList.add('ok'); R.querySelector('#fm-punti').textContent = giuste; }
            else { b.classList.add('no'); q.querySelectorAll('[data-i]')[d.giusta].classList.add('ok'); errori.push(d); }
            setTimeout(una, 450);
          };
        });
      }
      function fine() {
        finito = true;
        var nuovo = giuste > record; if (nuovo) { record = giuste; try { localStorage.setItem(chiave, giuste); } catch (e) {} S.coriandoli(); }
        var visti = [];
        R.innerHTML = '<div class="st-palco"><div class="st-card st-finale st-entra"><div class="st-medaglia">⚡</div><h2>' + giuste + (giuste === 1 ? ' risposta giusta' : ' risposte giuste') + '</h2>' +
          '<p class="st-sot">' + (nuovo ? '🎉 Nuovo record!' : 'Il tuo record: ' + record + '. ') + ' (' + sec + ' secondi)</p>' +
          '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn pieno" data-ancora>🔁 Riprova</button></div></div>' +
          (errori.length ? '<h3>📌 Da ripassare</h3><div class="fm-ripasso">' + errori.filter(function (d) { var x = visti.indexOf(d) < 0; visti.push(d); return x; }).map(function (d) {
            return '<div class="st-card"><p style="margin:0 0 .3rem">' + esc(d.testo) + '</p><p class="st-spiega ok" style="margin:0">✅ ' + esc(d.opz[d.giusta]) + (d.spiega ? ' — ' + esc(d.spiega) : '') + '</p></div>';
          }).join('') + '</div>' : '<p class="st-sot" style="text-align:center">Nessun errore da ripassare. 👏</p>') + '</div>';
        R.querySelector('[data-ancora]').onclick = function () { minuto(L, R); };
      }
      una();
    }
  }

  /* il pulsante 🔊 dei nuovi formati: si accende e si spegne con lo stesso tocco */
  function cablaVoci(box) { box.querySelectorAll('[data-leggi]').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); S.leggi(b.getAttribute('data-leggi'), b); }; }); }
  function poco(R, t) { R.innerHTML = '<div class="st-palco"><div class="st-card">' + esc(t) + '</div></div>'; }
  function rx(t) { return String(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /* ═══════════════ 🃏 MEMORY ═══════════════ */
  /* Le carte sono coperte: se ne girano due alla volta e si cercano le coppie.
     Nessun timer: le due carte sbagliate restano scoperte finché non si tocca la carta dopo. */
  function memory(L, R) {
    var coppie = arr(L.abbina).filter(function (c) { return c.sinistra && c.destra; }).map(function (c) { return [c.sinistra, c.destra]; });
    if (coppie.length < 4) coppie = arr(L.parole).filter(function (p) { return p.termine && p.definizione; }).map(function (p) { return [p.termine, p.definizione]; });
    if (coppie.length < 4) coppie = arr(L.flashcard).filter(function (f) { return f.fronte && f.retro && String(f.retro).length < 90; }).map(function (f) { return [f.fronte, f.retro]; });
    if (coppie.length < 3) return poco(R, 'Questa lezione non ha abbastanza coppie per il memory.');
    R.innerHTML = '<div class="st-palco">' + comeFunziona('🃏', 'Memory', 'Le carte sono coperte. Ogni carta ha la sua compagna: trova tutte le coppie di <b>' + esc(L.titolo) + '</b>.', [
      'Tocca <b>due carte</b>: si girano e leggi cosa c\'è scritto.',
      'Le carte <b>oro</b> vanno con le carte <b>verdi</b>. Se stanno insieme restano scoperte; se no, si ricoprono quando tocchi la carta dopo.',
      'Nessun timer: conta solo <b>ricordare dove sono</b>. Meno tentativi fai, meglio è.'
    ], 'Scegli quante coppie ↓') + '<div class="st-azioni" style="justify-content:center" id="fm-quante" hidden>' +
      [4, 6, 8].filter(function (x, i) { return !i || x <= coppie.length; }).map(function (x, i) { return '<button type="button" class="st-btn' + (i ? '' : ' oro') + '" data-q="' + x + '">' + ['🌱', '🌿', '🌳'][i] + ' ' + Math.min(x, coppie.length) + ' coppie</button>'; }).join('') + '</div></div>';
    R.querySelector('.fm-via').onclick = function () { R.querySelector('#fm-quante').hidden = false; this.parentNode.remove(); R.querySelector('[data-q]').focus(); };
    R.querySelectorAll('[data-q]').forEach(function (b) { b.onclick = function () { via(Math.min(+b.getAttribute('data-q'), coppie.length)); }; });
    function via(n) {
      var scelte = mescola(coppie).slice(0, n), carte = [];
      scelte.forEach(function (c, i) { carte.push({ p: i, lato: 'a', t: c[0] }, { p: i, lato: 'b', t: c[1] }); });
      carte = mescola(carte);
      var su = [], trovate = 0, tentativi = 0, msg = '';
      function disegna() {
        R.innerHTML = '<div class="st-palco"><h2>🃏 Memory</h2><p class="st-sot">Coppie trovate: <b>' + trovate + ' di ' + n + '</b> · Tentativi: <b>' + tentativi + '</b></p>' +
          '<div class="fm-memory" role="group" aria-label="Le carte">' + carte.map(function (c, k) {
            var vis = c.ok || su.indexOf(k) >= 0;
            return '<button type="button" class="fm-carta ' + c.lato + (vis ? ' su' : '') + (c.ok ? ' ok' : '') + '" data-c="' + k + '"' + (c.ok ? ' disabled' : '') +
              (vis ? '' : ' aria-label="Carta ' + (k + 1) + ', coperta"') + '>' + (vis ? esc(c.t) : '<span class="n">' + (k + 1) + '</span>') + '</button>';
          }).join('') + '</div><div class="st-esito" aria-live="polite">' + msg + '</div><div id="fm-fine"></div></div>';
        R.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { gira(+b.getAttribute('data-c')); }; });
      }
      function gira(k) {
        if (carte[k].ok) return;
        if (su.length === 2) su = [];
        if (su.indexOf(k) >= 0) return;
        su.push(k); msg = '';
        if (su.length === 2) {
          tentativi++;
          var a = carte[su[0]], b = carte[su[1]];
          if (a.p === b.p && a.lato !== b.lato) { a.ok = b.ok = true; su = []; trovate++; msg = '<div class="st-spiega ok">✅ Coppia! «' + esc(a.lato === 'a' ? a.t : b.t) + '» va con «' + esc(a.lato === 'a' ? b.t : a.t) + '».</div>'; toast(S.pesca(S.BRAVO)); }
          else msg = '<div class="st-spiega no">🤔 Non stanno insieme. Ricorda dove sono: si ricoprono quando tocchi un\'altra carta.</div>';
        }
        disegna();
        var f = R.querySelector('[data-c="' + k + '"]'); if (f && !f.disabled) f.focus(); else { var x = R.querySelector('.fm-carta:not(:disabled)'); if (x) x.focus(); }
        if (trovate === n) fine();
      }
      function fine() {
        /* il record (meno tentativi) resta solo su questo dispositivo, uno per ogni numero di coppie */
        var chiave = 'studio-memory-' + n + '-' + (L.titolo || ''), record = 0;
        try { record = +localStorage.getItem(chiave) || 0; } catch (e) {}
        var nuovo = !record || tentativi < record;
        if (nuovo) { try { localStorage.setItem(chiave, tentativi); } catch (e) {} }
        S.coriandoli();
        R.querySelector('#fm-fine').innerHTML = '<div class="st-card st-finale st-entra"><div class="st-medaglia">🃏</div><h2>Tutte le coppie!</h2><p class="st-sot">' + tentativi + ' tentativi per ' + n + ' coppie' + (tentativi === n ? ': memoria perfetta! 🧠' : '.') + (nuovo && record ? ' 🎉 Nuovo record!' : record ? ' Il tuo record: ' + record + '.' : '') + '</p>' +
          '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn pieno" data-ancora>🔁 Un\'altra partita</button></div></div>' +
          '<h3>📌 Le coppie da ricordare</h3><ul class="fm-coppie">' + scelte.map(function (c) { return '<li><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></li>'; }).join('') + '</ul>';
        R.querySelector('[data-ancora]').onclick = function () { memory(L, R); };
      }
      disegna();
      R.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ═══════════════ 🕵️ IL DETECTIVE ═══════════════ */
  /* Un'idea della lezione è «il colpevole»: gli indizi arrivano uno alla volta, dal più difficile al più facile.
     Chi la riconosce con meno indizi prende più punti. Le parole che la tradirebbero sono coperte. */
  function detective(L, R) {
    var C = arr(L.concetti).filter(function (c) { return c.titolo && c.spiegazione; });
    if (C.length < 3) return poco(R, 'Questa lezione ha troppe poche idee chiave per il detective.');
    function copri(t, c) {
      var s = String(t || ''), parole = [c.parola_chiave, c.titolo].filter(Boolean);
      /* solo parole intere: «costruire» si copre, «ricostruire» no */
      parole.forEach(function (p) { s = s.replace(new RegExp('(^|[^A-Za-zÀ-ÿ])' + rx(p) + '(?![A-Za-zÀ-ÿ])', 'gi'), '$1▢▢▢'); });
      String(c.titolo).split(/[^A-Za-zÀ-ÿ]+/).filter(function (w) { return w.length >= 6; }).forEach(function (w) {
        s = s.replace(new RegExp('(^|[^A-Za-zÀ-ÿ])' + rx(w.slice(0, 5)) + '[A-Za-zÀ-ÿ]*', 'gi'), '$1▢▢▢');
      });
      return s;
    }
    function frasi(t) { return (String(t || '').match(/[^.!?]+[.!?]*/g) || []).map(function (x) { return x.trim(); }).filter(Boolean); }
    function indizi(c) {
      var F = frasi(c.spiegazione), I = [];
      if (c.esempio) I.push({ ic: '🔎', t: 'Un caso concreto', x: copri(c.esempio, c) });
      if (F.length > 1) I.push({ ic: '📄', t: 'Un dettaglio', x: copri(F.slice(1).join(' '), c) });
      I.push({ ic: '📄', t: 'La descrizione', x: copri(F[0] || c.spiegazione, c) });
      var tit = String(c.titolo), np = tit.trim().split(/\s+/).length;
      I.push({ ic: '🔤', t: 'L\'ultima soffiata', x: (c.emoji ? c.emoji + ' · ' : '') + 'Comincia con «' + tit.charAt(0).toUpperCase() + '» ed è ' + (np > 1 ? 'formata da ' + np + ' parole' : 'una parola sola') + '.' });
      return I.filter(function (i) { return i.x && /[A-Za-zÀ-ÿ]{3}/.test(i.x.replace(/▢/g, '')); }).slice(-4);
    }
    var casi = mescola(C).slice(0, 5), k = 0, punti = 0, tot = 0, esiti = [];
    R.innerHTML = '<div class="st-palco">' + comeFunziona('🕵️', 'Il detective', 'In ogni caso il «colpevole» è un\'idea di <b>' + esc(L.titolo) + '</b>. Scopri quale, con meno indizi possibile.', [
      'Leggi il <b>primo indizio</b>: è il più difficile. Le parole che svelerebbero tutto sono coperte con ▢▢▢.',
      'Se sai chi è, <b>accusa</b>: tocca l\'idea giusta. Se no, chiedi <b>un altro indizio</b>: è più facile, ma vale meno.',
      'Prima indovini, più punti prendi: fino a <b>4 punti</b> per caso. Un\'accusa sbagliata non toglie punti, ma fa arrivare l\'indizio dopo.'
    ], 'Apri il primo fascicolo 🗂️') + '</div>';
    R.querySelector('.fm-via').onclick = caso;
    function caso() {
      if (k >= casi.length) return fine();
      var c = casi[k], I = indizi(c), visti = 1, scartate = [], max = I.length;
      var opz = mescola([c].concat(mescola(C.filter(function (x) { return x !== c; })).slice(0, 4)));
      tot += 4;
      function valore() { return Math.max(1, 5 - visti); }
      function disegna(msg) {
        S.zitto();
        var letti = I.slice(0, visti);
        R.innerHTML = '<div class="st-palco"><h2>🕵️ Caso n. ' + (k + 1) + ' di ' + casi.length + '</h2><p class="st-sot">Punti finora: <b>' + punti + '</b> · Questo caso vale ora <b>' + valore() + (valore() === 1 ? ' punto' : ' punti') + '</b></p>' +
          '<div class="fm-fascicolo">' + letti.map(function (x, i) {
            return '<div class="fm-indizio-d' + (i === visti - 1 ? ' st-entra' : '') + '"><p class="fm-etic">' + x.ic + ' Indizio ' + (i + 1) + ' · ' + esc(x.t) + '</p><p>' + esc(x.x) + '</p></div>';
          }).join('') + '</div>' +
          '<div class="st-azioni">' + S.tastoVoce(letti.map(function (x) { return x.x.replace(/▢▢▢/g, 'bip'); }).join('. ') + '. Chi è? ' + opz.map(function (o) { return o.titolo; }).join('; ')) +
          (visti < max ? '<button type="button" class="st-btn" data-altro>🔦 Un altro indizio (vale meno)</button>' : '') + '</div>' +
          '<p class="st-dom" style="padding:0">Chi è il colpevole? Tocca l\'idea che accusi:</p>' +
          '<div class="st-scelte">' + opz.map(function (o, i) { return '<button type="button" class="st-scelta" data-i="' + i + '"' + (scartate.indexOf(i) >= 0 ? ' disabled' : '') + '>' + esc((o.emoji ? o.emoji + ' ' : '') + o.titolo) + '</button>'; }).join('') + '</div>' +
          '<div class="st-esito" aria-live="polite">' + (msg || '') + '</div></div>';
        cablaVoci(R);
        scartate.forEach(function (i) { R.querySelector('[data-i="' + i + '"]').classList.add('no'); });
        var a = R.querySelector('[data-altro]'); if (a) a.onclick = function () { visti++; disegna(); R.querySelector('.fm-indizio-d:last-child').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
        R.querySelectorAll('[data-i]').forEach(function (b) {
          b.onclick = function () {
            var i = +b.getAttribute('data-i');
            if (opz[i] === c) {
              var v = valore(); punti += v; esiti.push({ c: c, v: v }); toast(S.pesca(S.BRAVO));
              R.querySelectorAll('[data-i]').forEach(function (x) { x.disabled = true; }); b.classList.add('ok');
              var ad = R.querySelector('[data-altro]'); if (ad) ad.remove();
              R.querySelector('.st-esito').innerHTML = '<div class="st-spiega ok">🎯 Caso risolto! +' + v + (v === 1 ? ' punto' : ' punti') + '.<br><b>' + esc(c.titolo) + '</b>: ' + esc(c.spiegazione) + '</div>' +
                '<div class="st-azioni"><button type="button" class="st-btn pieno" data-avanti>' + (k + 1 < casi.length ? 'Prossimo caso →' : 'Chiudi l\'indagine 🗂️') + '</button></div>';
              var av = R.querySelector('[data-avanti]'); av.onclick = function () { k++; caso(); }; av.focus();
              return;
            }
            scartate.push(i);
            var nuovo = visti < max; if (nuovo) visti++;
            disegna('<div class="st-spiega no">🙅 Alibi di ferro: non è «' + esc(opz[i].titolo) + '».' + (nuovo ? ' Ecco un nuovo indizio.' : ' Rileggi gli indizi con calma.') + '</div>');
          };
        });
      }
      disegna();
      R.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function fine() {
      var grado = punti >= tot * 0.8 ? ['🕵️', 'Commissario'] : punti >= tot * 0.55 ? ['🔍', 'Ispettore'] : ['🗂️', 'Agente investigativo'];
      S.coriandoli();
      R.innerHTML = '<div class="st-palco"><div class="st-card st-finale st-entra"><div class="st-medaglia">' + grado[0] + '</div><h2>Grado: ' + grado[1] + '</h2><p class="st-sot">' + punti + ' punti su ' + tot + ', con ' + casi.length + ' casi risolti.</p>' +
        '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn pieno" data-ancora>🔁 Nuove indagini</button></div></div>' +
        '<h3>🗂️ I fascicoli chiusi</h3><div class="fm-ripasso">' + esiti.map(function (e) {
          return '<div class="st-card"><p style="margin:0 0 .3rem"><b>' + esc((e.c.emoji ? e.c.emoji + ' ' : '') + e.c.titolo) + '</b> · ' + e.v + (e.v === 1 ? ' punto' : ' punti') + '</p><p style="margin:0">' + esc(e.c.spiegazione) + '</p></div>';
        }).join('') + '</div></div>';
      R.querySelector('[data-ancora]').onclick = function () { detective(L, R); };
    }
  }

  /* ═══════════════ 🎲 QUANTO SEI SICURO? ═══════════════ */
  /* Si risponde e si dichiara quanto si è sicuri: chi è sicuro e ha ragione guadagna di più,
     chi è sicuro e sbaglia perde. Alla fine: le «false certezze», cioè le cose da ripassare per prime. */
  var FIDUCIA = [['🎯', 'Sicurissimo', 3, -3], ['🤔', 'Abbastanza sicuro', 2, -1], ['🤷', 'Tiro a indovinare', 1, 0]];
  function sicuro(L, R) {
    var pool = arr(L.quiz).map(daQuiz).concat(arr(L.vero_falso).map(daVF), arr(L.completa).map(daCompleta));
    if (pool.length < 5) return poco(R, 'Questa lezione non ha abbastanza domande per «Quanto sei sicuro?».');
    var D = mescola(pool).slice(0, 10), k = 0, punti = 0, log = [];
    R.innerHTML = '<div class="st-palco">' + comeFunziona('🎲', 'Quanto sei sicuro?', 'Non basta rispondere: devi anche dire <b>quanto sei sicuro</b>. Chi conosce bene quello che sa, studia meglio.', [
      'Leggi la domanda e <b>tocca la risposta</b> che scegli.',
      'Poi scommetti: <b>🎯 Sicurissimo</b> (+3 se è giusta, −3 se è sbagliata), <b>🤔 Abbastanza</b> (+2 / −1) oppure <b>🤷 Tiro a indovinare</b> (+1 / 0).',
      'Alla fine scopri le tue <b>false certezze</b>: le cose che credevi di sapere. Sono le prime da ripassare.'
    ], 'Si comincia →') + '</div>';
    R.querySelector('.fm-via').onclick = una;
    function una() {
      if (k >= D.length) return fine();
      var d = D[k], scelta = null;
      S.zitto();
      R.innerHTML = '<div class="st-palco"><div class="fm-dom st-entra">' + S.tastoVoce(d.testo + '. ' + d.opz.join('. ')) +
        '<p class="st-cont">' + (k + 1) + ' di ' + D.length + ' · Punti: <b>' + punti + '</b></p><p class="st-dom">' + (d.vf ? '<small class="st-cont">Vero o falso?</small><br>' : '') + (d.html || esc(d.testo)) + '</p>' +
        '<div class="' + (d.vf ? 'st-vf' : d.chips ? 'st-chips' : 'st-scelte') + '" role="group" aria-label="Le risposte">' + d.opz.map(function (o, i) { return '<button type="button" class="st-scelta" data-i="' + i + '" aria-pressed="false">' + esc(o) + '</button>'; }).join('') + '</div>' +
        '<div id="fm-scommessa" hidden><p class="st-dom" style="padding:0;margin-top:.8rem">Quanto sei sicuro?</p><div class="fm-fiducia">' + FIDUCIA.map(function (f, i) {
          return '<button type="button" class="fm-fid" data-f="' + i + '"><span class="ic" aria-hidden="true">' + f[0] + '</span><b>' + f[1] + '</b><small>+' + f[2] + ' / ' + (f[3] ? '−' + (-f[3]) : '0') + '</small></button>';
        }).join('') + '</div></div><div class="st-esito" aria-live="polite"></div></div></div>';
      cablaVoci(R);
      R.querySelectorAll('[data-i]').forEach(function (b) {
        b.onclick = function () {
          scelta = +b.getAttribute('data-i');
          R.querySelectorAll('[data-i]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); x.classList.toggle('sel', x === b); });
          var s = R.querySelector('#fm-scommessa'); if (s.hidden) { s.hidden = false; s.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
        };
      });
      R.querySelectorAll('[data-f]').forEach(function (b) {
        b.onclick = function () {
          if (scelta === null) return;
          var f = FIDUCIA[+b.getAttribute('data-f')], giusta = scelta === d.giusta, v = giusta ? f[2] : f[3];
          if (!giusta || f[3] < 0) S.esito(d.testo, giusta); /* indovinata tirando a caso: non vale come saputa */
          punti += v; log.push({ d: d, f: +b.getAttribute('data-f'), ok: giusta, data: d.opz[scelta] });
          R.querySelectorAll('[data-i],[data-f]').forEach(function (x) { x.disabled = true; });
          b.classList.add('sel');
          var bs = R.querySelectorAll('[data-i]'); bs[d.giusta].classList.add('ok'); if (!giusta) bs[scelta].classList.add('no');
          if (giusta) toast(S.pesca(S.BRAVO));
          R.querySelector('.st-esito').innerHTML = '<div class="st-spiega ' + (giusta ? 'ok' : 'no') + '">' + (giusta ? '✅ Giusta! ' : '❌ Sbagliata. ') + (v > 0 ? '+' + v : v < 0 ? '−' + (-v) : '0') + (Math.abs(v) === 1 ? ' punto' : ' punti') + '.' +
            (!giusta && f[3] < 0 ? ' Eri ' + (f[2] === 3 ? 'sicurissimo' : 'abbastanza sicuro') + ': questa è una <b>falsa certezza</b>, da ripassare.' : giusta && f[3] === 0 ? ' Ne sapevi più di quanto pensavi!' : '') +
            (d.spiega ? '<br>💡 ' + esc(d.spiega) : !giusta ? '<br>💡 La risposta giusta è: ' + esc(d.opz[d.giusta]) : '') + '</div>' +
            '<div class="st-azioni"><button type="button" class="st-btn pieno" data-avanti>' + (k + 1 < D.length ? 'Prossima →' : 'Vediamo come è andata 📊') + '</button></div>';
          var av = R.querySelector('[data-avanti]'); av.onclick = function () { k++; una(); }; av.focus();
        };
      });
    }
    function fine() {
      var righe = FIDUCIA.map(function (f, i) { var x = log.filter(function (l) { return l.f === i; }); return { f: f, n: x.length, ok: x.filter(function (l) { return l.ok; }).length }; });
      var false_ = log.filter(function (l) { return !l.ok && l.f < 2; }), fortuna = log.filter(function (l) { return l.ok && l.f === 2; });
      var giudizio = !false_.length ? 'Ottimo: quando eri sicuro, avevi ragione. Sai bene cosa sai. 🧠' :
        false_.length <= 2 ? 'Qualche falsa certezza: sono poche, ripassale qui sotto.' : 'Attenzione: diverse volte eri sicuro ma sbagliavi. Prima di un\'interrogazione è il rischio più grande: ripassa le false certezze qui sotto.';
      if (punti > 0) S.coriandoli();
      R.innerHTML = '<div class="st-palco"><div class="st-card st-finale st-entra"><div class="st-medaglia">🎲</div><h2>' + punti + (Math.abs(punti) === 1 ? ' punto' : ' punti') + '</h2><p class="st-sot">' + giudizio + '</p>' +
        '<table class="fm-tab-fid"><caption>Quante giuste, per ogni scommessa</caption><thead><tr><th scope="col">Scommessa</th><th scope="col">Giuste</th></tr></thead><tbody>' + righe.map(function (r) {
          return '<tr><th scope="row">' + r.f[0] + ' ' + r.f[1] + '</th><td>' + (r.n ? r.ok + ' su ' + r.n : '—') + '</td></tr>';
        }).join('') + '</tbody></table>' +
        '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn pieno" data-ancora>🔁 Altre 10 domande</button></div></div>' +
        (false_.length ? '<h3>⚠️ Le false certezze, da ripassare per prime</h3><div class="fm-ripasso">' + false_.map(function (l) {
          return '<div class="st-card"><p style="margin:0 0 .3rem">' + esc(l.d.testo) + '</p><p class="st-nota" style="margin:0 0 .3rem">Avevi risposto: <span class="fm-barrata">' + esc(l.data) + '</span></p><p class="st-spiega ok" style="margin:0">✅ ' + esc(l.d.opz[l.d.giusta]) + (l.d.spiega ? ' — ' + esc(l.d.spiega) : '') + '</p></div>';
        }).join('') + '</div>' : '') +
        (fortuna.length ? '<h3>🍀 Indovinate tirando a caso: ripassale per esserne sicuro</h3><div class="fm-ripasso">' + fortuna.map(function (l) {
          return '<div class="st-card"><p style="margin:0 0 .3rem">' + esc(l.d.testo) + '</p><p class="st-spiega ok" style="margin:0">✅ ' + esc(l.d.opz[l.d.giusta]) + '</p></div>';
        }).join('') + '</div>' : '') + '</div>';
      R.querySelector('[data-ancora]').onclick = function () { sicuro(L, R); };
    }
  }

  /* ═══════════════ 🔤 INDOVINA LA PAROLA ═══════════════ */
  /* La definizione è l'indizio; la parola si scopre una lettera alla volta. Sei tentativi a vuoto per parola. */
  function parola(L, R) {
    function pul(t) { return String(t || '').replace(/\s*\([^)]*\)/g, '').trim(); }
    function lettere(t) { return String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase(); }
    var V = arr(L.parole).filter(function (p) { return p.termine && p.definizione; }).map(function (p) { return { w: pul(p.termine), d: p.definizione }; });
    arr(L.concetti).forEach(function (c) {
      var w = pul(c.parola_chiave);
      if (!w || !c.spiegazione || V.some(function (v) { return lettere(v.w) === lettere(w); })) return;
      var d = String(c.spiegazione).replace(new RegExp(rx(w), 'gi'), '▢▢▢');
      if (d.indexOf('▢') >= 0) V.push({ w: w, d: d });
    });
    V = V.filter(function (v) { var n = lettere(v.w).replace(/[^A-Z]/g, '').length; return n >= 3 && n <= 18; });
    if (V.length < 3) return poco(R, 'Questa lezione non ha abbastanza parole per «Indovina la parola».');
    var VITE = 6, giro = mescola(V).slice(0, 5), k = 0, prese = 0, esiti = [];
    R.innerHTML = '<div class="st-palco">' + comeFunziona('🔤', 'Indovina la parola', 'Leggi la definizione e scopri la parola della lezione, una lettera alla volta.', [
      'Tocca una <b>lettera</b> (o scrivila con la tastiera). Se c\'è nella parola, compare in tutti i posti giusti.',
      'Hai <b>' + VITE + ' tentativi a vuoto</b> per ogni parola: li vedi come cuori 🧡.',
      'Se sai già la parola intera, puoi <b>scriverla</b> e provare subito. Le parole sono ' + giro.length + '.'
    ], 'Prima parola →') + '</div>';
    R.querySelector('.fm-via').onclick = una;
    var tasti = null;
    function una() {
      if (k >= giro.length) return fine();
      var v = giro[k], W = lettere(v.w), dette = [], errori = 0, finita = false;
      function scoperta() { return W.split('').every(function (ch) { return !/[A-Z]/.test(ch) || dette.indexOf(ch) >= 0; }); }
      function disegna(msg) {
        S.zitto();
        R.innerHTML = '<div class="st-palco"><div class="fm-dom st-entra">' + S.tastoVoce('Definizione: ' + v.d.replace(/▢▢▢/g, 'bip')) +
          '<p class="st-cont">Parola ' + (k + 1) + ' di ' + giro.length + '</p>' +
          '<p class="fm-vite" aria-label="Tentativi a vuoto rimasti: ' + (VITE - errori) + '">' + Array.from({ length: VITE }, function (_, i) { return i < VITE - errori ? '🧡' : '🤍'; }).join('') + '</p>' +
          '<p class="st-dom">«' + esc(v.d) + '»</p>' +
          '<div class="fm-lettere grandi" aria-label="La parola">' + v.w.split('').map(function (ch, i) {
            var L0 = W.charAt(i);
            if (!/[A-Z]/.test(L0)) return ch === ' ' ? '<span class="sp" aria-hidden="true"></span>' : '<span class="si">' + esc(ch) + '</span>';
            var vista = finita || dette.indexOf(L0) >= 0;
            return '<span class="' + (vista ? 'si' : '') + '">' + (vista ? esc(ch.toUpperCase()) : '_') + '</span>';
          }).join('') + '</div>' +
          (finita ? '' : '<div class="fm-abc" role="group" aria-label="Le lettere">' + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (ch) {
            var usata = dette.indexOf(ch) >= 0;
            return '<button type="button" data-l="' + ch + '"' + (usata ? ' disabled class="' + (W.indexOf(ch) >= 0 ? 'ok' : 'no') + '"' : '') + '>' + ch + '</button>';
          }).join('') + '</div>' +
          '<div class="fm-scrivi"><label for="fm-intera" class="fm-etic" style="flex-basis:100%;margin:0">La sai già? Scrivi la parola intera</label><input type="text" id="fm-intera" autocomplete="off" autocapitalize="off" spellcheck="false"/><button type="button" class="st-btn" data-intera>Prova</button></div>') +
          '<div class="st-esito" aria-live="polite">' + (msg || '') + '</div></div></div>';
        cablaVoci(R);
        R.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { lettera(b.getAttribute('data-l')); }; });
        var bi = R.querySelector('[data-intera]'), inp = R.querySelector('#fm-intera');
        if (bi) {
          bi.onclick = function () { intera(inp.value); };
          inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') intera(inp.value); });
        }
      }
      function lettera(ch) {
        if (finita || dette.indexOf(ch) >= 0) return;
        dette.push(ch);
        if (W.indexOf(ch) < 0) errori++;
        if (scoperta()) return chiudi(true);
        if (errori >= VITE) return chiudi(false);
        disegna(W.indexOf(ch) >= 0 ? '' : '<div class="st-spiega no">La ' + ch + ' non c\'è.</div>');
        var b = R.querySelector('.fm-abc button:not(:disabled)'); if (b && document.activeElement === document.body) b.focus();
      }
      function intera(t) {
        if (finita || !norm(t)) return;
        if (vicine(t, v.w)) return chiudi(true);
        errori++;
        if (errori >= VITE) return chiudi(false);
        disegna('<div class="st-spiega no">«' + esc(t) + '» non è la parola giusta. Hai perso un cuore.</div>');
      }
      function chiudi(ok) {
        finita = true; if (ok) { prese++; toast(S.pesca(S.BRAVO)); }
        esiti.push({ v: v, ok: ok });
        disegna('<div class="st-spiega ' + (ok ? 'ok' : 'no') + '">' + (ok ? '🎉 Trovata: <b>' + esc(v.w) + '</b>!' : '🧡 Cuori finiti. La parola era <b>' + esc(v.w) + '</b>: la prossima volta la riconosci.') + '</div>' +
          '<div class="st-azioni"><button type="button" class="st-btn pieno" data-avanti>' + (k + 1 < giro.length ? 'Prossima parola →' : 'Vediamo il risultato 🔤') + '</button></div>');
        var av = R.querySelector('[data-avanti]'); av.onclick = function () { k++; una(); }; av.focus();
      }
      /* la tastiera del computer: basta premere la lettera */
      if (tasti) document.removeEventListener('keydown', tasti);
      tasti = function (e) {
        if (!document.body.contains(R) || !R.querySelector('.fm-abc')) { document.removeEventListener('keydown', tasti); return; }
        if (e.ctrlKey || e.metaKey || e.altKey || /input|textarea|select/i.test(e.target.tagName || '')) return;
        var ch = lettere(e.key); if (/^[A-Z]$/.test(ch)) { e.preventDefault(); lettera(ch); }
      };
      document.addEventListener('keydown', tasti);
      disegna();
      R.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function fine() {
      if (tasti) document.removeEventListener('keydown', tasti);
      if (prese) S.coriandoli();
      R.innerHTML = '<div class="st-palco"><div class="st-card st-finale st-entra"><div class="st-medaglia">🔤</div><h2>' + prese + ' parole su ' + giro.length + '</h2><p class="st-sot">' + (prese === giro.length ? 'Tutte! Il vocabolario della lezione è tuo. 📖' : 'Rileggi quelle mancate qui sotto e riprova.') + '</p>' +
        '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn pieno" data-ancora>🔁 Altre parole</button></div></div>' +
        '<h3>📖 Le parole del giro</h3><ul class="fm-coppie">' + esiti.map(function (e) { return '<li><b>' + (e.ok ? '✅ ' : '📌 ') + esc(e.v.w) + '</b><span>' + esc(e.v.d) + '</span></li>'; }).join('') + '</ul></div>';
      R.querySelector('[data-ancora]').onclick = function () { parola(L, R); };
    }
  }

  return { escape: escape, mappa: function (L, R) { mappa(L, R, 1); }, squadre: squadre, caccia: caccia, intervista: intervista, minuto: minuto,
    memory: memory, detective: detective, sicuro: sicuro, parola: parola };
})();
