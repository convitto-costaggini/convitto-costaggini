/* ════════════════════════════════════════════════════════
   SALA STUDIO — il motore della lezione interattiva
   STUDIO.avvia(lezione, elemento, {id}) disegna il percorso:
   gancio → idee chiave → memorizza → allenati → flashcard → sfida → da ricordare.
   STUDIO.esc(testo) per scrivere testo sicuro nell'HTML.
   I progressi (tappe fatte, punti) restano solo nel browser del ragazzo.
   ════════════════════════════════════════════════════════ */
window.STUDIO = (function () {
  'use strict';

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mescola(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function arr(x) { return Array.isArray(x) ? x : []; }
  function pesca(a) { return a[Math.floor(Math.random() * a.length)]; }
  var BRAVO = ['Esatto! 🎯', 'Grande! 💪', 'Perfetto! ✨', 'Sì! 🔥', 'Bravissimo/a! 🌟', 'Centro! 🏹', 'Ci sei! 🚀'];
  var DAI = ['Quasi! Riprova 🙂', 'Non ancora, dai! 💡', 'Riprova, ce la fai 👊'];

  /* ───── voce: legge ad alta voce in italiano ───── */
  var voce = null;
  function scegliVoce() {
    if (!window.speechSynthesis) return;
    /* solo voci installate sul dispositivo: le voci «in rete» manderebbero il testo fuori */
    var v = speechSynthesis.getVoices().filter(function (x) { return x.localService && /^it/i.test(x.lang); });
    voce = v.filter(function (x) { return /natural|neural|alice|federica|elsa/i.test(x.name); })[0] || v[0] || null;
  }
  if (window.speechSynthesis) { scegliVoce(); speechSynthesis.onvoiceschanged = scegliVoce; }
  var bottoneVoce = null;
  function zitto() { if (window.VOCE) VOCE.ferma(); else if (window.speechSynthesis) speechSynthesis.cancel(); if (bottoneVoce) bottoneVoce.classList.remove('va'); bottoneVoce = null; }
  function leggi(testo, bottone) {
    if (!window.speechSynthesis) return toast('Questo dispositivo non sa leggere ad alta voce 😕');
    var stessa = bottone && bottone === bottoneVoce && bottone.classList.contains('va');
    zitto(); if (stessa) return;
    /* la voce dell'Aula (voce.js): barretta Pausa/Ferma, Esc, blocco evidenziato, «voce più lenta» */
    if (window.VOCE && VOCE.dici) { bottoneVoce = bottone || null; VOCE.dici(testo, { lang: 'it', btn: bottone, el: bottone && bottone.closest('.fm-quesito, .fm-riga, li, tr, p') }); return; }
    if (!voce) scegliVoce();
    if (!voce) return toast('Su questo dispositivo manca una voce italiana installata (Windows › Ora e lingua › Voce; Android › Sintesi vocale) 🔇');
    var u = new SpeechSynthesisUtterance(testo); u.lang = 'it-IT'; u.rate = (window.AULA_SUPPORTI ? AULA_SUPPORTI.velocita() : 0.92); u.voice = voce;
    u.onend = u.onerror = function () { if (bottone) bottone.classList.remove('va'); if (bottoneVoce === bottone) bottoneVoce = null; };
    if (bottone) { bottone.classList.add('va'); bottoneVoce = bottone; }
    speechSynthesis.speak(u);
  }
  function tastoVoce(testo) { return '<button type="button" class="st-leggi" data-leggi="' + esc(testo) + '" aria-label="Leggi ad alta voce" title="Leggi ad alta voce">🔊</button>'; }

  /* ───── messaggi e festa ───── */
  var tt;
  /* com'è andata una domanda al primo tentativo: serve a «I miei errori» (aula/studio/memoria.js) */
  function esito(testo, giusta) { if (window.MEMORIA) MEMORIA.esito(testo, giusta); }
  function toast(t) {
    var el = document.querySelector('.st-toast');
    if (!el) { el = document.createElement('div'); el.className = 'st-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = t; el.classList.add('su'); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove('su'); }, 1600);
  }
  function coriandoli() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = document.createElement('canvas'); c.className = 'st-coriandoli'; document.body.appendChild(c);
    var x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, colori = ['#B8922A', '#D4AA4A', '#2C3E2D', '#4A6E4B', '#EDD98A', '#b4442f'];
    var p = []; for (var i = 0; i < 140; i++) p.push({ x: W / 2, y: H * 0.35, vx: (Math.random() - 0.5) * 16, vy: Math.random() * -14 - 4, r: Math.random() * 6 + 4, c: pesca(colori), a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4 });
    var t0 = performance.now();
    (function giro(t) {
      x.clearRect(0, 0, W, H);
      p.forEach(function (q) { q.vy += 0.38; q.vx *= 0.99; q.x += q.vx; q.y += q.vy; q.a += q.va; x.save(); x.translate(q.x, q.y); x.rotate(q.a); x.fillStyle = q.c; x.fillRect(-q.r / 2, -q.r / 4, q.r, q.r / 2); x.restore(); });
      if (t - t0 < 3200) requestAnimationFrame(giro); else c.remove();
    })(t0);
  }

  /* ───── avvio ───── */
  /* ═══ I DUE LIVELLI ═══
     «Ridotta» è la lezione così com'è. «Approfondita» è facoltativa e può avere due forme:
     - l'AREA DI APPROFONDIMENTO (versione 2, dal 18/12/2026): contenuti ed esercizi suoi (dossier, trappole, casi a bivi,
       asserzione e ragione, trova l'errore, risposte aperte con criteri, sfida dell'esperto), con un percorso suo
       (aula/studio/approfondimento.js);
     - la prima forma (15/12/2026): gli stessi campi della Ridotta, più impegnativi, giocati negli stessi 11 modi.
     Qualunque cosa incompleta viene scartata: la lezione non si rompe mai. */
  function testoVero(v) { return typeof v === 'string' && /[A-Za-zÀ-ÿ0-9]/.test(v); }
  function soloTesti(a) { return arr(a).filter(testoVero); }
  function quizValido(q) { return q && testoVero(q.domanda) && Array.isArray(q.opzioni) && q.opzioni.length >= 2 && q.opzioni.every(testoVero) && Number.isInteger(q.corretta) && q.corretta >= 0 && q.corretta < q.opzioni.length; }
  function pulisciV1(a) {
    if (!a || typeof a !== 'object' || Array.isArray(a) || Array.isArray(a.dossier)) return null;
    var o = {}, n = 0;
    var C = arr(a.concetti).filter(function (c) { return c && testoVero(c.titolo) && testoVero(c.spiegazione); });
    if (C.length < 3) return null;
    o.concetti = C;
    if (testoVero(a.sottotitolo)) o.sottotitolo = a.sottotitolo;
    var P = arr(a.parole).filter(function (p) { return p && testoVero(p.termine) && testoVero(p.definizione); }); if (P.length) o.parole = P;
    var Q = arr(a.quiz).filter(quizValido);
    if (Q.length) { o.quiz = Q; n += Q.length; }
    var V = arr(a.vero_falso).filter(function (v) { return v && testoVero(v.affermazione) && typeof v.vero === 'boolean'; });
    if (V.length) { o.vero_falso = V; n += V.length; }
    var K = arr(a.completa).filter(function (c) { return c && testoVero(c.frase) && c.frase.indexOf('___') >= 0 && testoVero(c.risposta); }).map(function (c) { return { frase: c.frase, risposta: c.risposta, distrattori: soloTesti(c.distrattori) }; });
    if (K.length) { o.completa = K; n += K.length; }
    var B = arr(a.abbina).filter(function (c) { return c && testoVero(c.sinistra) && testoVero(c.destra); });
    if (B.length >= 3) { o.abbina = B; n += B.length; }
    var F = arr(a.flashcard).filter(function (c) { return c && testoVero(c.fronte) && testoVero(c.retro); });
    if (F.length) { o.flashcard = F; n += F.length; }
    var R = soloTesti(a.da_ricordare); if (R.length) o.da_ricordare = R;
    return n >= 4 ? o : null; /* troppo poco per essere una versione a sé: meglio non mostrarla */
  }
  /* l'Area di approfondimento: si tiene se ha almeno 2 sezioni del dossier e 3 gruppi di esercizi completi */
  function pulisciArea(a) {
    if (!a || typeof a !== 'object' || Array.isArray(a) || !Array.isArray(a.dossier)) return null;
    var o = { versione: 2 }, gruppi = 0;
    var D = a.dossier.filter(function (s) { return s && testoVero(s.titolo) && testoVero(s.testo); }).map(function (s) {
      return { emoji: testoVero(s.emoji) ? s.emoji : '📖', titolo: s.titolo, testo: s.testo, domanda: testoVero(s.domanda) ? s.domanda : '',
        termini: arr(s.termini).filter(function (t) { return t && testoVero(t.termine) && testoVero(t.spiegazione); }).map(function (t) { return { termine: t.termine, spiegazione: t.spiegazione }; }) };
    });
    if (D.length < 2) return null;
    o.dossier = D;
    if (testoVero(a.sottotitolo)) o.sottotitolo = a.sottotitolo;
    var OB = soloTesti(a.obiettivi); if (OB.length) o.obiettivi = OB;
    var T = arr(a.trappole).filter(function (t) { return t && testoVero(t.idea) && testoVero(t.verita); }).map(function (t) { return { idea: t.idea, verita: t.verita, perche: testoVero(t.perche) ? t.perche : '' }; });
    if (T.length >= 2) { o.trappole = T; gruppi++; }
    var C = arr(a.casi).map(function (c) {
      if (!c || !testoVero(c.scena)) return null;
      var P = arr(c.passi).map(function (p) {
        if (!p || !testoVero(p.domanda)) return null;
        var S = arr(p.scelte).filter(function (x) { return x && testoVero(x.testo) && typeof x.giusta === 'boolean'; }).map(function (x) { return { testo: x.testo, giusta: x.giusta, conseguenza: testoVero(x.conseguenza) ? x.conseguenza : '' }; });
        return S.length >= 2 && S.some(function (x) { return x.giusta; }) ? { domanda: p.domanda, scelte: S } : null;
      }).filter(Boolean);
      return P.length >= 2 ? { titolo: testoVero(c.titolo) ? c.titolo : 'Il caso', emoji: testoVero(c.emoji) ? c.emoji : '🧭', scena: c.scena, passi: P, esperto: testoVero(c.esperto) ? c.esperto : '' } : null;
    }).filter(Boolean);
    if (C.length) { o.casi = C; gruppi++; }
    var AR = arr(a.asserzioni).filter(function (x) { return x && testoVero(x.asserzione) && testoVero(x.ragione) && typeof x.a === 'boolean' && typeof x.r === 'boolean'; })
      .map(function (x) { return { asserzione: x.asserzione, ragione: x.ragione, a: x.a, r: x.r, nesso: !!(x.a && x.r && x.nesso === true), spiegazione: testoVero(x.spiegazione) ? x.spiegazione : '' }; });
    if (AR.length >= 3) { o.asserzioni = AR; gruppi++; }
    var E = arr(a.errori).map(function (x) {
      if (!x) return null;
      var F = soloTesti(x.frasi);
      if (F.length < 2 || !Number.isInteger(x.sbagliata) || x.sbagliata < 0 || x.sbagliata >= F.length || !testoVero(x.correzione)) return null;
      return { titolo: testoVero(x.titolo) ? x.titolo : 'Trova l\'errore', frasi: F, sbagliata: x.sbagliata, correzione: x.correzione, alternative: soloTesti(x.alternative), spiegazione: testoVero(x.spiegazione) ? x.spiegazione : '' };
    }).filter(Boolean);
    if (E.length >= 2) { o.errori = E; gruppi++; }
    var AP = arr(a.aperte).map(function (x) {
      if (!x || !testoVero(x.domanda) || !testoVero(x.modello)) return null;
      var K = arr(x.criteri).filter(function (c) { return c && testoVero(c.criterio); }).map(function (c) { return { criterio: c.criterio, parole: soloTesti(c.parole) }; });
      return K.length >= 2 ? { domanda: x.domanda, modello: x.modello, criteri: K } : null;
    }).filter(Boolean);
    if (AP.length) { o.aperte = AP; gruppi++; }
    var S = arr(a.sfida).filter(quizValido);
    if (S.length >= 4) { o.sfida = S; gruppi++; }
    var R = soloTesti(a.da_ricordare); if (R.length) o.da_ricordare = R;
    return gruppi >= 3 ? o : null;
  }
  function pulisciApprofondita(a) { return pulisciArea(a) || pulisciV1(a); }
  function haApprofondita(L) { return !!(L && pulisciApprofondita(L.approfondita)); }
  function haArea(L) { return !!(L && pulisciArea(L.approfondita)); }
  function area(L) { return L ? pulisciArea(L.approfondita) : null; }
  function primoParagrafo(t) { return String(t).split(/\n\s*\n/)[0].trim(); }
  /* la lezione vista «da approfondita»: per l'Area si ricavano dai suoi contenuti i campi che usano la verifica e gli altri modi */
  function livello(L, nome) {
    if (nome !== 'approfondita' || !L) return L;
    var A = pulisciArea(L.approfondita), V = A ? null : pulisciV1(L.approfondita);
    if (!A && !V) return L;
    var R = {}; Object.keys(L).forEach(function (k) { if (k !== 'approfondita') R[k] = L[k]; });
    if (V) Object.keys(V).forEach(function (k) { R[k] = V[k]; });
    else {
      if (A.sottotitolo) R.sottotitolo = A.sottotitolo;
      R.concetti = A.dossier.map(function (s) { return { emoji: s.emoji, titolo: s.titolo, spiegazione: primoParagrafo(s.testo), parola_chiave: '', esempio: '' }; });
      var P = []; A.dossier.forEach(function (s) { s.termini.forEach(function (t) { P.push({ termine: t.termine, definizione: t.spiegazione }); }); });
      R.parole = P.length ? P : arr(L.parole);
      R.quiz = arr(A.sfida);
      R.vero_falso = arr(A.trappole).map(function (t) { return { affermazione: t.idea, vero: false, spiegazione: t.verita }; })
        .concat(arr(A.asserzioni).map(function (x) { return { affermazione: x.asserzione, vero: x.a, spiegazione: x.spiegazione }; }));
      R.flashcard = arr(A.aperte).map(function (x) { return { fronte: x.domanda, retro: x.modello }; });
      R.completa = []; R.abbina = [];
      if (A.da_ricordare) R.da_ricordare = A.da_ricordare;
      R.area = A;
    }
    R.livello = 'approfondita';
    return R;
  }

  /* minuti indicativi di ogni tappa: nell'approfondita gli esercizi sono più impegnativi, quindi più lunghi */
  function minuti(L) {
    var deep = L.livello === 'approfondita';
    return { gancio: 1, idee: Math.max(3, Math.round(arr(L.concetti).length * (deep ? 1 : 0.6)) + 2), memo: 3, allena: deep ? 9 : 5, flash: deep ? 4 : 3, sfida: deep ? 4 : 3, ricorda: 1 };
  }
  function minutiTotali(L) { var m = minuti(L); return Object.keys(m).reduce(function (t, k) { return t + m[k]; }, 0); }

  /* ⭐ i punti: un pulsante che, toccato, spiega a che cosa servono (serve anche all'Area di approfondimento) */
  function stella(n, area) {
    return '<button type="button" class="st-punti" data-punti aria-expanded="false" aria-controls="st-punti-nota" title="A che cosa servono i punti">' +
        '<span aria-live="polite">⭐ <b>' + n + '</b> <small>' + (n === 1 ? 'punto' : 'punti') + '</small></span><i aria-hidden="true">?</i></button>' +
      '<p class="st-punti-nota" id="st-punti-nota" hidden>⭐ <b>A che cosa servono i punti?</b> A farti vedere la strada che stai facendo: crescono quando studi e quando rispondi bene. ' +
        '<b>Non sono un voto</b>' + (area ? ' e non fanno vincere le medaglie' : '') + '. Restano solo su questo dispositivo.</p>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-punti]'); if (!b) return;
    var nota = b.parentNode.querySelector('.st-punti-nota'); nota.hidden = !nota.hidden;
    b.setAttribute('aria-expanded', String(!nota.hidden));
  });

  function avvia(L, radice, opz) {
    opz = opz || {};
    var chiave = 'studio-' + (opz.id || L.titolo || 'lezione');
    var stato = { fatte: {}, punti: 0, vista: 0 };
    try { var s = JSON.parse(localStorage.getItem(chiave) || 'null'); if (s && s.fatte) stato = s; } catch (e) {}
    function salva() { try { localStorage.setItem(chiave, JSON.stringify(stato)); } catch (e) {} }

    var M = L.mnemonica || {};
    var haSeq = L.sequenza && arr(L.sequenza.passi).length >= 3;
    var TAPPE = [
      { id: 'gancio', ic: '🎣', nome: 'Il gancio', fn: tappaGancio },
      { id: 'idee', ic: '💡', nome: 'Le idee', fn: tappaIdee },
      { id: 'memo', ic: '🧠', nome: 'Memorizza', fn: tappaMemo },
      { id: 'allena', ic: '🎯', nome: 'Allenati', fn: tappaAllena },
      { id: 'flash', ic: '🃏', nome: 'Flashcard', fn: tappaFlash },
      { id: 'sfida', ic: '🏆', nome: 'Sfida finale', fn: tappaSfida },
      { id: 'ricorda', ic: '📌', nome: 'Da ricordare', fn: tappaRicorda }
    ];
    var corrente = Math.min(stato.vista || 0, TAPPE.length - 1);
    /* minuti indicativi: aiutano a organizzarsi (si può fare in più volte) */
    var MINUTI = minuti(L);
    var TOTALE = TAPPE.reduce(function (t, x) { return t + MINUTI[x.id]; }, 0);
    /* dopo tre tappe fatte di fila, un invito (facoltativo) alla pausa */
    var fatteOra = 0, pausaVista = false;

    radice.classList.add('st');
    radice.innerHTML =
      '<div class="st-barra"><div class="w">' +
        '<button type="button" data-z="-1" aria-label="A− Testo più piccolo">A−</button>' +
        '<button type="button" data-z="1" aria-label="A+ Testo più grande">A+</button>' +
        '<button type="button" data-largo aria-pressed="false" title="Lettere e righe più distanziate">↔ Spazi</button>' +
        '<button type="button" data-zitto aria-label="Ferma la voce">🔇</button>' +
        stella(stato.punti, false) +
      '</div></div>' +
      '<nav class="st-mappa" aria-label="Le tappe della lezione">' + TAPPE.map(function (t, i) {
        return '<button type="button" class="st-tappa" data-tappa="' + i + '"><span class="tondo" aria-hidden="true">' + t.ic + '</span><small>' + (i + 1) + '. ' + t.nome + '</small><small class="st-min">~' + MINUTI[t.id] + ' min</small></button>';
      }).join('') + '</nav>' +
      '<div class="st-palco" id="st-palco" tabindex="-1"></div>';
    var palco = radice.querySelector('#st-palco');
    var zoom = 1; try { zoom = +localStorage.getItem('studio-zoom') || 1; if (localStorage.getItem('studio-largo') === '1') { radice.classList.add('st-largo'); radice.querySelector('[data-largo]').setAttribute('aria-pressed', 'true'); } } catch (e) {}
    radice.style.setProperty('--st-z', zoom);

    function punti(n) {
      stato.punti += n; salva();
      var el = radice.querySelector('.st-punti'); el.querySelector('b').textContent = stato.punti; el.querySelector('small').textContent = stato.punti === 1 ? 'punto' : 'punti';
      el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
    }
    function fatta(id) { if (!stato.fatte[id]) { stato.fatte[id] = true; fatteOra++; salva(); aggiornaMappa(); } }
    function pausa(dopo) {
      zitto();
      palco.innerHTML = '<div class="st-card st-pausa st-entra" style="text-align:center"><div style="font-size:2.6rem" aria-hidden="true">☕</div><h2 style="margin:.2rem 0">Tre tappe fatte: pausa di 2 minuti?</h2>' +
        '<p class="st-sot">Alzati, bevi un bicchiere d\'acqua, guarda fuori dalla finestra. Il cervello lavora anche in pausa: dopo si riparte meglio.</p>' +
        '<div id="st-p"><div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn oro" id="st-pv">⏱️ Faccio la pausa</button><button type="button" class="st-btn" id="st-pn">Continuo →</button></div></div></div>';
      palco.querySelector('#st-pn').onclick = dopo;
      palco.querySelector('#st-pv').onclick = function () {
        var box = palco.querySelector('#st-p'), n = 120;
        box.innerHTML = '<div class="st-conto" aria-live="off">2:00</div><div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn" id="st-pf">Ho finito la pausa →</button></div>';
        var iv = setInterval(function () {
          n--; if (n > 0) { box.firstChild.textContent = Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); return; }
          clearInterval(iv); box.firstChild.textContent = 'Si riparte! 💪'; toast('Pausa finita: si riparte! 💪');
        }, 1000);
        box.querySelector('#st-pf').onclick = function () { clearInterval(iv); dopo(); };
      };
    }
    function aggiornaMappa() {
      radice.querySelectorAll('.st-tappa').forEach(function (b, i) {
        b.classList.toggle('fatta', !!stato.fatte[TAPPE[i].id]);
        if (i === corrente) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
    }
    function vai(i, scorri) {
      zitto(); corrente = i; stato.vista = i; salva(); aggiornaMappa();
      palco.innerHTML = ''; TAPPE[i].fn(palco);
      var b = radice.querySelectorAll('.st-tappa')[i]; if (b && b.scrollIntoView) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      if (scorri) { palco.focus({ preventScroll: true }); radice.querySelector('.st-mappa').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
    function avanti(id, testo) {
      return '<div class="st-azioni"><button type="button" class="st-btn pieno" data-avanti="' + id + '">' + (testo || 'Prossima tappa →') + '</button></div>';
    }

    radice.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t || !radice.contains(t)) return;
      if (t.hasAttribute('data-leggi')) return leggi(t.getAttribute('data-leggi'), t);
      if (t.hasAttribute('data-tappa')) return vai(+t.getAttribute('data-tappa'), true);
      if (t.hasAttribute('data-avanti')) {
        if (t.getAttribute('data-avanti')) fatta(t.getAttribute('data-avanti'));
        var poi = Math.min(corrente + 1, TAPPE.length - 1);
        if (fatteOra >= 3 && !pausaVista && poi < TAPPE.length - 1) { pausaVista = true; return pausa(function () { vai(poi, true); }); }
        return vai(poi, true);
      }
      if (t.hasAttribute('data-zitto')) return zitto();
      if (t.hasAttribute('data-z')) { zoom = Math.max(0.85, Math.min(1.6, zoom + 0.1 * t.getAttribute('data-z'))); radice.style.setProperty('--st-z', zoom); try { localStorage.setItem('studio-zoom', zoom); } catch (e2) {} return; }
      if (t.hasAttribute('data-largo')) { var on = radice.classList.toggle('st-largo'); t.setAttribute('aria-pressed', on); try { localStorage.setItem('studio-largo', on ? '1' : '0'); } catch (e3) {} }
    });

    /* ═══ 1. IL GANCIO ═══ */
    function tappaGancio(el) {
      var g = L.gancio || {};
      el.innerHTML = '<p class="st-nota" style="margin:0 0 .6rem">⏱️ Tutta la lezione: circa ' + TOTALE + ' minuti. Si può fare anche in più volte: il dispositivo ricorda dove sei arrivato.</p><h2>Prima di tutto, una domanda…</h2><p class="st-sot">Non devi saperlo. Prova a indovinare: il cervello ricorda meglio quello che ha provato a indovinare.</p>' +
        '<div class="st-card st-gancio st-entra">' + tastoVoce(g.domanda) + '<div style="font-size:3rem">🤔</div><p class="q">' + esc(g.domanda) + '</p>' +
        '<div id="st-g"><button type="button" class="st-btn oro" id="st-pensa">Ci penso 5 secondi…</button></div></div>';
      el.querySelector('#st-pensa').onclick = function () {
        var box = el.querySelector('#st-g'), n = 5;
        box.innerHTML = '<div class="st-conto" aria-live="polite">5</div>';
        var iv = setInterval(function () {
          n--; if (n > 0) { box.firstChild.textContent = n; return; }
          clearInterval(iv);
          box.innerHTML = '<div class="r st-entra">💡 ' + esc(g.risposta) + '</div>' + avanti('gancio', 'Scopriamo perché →');
          if (!stato.fatte.gancio) punti(5);
        }, 1000);
      };
    }

    /* ═══ 2. LE IDEE CHIAVE ═══ */
    function evidenzia(testo, parola) {
      var t = esc(testo); if (!parola) return t;
      var p = esc(parola).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return t.replace(new RegExp('(' + p + ')', 'i'), '<mark class="st-k">$1</mark>');
    }
    function tappaIdee(el) {
      var C = arr(L.concetti), i = 0;
      function disegna() {
        if (i >= C.length) return spiega();
        var c = C[i];
        el.innerHTML = '<h2>Le idee chiave</h2><p class="st-sot">Una alla volta. Leggi, ascolta, poi vai avanti.</p>' +
          '<div class="st-card st-concetto st-entra">' + tastoVoce(c.titolo + '. ' + c.spiegazione + (c.esempio ? ' Esempio: ' + c.esempio : '')) +
          '<span class="em" aria-hidden="true">' + esc(c.emoji || '💡') + '</span><h4>' + esc(c.titolo) + '</h4><p style="margin:0">' + evidenzia(c.spiegazione, c.parola_chiave) + '</p>' +
          (c.esempio ? '<div class="st-esempio">👉 <b>Per esempio:</b> ' + esc(c.esempio) + '</div>' : '') + '</div>' +
          '<div class="st-puntini" aria-hidden="true">' + C.map(function (_, k) { return '<i' + (k === i ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' +
          '<div class="st-azioni" style="justify-content:space-between"><button type="button" class="st-btn" id="st-ind"' + (i ? '' : ' disabled') + '>← Indietro</button>' +
          '<span class="st-nota">' + (i + 1) + ' di ' + C.length + '</span><button type="button" class="st-btn pieno" id="st-av">Capito →</button></div>';
        el.querySelector('#st-ind').onclick = function () { zitto(); i--; disegna(); };
        el.querySelector('#st-av').onclick = function () { zitto(); i++; if (i > (stato.idee || 0)) { stato.idee = i; punti(1); } disegna(); };
      }
      /* spiegare con parole proprie è il modo più sicuro per capire se si è capito.
         Quello che si scrive resta solo nella pagina: non si salva e non si invia. */
      function norm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' '); }
      function haChiave(testo, chiave) {
        var T = ' ' + norm(testo) + ' ';
        var P = norm(chiave).split(' ').filter(function (w) { return w.length >= 4; });
        if (!P.length) P = norm(chiave).split(' ').filter(Boolean);
        return P.some(function (w) { return T.indexOf(w.slice(0, Math.max(4, w.length - 2))) >= 0; });
      }
      function spiega() {
        if (!C.length) return glossario();
        el.innerHTML = '<h2>💬 Spiegalo a un compagno</h2><p class="st-sot">Scegli un\'idea e spiegala con parole tue, come se un compagno fosse stato assente. Se capisci quello che dici, l\'hai imparata davvero.</p>' +
          '<div class="st-scelte st-entra">' + C.map(function (c, k) { return '<button type="button" class="st-scelta" data-c="' + k + '">' + esc((c.emoji || '💡') + ' ' + c.titolo) + '</button>'; }).join('') + '</div>' +
          '<div class="st-azioni"><button type="button" class="st-btn" id="st-salta">Salto, vado avanti →</button></div>';
        el.querySelector('#st-salta').onclick = function () { zitto(); glossario(); };
        el.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { scrivi(C[+b.getAttribute('data-c')]); }; });
      }
      function scrivi(c) {
        el.innerHTML = '<h2>💬 Spiegalo a un compagno</h2><p class="st-sot"><b>' + esc((c.emoji || '💡') + ' ' + c.titolo) + '</b> · scrivi due o tre frasi, oppure dettale con il microfono della tastiera. Resta solo qui: non si salva e non si invia.</p>' +
          '<div class="st-card st-entra"><textarea class="st-scrivi" id="st-sc" rows="5" placeholder="Allora, in pratica…"></textarea>' +
          '<div class="st-azioni"><button type="button" class="st-btn pieno" id="st-conf">Confronta con la spiegazione</button><button type="button" class="st-btn" id="st-altra">← Un\'altra idea</button></div><div id="st-esito"></div></div>';
        el.querySelector('#st-altra').onclick = spiega;
        el.querySelector('#st-conf').onclick = function () {
          var t = el.querySelector('#st-sc').value.trim(), parole = t ? t.split(/\s+/).length : 0;
          if (parole < 3) { toast('Scrivi almeno una frase 🙂'); el.querySelector('#st-sc').focus(); return; }
          var chiave = c.parola_chiave && haChiave(t, c.parola_chiave), lunga = parole >= 12;
          punti(2);
          el.querySelector('#st-esito').innerHTML =
            '<ul class="st-controlli">' +
              (c.parola_chiave ? '<li class="' + (chiave ? 'ok' : 'no') + '">' + (chiave ? '✓ Hai usato la parola chiave «' + esc(c.parola_chiave) + '».' : '💡 Prova a usare la parola chiave «' + esc(c.parola_chiave) + '».') + '</li>' : '') +
              '<li class="' + (lunga ? 'ok' : 'no') + '">' + (lunga ? '✓ Una spiegazione completa, non solo una parola.' : '💡 Aggiungi un esempio: «per esempio…».') + '</li>' +
            '</ul><div class="st-esempio" style="margin-top:.6rem">' + tastoVoce(c.spiegazione) + '📘 <b>La spiegazione della lezione:</b> ' + esc(c.spiegazione) + (c.esempio ? '<br/>👉 ' + esc(c.esempio) : '') + '</div>' +
            '<p class="st-nota">Confronta: che cosa hai detto uguale? Che cosa ti mancava?</p>' +
            '<div class="st-azioni"><button type="button" class="st-btn" id="st-ancora">💬 Un\'altra idea</button><button type="button" class="st-btn pieno" id="st-via">Avanti →</button></div>';
          el.querySelector('#st-ancora').onclick = spiega;
          el.querySelector('#st-via').onclick = function () { zitto(); glossario(); };
        };
      }
      function glossario() {
        var P = arr(L.parole);
        el.innerHTML = '<h2>Le parole importanti</h2><p class="st-sot">Tocca una carta per girarla. Prova a dire la definizione <b>prima</b> di girarla.</p>' +
          '<div class="st-glossario st-entra">' + P.map(function (p) {
            return '<button type="button" class="st-giro"><span class="in"><span class="f">' + esc(p.termine) + '</span><span class="b">' + esc(p.definizione) + '</span></span></button>';
          }).join('') + '</div>' + avanti('idee', 'Ora fissiamole in testa →');
        el.querySelectorAll('.st-giro').forEach(function (b) { b.onclick = function () { b.classList.toggle('girata'); }; });
      }
      disegna();
    }

    /* ═══ 3. MEMORIZZA: le mnemotecniche ═══ */
    function tappaMemo(el) {
      var A = M.acronimo || {}, LT = arr(A.lettere), S = M.storia || {}, TP = arr(S.tappe), IM = arr(M.immagini), TR = arr(M.trucchi);
      var h = '<h2>Memorizza con i trucchi</h2><p class="st-sot">Le mnemotecniche sono scorciatoie per il cervello: si ricorda meglio ciò che è <b>strano, buffo, colorato</b>.</p>';
      if (LT.length) {
        h += '<h3>🔤 La parola magica</h3><div class="st-card st-entra">' + tastoVoce(A.parola + '. ' + LT.map(function (l) { return l.lettera + ' come ' + l.significato; }).join('. ') + '. ' + (A.frase || '')) +
          '<p style="margin:0 0 .3rem;text-align:center" class="st-nota">Tocca ogni lettera per scoprire cosa nasconde.</p>' +
          '<div class="st-acro">' + LT.map(function (l, k) { return '<button type="button" class="st-lett" style="animation-delay:' + (k * 0.12) + 's" data-l="' + k + '" aria-label="Lettera ' + esc(l.lettera) + '">' + esc(l.lettera) + '</button>'; }).join('') + '</div>' +
          '<div class="st-acro-sig">' + LT.map(function (l) { return '<div><b>' + esc(l.lettera) + '</b><span>' + esc(l.significato) + '</span></div>'; }).join('') + '</div>' +
          (A.frase ? '<p class="st-frase">“' + fraseIniziali(A.frase) + '”</p>' : '') +
          '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn" id="st-acro-prova">🎲 Mettimi alla prova</button></div><div id="st-acro-q"></div></div>';
      }
      if (TP.length) {
        h += '<h3>🏰 Il palazzo della memoria</h3><p class="st-sot">Chiudi gli occhi e cammina per il Convitto: in ogni stanza c\'è una scena assurda. Ripercorri il giro e ritrovi i concetti.</p>' +
          '<div class="st-card st-entra">' + tastoVoce((S.titolo ? S.titolo + '. ' : '') + TP.map(function (t) { return t.luogo + ': ' + t.immagine; }).join('. ')) +
          (S.titolo ? '<p style="font-weight:700;color:var(--bosco);margin:0 2.6rem .8rem 0">' + esc(S.titolo) + '</p>' : '') +
          '<div class="st-palazzo">' + TP.map(function (t, k) { return '<div class="st-luogo"><span class="n">' + (k + 1) + '</span><span class="l">' + esc(t.luogo) + '</span><span class="i">' + esc(t.immagine) + '</span><span class="c">' + esc(t.concetto) + '</span></div>'; }).join('') + '</div>' +
          '<div class="st-azioni"><button type="button" class="st-btn" id="st-pal-prova">🚶 Rifai il giro a memoria</button></div><div id="st-pal-q"></div></div>';
      }
      if (M.filastrocca) {
        h += '<h3>🎵 La filastrocca</h3><p class="st-sot">Leggila ad alta voce 3 volte. Poi premi “Nascondi parole”: ogni volta ne sparisce qualcuna e tu la dici lo stesso. È la tecnica della <b>scomparsa progressiva</b>.</p>' +
          '<div class="st-card st-entra">' + tastoVoce(M.filastrocca) + '<div class="st-filastrocca" id="st-fil"></div>' +
          '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn" id="st-fil-meno">🙈 Nascondi parole</button><button type="button" class="st-btn" id="st-fil-tutto">↺ Ricomincia</button></div></div>';
      }
      if (IM.length) {
        h += '<h3>🖼️ Le immagini mentali</h3><p class="st-sot">Immagina ogni scena per 5 secondi, il più grande e colorata possibile.</p><div class="st-imm st-entra">' +
          IM.map(function (m) { return '<div><span class="e" aria-hidden="true">' + esc(m.emoji || '✨') + '</span><span><b>' + esc(m.concetto) + '</b><span>' + esc(m.immagine) + '</span></span></div>'; }).join('') + '</div>';
      }
      if (TR.length) h += '<h3>🪄 Altri trucchi</h3><ul class="st-trucchi st-entra">' + TR.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
      el.innerHTML = h + avanti('memo', 'Ora alleniamoci →');

      el.querySelectorAll('.st-lett').forEach(function (b) {
        b.onclick = function () { var k = +b.getAttribute('data-l'); b.classList.add('on'); el.querySelectorAll('.st-acro-sig div')[k].classList.add('on'); leggi(LT[k].lettera + ': ' + LT[k].significato); };
      });
      var bp = el.querySelector('#st-acro-prova');
      if (bp) bp.onclick = function () {
        el.querySelectorAll('.st-acro-sig div').forEach(function (d) { d.classList.remove('on'); });
        el.querySelectorAll('.st-lett').forEach(function (d) { d.classList.remove('on'); });
        miniQuiz(el.querySelector('#st-acro-q'), mescola(LT).map(function (l) {
          return { dom: 'Cosa vuol dire la lettera «' + l.lettera + '»?', giusta: l.significato, altre: LT.filter(function (x) { return x !== l; }).map(function (x) { return x.significato; }) };
        }), 'Parola magica imparata! 🔤');
      };
      var pp = el.querySelector('#st-pal-prova');
      if (pp) pp.onclick = function () {
        miniQuiz(el.querySelector('#st-pal-q'), TP.map(function (t) {
          return { dom: 'Sei qui: ' + t.luogo + '. Che cosa ti ricorda?', giusta: t.concetto, altre: TP.filter(function (x) { return x !== t; }).map(function (x) { return x.concetto; }) };
        }), 'Giro completato! 🏰');
      };
      var fil = el.querySelector('#st-fil');
      if (fil) {
        var parole = [], nascoste = 0;
        fil.innerHTML = String(M.filastrocca).split(/\n+/).map(function (v) {
          return '<span class="v">' + v.split(/(\s+)/).map(function (w) {
            if (!/[A-Za-zÀ-ÿ0-9]{3,}/.test(w)) return esc(w);
            parole.push(0); return '<span class="w">' + esc(w) + '</span>';
          }).join('') + '</span>';
        }).join('');
        var ws = fil.querySelectorAll('.w'), ordine = mescola(Array.prototype.map.call(ws, function (_, k) { return k; }));
        el.querySelector('#st-fil-meno').onclick = function () {
          var quante = Math.max(1, Math.ceil(ws.length / 4));
          for (var k = 0; k < quante && nascoste < ws.length; k++, nascoste++) { var w = ws[ordine[nascoste]]; w.classList.add('buco'); w.title = 'Tocca per sbirciare'; }
          if (nascoste >= ws.length) toast('Tutte nascoste: ora dilla a voce! 🎤');
        };
        el.querySelector('#st-fil-tutto').onclick = function () { nascoste = 0; ws.forEach(function (w) { w.classList.remove('buco', 'vista'); }); };
        fil.addEventListener('click', function (e) { var w = e.target.closest('.buco'); if (w) w.classList.toggle('vista'); });
      }
    }
    function fraseIniziali(f) {
      return String(f).split(/(\s+)/).map(function (w) { var m = w.match(/^([^A-Za-zÀ-ÿ]*)([A-Za-zÀ-ÿ])(.*)$/); return m ? esc(m[1]) + '<b>' + esc(m[2]) + '</b>' + esc(m[3]) : esc(w); }).join('');
    }
    /* domande a scelta in fila, usate dalle mnemotecniche */
    function miniQuiz(box, domande, bravo) {
      var k = 0, giuste = 0;
      function una() {
        if (k >= domande.length) {
          var tutte = giuste === domande.length;
          box.innerHTML = '<div class="st-spiega ' + (tutte ? 'ok' : 'no') + ' st-entra" role="status">' + (tutte ? '🎉 Tutte giuste al primo colpo!' : giuste + ' su ' + domande.length + ' al primo colpo. Riguarda il trucco qui sopra e riprova.') + '</div>' +
            (tutte ? '' : '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn">↺ Riprova</button></div>');
          if (tutte) { punti(5); toast(bravo); } else box.querySelector('button').onclick = function () { k = giuste = 0; domande = mescola(domande); una(); };
          return;
        }
        var d = domande[k], primo = true, opz = mescola([d.giusta].concat(mescola(d.altre).slice(0, 2)));
        box.innerHTML = '<div class="st-entra" style="margin-top:1rem"><p class="st-cont">' + (k + 1) + ' / ' + domande.length + '</p><p class="st-dom" style="padding:0">' + esc(d.dom) + '</p><div class="st-scelte">' +
          opz.map(function (o) { return '<button type="button" class="st-scelta">' + esc(o) + '</button>'; }).join('') + '</div></div>';
        box.querySelectorAll('.st-scelta').forEach(function (b, i) {
          b.onclick = function () {
            if (opz[i] === d.giusta) { box.querySelectorAll('.st-scelta').forEach(function (x) { x.disabled = true; }); b.classList.add('ok'); if (primo) { giuste++; punti(2); } k++; setTimeout(una, 650); }
            else { b.classList.add('no'); b.disabled = true; primo = false; }
          };
        });
      }
      una();
    }

    /* ═══ 4. ALLENATI ═══ */
    function tappaAllena(el) {
      var schede = [];
      if (arr(L.quiz).length) schede.push(['quiz', '❓ Quiz', esQuiz]);
      if (arr(L.vero_falso).length) schede.push(['vf', '✔️ Vero o falso', esVF]);
      if (arr(L.completa).length) schede.push(['completa', '✏️ Completa', esCompleta]);
      if (arr(L.abbina).length >= 3) schede.push(['abbina', '🔗 Abbina', esAbbina]);
      if (haSeq) schede.push(['ordina', '🔢 In ordine', esOrdina]);
      var fatteEs = stato.esercizi || (stato.esercizi = {});
      el.innerHTML = '<h2>Allenati</h2><p class="st-sot">Scegli tu da dove partire. Se sbagli non perdi niente: leggi la spiegazione e riprova.</p>' +
        '<div class="st-schede" role="tablist">' + schede.map(function (s, i) { return '<button type="button" role="tab" data-s="' + i + '" class="' + (fatteEs[s[0]] ? 'fatta' : '') + '">' + s[1] + '</button>'; }).join('') + '</div><div id="st-es"></div>';
      var box = el.querySelector('#st-es');
      function apri(i) {
        zitto();
        el.querySelectorAll('.st-schede button').forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
        schede[i][2](box, function () {
          fatteEs[schede[i][0]] = true; salva();
          el.querySelectorAll('.st-schede button')[i].classList.add('fatta');
          var dopo = schede.filter(function (s) { return !fatteEs[s[0]]; })[0];
          if (!dopo) { fatta('allena'); coriandoli(); }
          box.insertAdjacentHTML('beforeend', '<div class="st-azioni">' + (dopo ? '<button type="button" class="st-btn pieno" data-s2="' + schede.indexOf(dopo) + '">Prossimo: ' + dopo[1] + ' →</button>' : '') +
            '<button type="button" class="st-btn' + (dopo ? '' : ' pieno') + '" data-avanti="' + (dopo ? '' : 'allena') + '">' + (dopo ? 'Salta alle flashcard' : 'Tutto fatto! Flashcard →') + '</button></div>');
          var s2 = box.querySelector('[data-s2]'); if (s2) s2.onclick = function () { apri(+s2.getAttribute('data-s2')); };
        });
      }
      el.querySelectorAll('.st-schede button').forEach(function (b) { b.onclick = function () { apri(+b.getAttribute('data-s')); }; });
      if (schede.length) apri(Math.max(0, schede.findIndex(function (s) { return !fatteEs[s[0]]; })));
    }
    /* una sequenza di domande a scelta con spiegazione */
    function serie(box, domande, fine, opz) {
      opz = opz || {};
      var k = 0, giuste = 0;
      function una() {
        if (k >= domande.length) {
          box.innerHTML = '<div class="st-card st-finale st-entra"><div class="st-medaglia">' + (giuste === domande.length ? '🏅' : giuste >= domande.length * 0.6 ? '👍' : '💪') + '</div><h2>' + giuste + ' su ' + domande.length + ' al primo colpo</h2><p class="st-sot">' + (giuste === domande.length ? 'Perfetto, niente da aggiungere!' : giuste >= domande.length * 0.6 ? 'Buon lavoro. Le domande sbagliate le ritrovi in «I miei errori».' : 'Qui serve un altro giro: rileggi le idee chiave, poi riprova. Le domande sbagliate le ritrovi in «I miei errori».') + '</p></div>';
          return fine && fine(giuste);
        }
        var d = domande[k], sbagli = 0;
        box.innerHTML = '<div class="st-card st-entra">' + tastoVoce(d.voce || d.dom) + '<p class="st-cont">' + (k + 1) + ' / ' + domande.length + '</p>' +
          '<div class="st-barra-p"><i style="width:' + (k / domande.length * 100) + '%"></i></div><p class="st-dom">' + d.html + '</p>' +
          '<div class="' + (d.vf ? 'st-vf' : d.chips ? 'st-chips' : 'st-scelte') + '">' + d.opz.map(function (o, i) { return '<button type="button" class="st-scelta" data-i="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div><div class="st-esito" aria-live="polite"></div></div>';
        box.querySelectorAll('.st-scelta').forEach(function (b) {
          b.onclick = function () {
            var i = +b.getAttribute('data-i'), sotto = box.querySelector('.st-esito');
            if (i === d.giusta) {
              box.querySelectorAll('.st-scelta').forEach(function (x) { x.disabled = true; });
              b.classList.add('ok'); /* tirare a indovinare non rende: niente punti quando resta una sola risposta possibile, o quasi */
              if (!sbagli) { giuste++; punti(10); esito(d.t, true); } else if (sbagli === 1 && d.opz.length > 2) punti(3);
              if (d.buco) { var bu = box.querySelector('.st-buco'); bu.textContent = d.opz[i]; bu.classList.add('ok'); }
              toast(pesca(BRAVO));
              sotto.innerHTML = (d.spiega ? '<div class="st-spiega ok">✅ ' + esc(d.spiega) + '</div>' : '') + '<div class="st-azioni"><button type="button" class="st-btn pieno">Avanti →</button></div>';
              sotto.querySelector('button').onclick = function () { k++; una(); };
              sotto.querySelector('button').focus();
            } else {
              b.classList.add('no'); b.disabled = true;
              if (!sbagli) esito(d.t, false);
              if (!sbagli && opz.aiuto !== false) sotto.innerHTML = '<div class="st-spiega no">🤔 ' + pesca(DAI) + '</div>';
              sbagli++;
            }
          };
        });
      }
      una();
    }
    function esQuiz(box, fine) {
      serie(box, mescola(arr(L.quiz)).map(function (q) {
        var ord = mescola(q.opzioni.map(function (_, i) { return i; }));
        return { t: q.domanda, dom: q.domanda + '. ' + ord.map(function (i, n) { return 'Risposta ' + (n + 1) + ': ' + q.opzioni[i]; }).join('. '), html: esc(q.domanda), opz: ord.map(function (i) { return q.opzioni[i]; }), giusta: ord.indexOf(q.corretta), spiega: q.spiegazione };
      }), fine);
    }
    function esVF(box, fine) {
      serie(box, mescola(arr(L.vero_falso)).map(function (q) {
        return { t: q.affermazione, dom: 'Vero o falso? ' + q.affermazione, html: esc(q.affermazione), opz: ['👍 Vero', '👎 Falso'], giusta: q.vero ? 0 : 1, spiega: (q.vero ? 'Vero. ' : 'Falso. ') + (q.spiegazione || ''), vf: true };
      }), fine);
    }
    function esCompleta(box, fine) {
      serie(box, mescola(arr(L.completa)).map(function (q) {
        var opz = mescola([q.risposta].concat(arr(q.distrattori).slice(0, 3)));
        var parti = String(q.frase).split(/_{2,}/);
        return { t: q.frase, dom: String(q.frase).replace(/_{2,}/, ' … '), html: esc(parti[0]) + '<span class="st-buco">?</span>' + esc(parti.slice(1).join(' ')), opz: opz, giusta: opz.indexOf(q.risposta), chips: true, buco: true };
      }), fine);
    }
    function esAbbina(box, fine) {
      var C = mescola(arr(L.abbina)).slice(0, 6), sx = mescola(C), dx = mescola(C), sel = null, fatti = 0, errori = 0, pulita = true;
      box.innerHTML = '<div class="st-card st-entra"><p class="st-dom" style="padding:0">Tocca un elemento a sinistra, poi quello che gli corrisponde a destra.</p><div class="st-abbina"><div class="col">' +
        sx.map(function (c) { return '<button type="button" class="st-scelta" data-sx="' + C.indexOf(c) + '">' + esc(c.sinistra) + '</button>'; }).join('') + '</div><div class="col">' +
        dx.map(function (c) { return '<button type="button" class="st-scelta" data-dx="' + C.indexOf(c) + '">' + esc(c.destra) + '</button>'; }).join('') + '</div></div><div class="st-esito"></div></div>';
      box.querySelectorAll('[data-sx]').forEach(function (b) {
        b.onclick = function () { box.querySelectorAll('[data-sx]').forEach(function (x) { x.classList.remove('sel'); }); sel = b; b.classList.add('sel'); };
      });
      box.querySelectorAll('[data-dx]').forEach(function (b) {
        b.onclick = function () {
          if (!sel) return toast('Prima scegli a sinistra 👈');
          if (sel.getAttribute('data-sx') === b.getAttribute('data-dx')) {
            [sel, b].forEach(function (x) { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; });
            sel = null; fatti++; if (pulita) punti(6); pulita = true; toast(pesca(BRAVO));
            if (fatti === C.length) { box.querySelector('.st-esito').innerHTML = '<div class="st-spiega ok">🎉 Tutte le coppie trovate' + (errori ? ' (' + errori + ' tentativi a vuoto)' : ' senza errori!') + '</div>'; fine(); }
          } else { errori++; pulita = false; b.classList.add('no'); setTimeout(function () { b.classList.remove('no'); }, 450); }
        };
      });
    }
    function esOrdina(box, fine) {
      var P = arr(L.sequenza.passi), ord = mescola(P.map(function (_, i) { return i; })), prove = 0;
      if (ord.every(function (v, i) { return v === i; })) ord.reverse();
      function disegna(controllato) {
        box.innerHTML = '<div class="st-card st-entra"><p class="st-dom" style="padding:0">' + esc(L.sequenza.titolo || 'Metti in ordine') + '</p><p class="st-nota">Usa le frecce per spostare i passaggi.</p><ol class="st-ordina">' +
          ord.map(function (v, i) {
            return '<li class="' + (controllato ? (v === i ? 'ok' : 'no') : '') + '"><span>' + esc(P[v]) + '</span><button type="button" data-su="' + i + '" aria-label="Sposta su"' + (i ? '' : ' disabled') + '>↑</button><button type="button" data-giu="' + i + '" aria-label="Sposta giù"' + (i < ord.length - 1 ? '' : ' disabled') + '>↓</button></li>';
          }).join('') + '</ol><div class="st-azioni"><button type="button" class="st-btn pieno" id="st-ctrl">Controlla</button></div><div class="st-esito"></div></div>';
        box.querySelectorAll('[data-su],[data-giu]').forEach(function (b) {
          b.onclick = function () {
            var i = +(b.getAttribute('data-su') || b.getAttribute('data-giu')), j = b.hasAttribute('data-su') ? i - 1 : i + 1, t = ord[i]; ord[i] = ord[j]; ord[j] = t; disegna();
            box.querySelector('[data-' + (j < i ? 'su' : 'giu') + '="' + j + '"]') && box.querySelector('[data-' + (j < i ? 'su' : 'giu') + '="' + j + '"]').focus();
          };
        });
        box.querySelector('#st-ctrl').onclick = function () {
          var giusti = ord.filter(function (v, i) { return v === i; }).length;
          disegna(true); prove++;
          if (giusti === ord.length) { punti(prove === 1 ? 15 : 5); toast('Sequenza perfetta! 🔢'); box.querySelector('#st-ctrl').remove(); box.querySelector('.st-esito').innerHTML = '<div class="st-spiega ok">🎉 Tutto nell\'ordine giusto!</div>'; fine(); }
          else box.querySelector('.st-esito').innerHTML = '<div class="st-spiega no">' + giusti + ' su ' + ord.length + ' al posto giusto (in verde). Sposta quelli rossi e ricontrolla.</div>';
        };
      }
      disegna();
    }

    /* ═══ 5. FLASHCARD (ripetizione: le carte sbagliate tornano) ═══ */
    function tappaFlash(el) {
      var F = arr(L.flashcard), mazzo = mescola(F.map(function (_, i) { return i; })), sapute = 0, giri = 0;
      function disegna() {
        if (!mazzo.length) {
          el.innerHTML = '<h2>Flashcard</h2><div class="st-card st-finale st-entra"><div class="st-medaglia">🃏</div><h2>Mazzo finito!</h2><p class="st-sot">' + F.length + ' carte imparate in ' + giri + ' giri.</p></div>' + avanti('flash', 'Alla sfida finale →');
          coriandoli(); return;
        }
        var c = F[mazzo[0]];
        el.innerHTML = '<h2>Flashcard</h2><p class="st-sot">Leggi la domanda, rispondi <b>ad alta voce</b>, poi gira la carta. Sii onesto/a: le carte che non sai tornano in fondo al mazzo.</p>' +
          '<div class="st-mazzo"><span>🃏 Nel mazzo: ' + mazzo.length + '</span><span>✅ Sapute: ' + sapute + '/' + F.length + '</span></div>' +
          '<button type="button" class="st-giro st-flash st-entra" id="st-carta"><span class="in"><span class="f">' + esc(c.fronte) + '</span><span class="b">' + esc(c.retro) + '</span></span></button>' +
          '<div class="st-azioni" style="justify-content:center" id="st-fa"><button type="button" class="st-btn" data-leggi="' + esc(c.fronte) + '">🔊 Ascolta</button><button type="button" class="st-btn oro" id="st-gira">Gira la carta</button></div>';
        var carta = el.querySelector('#st-carta');
        function gira() {
          carta.classList.add('girata');
          el.querySelector('#st-fa').innerHTML = '<button type="button" class="st-btn" id="st-no">↻ Ripassala</button><button type="button" class="st-btn pieno" id="st-si">✓ La sapevo</button>';
          el.querySelector('#st-no').onclick = function () { mazzo.push(mazzo.shift()); giri++; disegna(); };
          el.querySelector('#st-si').onclick = function () { mazzo.shift(); sapute++; giri++; punti(3); disegna(); };
        }
        carta.onclick = gira; el.querySelector('#st-gira').onclick = gira;
      }
      if (!F.length) { el.innerHTML = '<h2>Flashcard</h2><p class="st-sot">Questa lezione non ha flashcard.</p>' + avanti('flash'); return; }
      disegna();
    }

    /* ═══ 6. SFIDA FINALE: un po' di tutto, in ordine sparso ═══ */
    function tappaSfida(el) {
      var pool = [];
      arr(L.quiz).forEach(function (q) { pool.push({ q: q, t: 'quiz' }); });
      arr(L.vero_falso).forEach(function (q) { pool.push({ q: q, t: 'vf' }); });
      arr(L.completa).forEach(function (q) { pool.push({ q: q, t: 'completa' }); });
      var scelte = mescola(pool).slice(0, 10);
      el.innerHTML = '<h2>La sfida finale</h2><p class="st-sot">' + scelte.length + ' domande miste. Niente fretta, niente timer: conta solo azzeccarle al primo colpo.</p><div id="st-sf"></div>';
      var box = el.querySelector('#st-sf');
      serie(box, scelte.map(function (x) {
        var q = x.q;
        if (x.t === 'vf') return { t: q.affermazione, dom: 'Vero o falso? ' + q.affermazione, html: '<small class="st-cont">Vero o falso?</small><br>' + esc(q.affermazione), opz: ['👍 Vero', '👎 Falso'], giusta: q.vero ? 0 : 1, spiega: q.spiegazione, vf: true };
        if (x.t === 'completa') {
          var o = mescola([q.risposta].concat(arr(q.distrattori).slice(0, 3))), p = String(q.frase).split(/_{2,}/);
          return { t: q.frase, dom: String(q.frase).replace(/_{2,}/, ' … '), html: esc(p[0]) + '<span class="st-buco">?</span>' + esc(p.slice(1).join(' ')), opz: o, giusta: o.indexOf(q.risposta), chips: true, buco: true };
        }
        var ord = mescola(q.opzioni.map(function (_, i) { return i; }));
        return { t: q.domanda, dom: q.domanda, html: esc(q.domanda), opz: ord.map(function (i) { return q.opzioni[i]; }), giusta: ord.indexOf(q.corretta), spiega: q.spiegazione };
      }), function (giuste) {
        var n = scelte.length, stelle = giuste >= n ? 3 : giuste >= n * 0.7 ? 2 : giuste >= n * 0.4 ? 1 : 0;
        stato.sfida = Math.max(stato.sfida || 0, giuste); stato.sfidaN = n; fatta('sfida'); if (stelle) { punti(stelle * 10); coriandoli(); }
        box.innerHTML = '<div class="st-card st-finale st-entra"><div class="st-medaglia">' + ['💪', '🥉', '🥈', '🥇'][stelle] + '</div>' +
          '<div class="st-stelle">' + [0, 1, 2].map(function (k) { return '<span style="animation-delay:' + (0.3 + k * 0.25) + 's">' + (k < stelle ? '⭐' : '☆') + '</span>'; }).join('') + '</div>' +
          '<h2>' + giuste + ' su ' + n + ' al primo colpo' + (stelle > 1 ? '!' : '') + '</h2><p class="st-sot">' + (stelle === 3 ? 'Sei pronto/a per l\'interrogazione. 💪' : stelle === 2 ? 'Ci sei quasi: ripassa le flashcard e riprova.' : 'Rifai il giro delle idee e dei trucchi, poi ritenta: andrà meglio.') + (giuste < n ? ' Le domande sbagliate le ritrovi nella prossima tappa, in «I miei errori».' : '') + '</p>' +
          '<div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn" data-tappa="5">↺ Riprova</button><button type="button" class="st-btn pieno" data-avanti="sfida">Le cose da ricordare →</button></div></div>';
      }, { aiuto: false });
    }

    /* ═══ 7. DA RICORDARE ═══ */
    function tappaRicorda(el) {
      var R = arr(L.da_ricordare);
      var tot = TAPPE.length - 1, F = stato.fatte, fatte = TAPPE.filter(function (t) { return t.id !== 'ricorda' && F[t.id]; }).length;
      /* studiata = le idee lette e almeno una prova. Chi salta qui trova le frasi, ma la lezione non risulta fatta e non entra nel ripasso */
      var studiata = !!(F.idee && (F.allena || F.flash || F.sfida)), manca = F.idee ? 3 : 1;
      el.innerHTML = '<h2>Le cose da ricordare</h2><p class="st-sot">' + (studiata ? 'Se ti resta in testa solo questo, sei a posto. Ascoltale prima di dormire: il sonno fissa i ricordi.' : 'Le frasi essenziali della lezione. Leggerle è un buon inizio, ma per ricordarle bisogna mettersi alla prova.') + '</p>' +
        '<div class="st-card st-entra">' + tastoVoce(R.join('. ')) + '<ol class="st-ricorda">' + R.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol></div>' +
        '<div id="st-errori"></div>' +
        '<div class="st-card st-finale st-entra"><div class="st-medaglia">' + (L.icona || '🎓') + '</div><h2>' + esc(L.titolo) + '</h2><p class="st-sot">Tappe completate: ' + fatte + ' di ' + tot + ' · ⭐ ' + stato.punti + ' punti' + (stato.sfida ? ' · sfida ' + stato.sfida + '/' + (stato.sfidaN || 10) : '') + '</p>' +
        (studiata ? '<p class="st-nota">🔁 <b>Il trucco del ripasso</b>: ci pensa la Sala studio. <b>Domani</b>, <b>tra 3 giorni</b> e <b>tra una settimana</b>, aprendo la Sala studio su questo dispositivo, trovi un ripasso lampo di 5 domande. Se va male, si rifà il giorno dopo.</p>' :
          '<p class="st-nota">🔁 <b>Manca poco per il ripasso</b>: ' + (F.idee ? 'fai almeno una prova (Allenati, Flashcard o Sfida finale)' : 'passa dalle idee chiave e fai almeno una prova (Allenati, Flashcard o Sfida finale)') + '. Poi la Sala studio ti ripropone la lezione nei giorni giusti.</p>') +
        '<div class="st-azioni" style="justify-content:center">' + (studiata ? '<button type="button" class="st-btn" data-tappa="4">🃏 Ripassa con le flashcard</button>' : '<button type="button" class="st-btn pieno" data-tappa="' + manca + '">' + (F.idee ? '🎯 Vai ad Allenati' : '💡 Vai alle idee') + '</button>') + '<button type="button" class="st-btn" id="st-azzera">↺ Ricomincia da zero</button></div></div>';
      if (window.MEMORIA) MEMORIA.errori(el.querySelector('#st-errori'), String(opz.id || '').replace(/-app$/, ''));
      if (studiata) {
        fatta('ricorda');
        if (window.RIPASSO) RIPASSO.registra(L, opz.id || L.titolo, location.pathname + location.search + location.hash);
      }
      el.querySelector('#st-azzera').onclick = function () { FINESTRA.chiedi({ titolo: 'Ricominciare da zero?', testo: 'Tappe fatte e punti di questa lezione si cancellano.', si: 'Ricomincia', pericolo: true }).then(function (ok) { if (ok) { stato = { fatte: {}, punti: 0, vista: 0 }; salva(); radice.querySelector('.st-punti b').textContent = 0; vai(0, true); } }); };
    }

    vai(corrente);
  }

  /* anche per i formati (aula/studio/formati.js): escape room, mappa, sfida a squadre e gli altri modi */
  return { avvia: avvia, stella: stella, esc: esc, toast: toast, mescola: mescola, pesca: pesca, coriandoli: coriandoli, leggi: leggi, zitto: zitto, tastoVoce: tastoVoce, BRAVO: BRAVO, esito: esito, minutiTotali: minutiTotali, livello: livello, haApprofondita: haApprofondita, pulisciApprofondita: pulisciApprofondita, haArea: haArea, area: area, testoVero: testoVero };
})();
