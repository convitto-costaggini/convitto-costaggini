/* ════════════════════════════════════════════════════════
   SALA STUDIO — l'Area di approfondimento (lezione.html?v=app)
   Un percorso suo, diverso da quello della Ridotta, per chi vuole andare più a fondo:
     📖 Il dossier · ⚠️ Le trappole        → medaglia di bronzo («Hai capito»)
     🧭 Il caso · ⚖️ Asserzione e ragione · 🔎 Trova l'errore → medaglia d'argento («Sai applicare»)
     ✍️ Scrivi da esperto · 🏅 Sfida dell'esperto              → medaglia d'oro («Ragioni da esperto»)
     📌 Da ricordare
   APPROFONDIMENTO.avvia(lezione, elemento, {id})   lezione con L.approfondita nella forma «Area» (STUDIO.haArea)
   APPROFONDIMENTO.minuti(lezione)                  minuti indicativi di tutta l'Area
   Le tappe senza contenuti si saltano. I progressi restano solo nel browser (localStorage «studio-area-<id>»);
   quello che il ragazzo scrive resta nella pagina: non si salva e non si invia.
   ════════════════════════════════════════════════════════ */
window.APPROFONDIMENTO = (function () {
  'use strict';
  var S = window.STUDIO, esc = S.esc, mescola = S.mescola;
  function arr(x) { return Array.isArray(x) ? x : []; }
  function tastoVoce(t) { return S.tastoVoce(t); }
  function paragrafi(t) { return String(t || '').split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean); }
  function norm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' '); }
  /* una parola chiave si conta trovata anche con un'altra desinenza (grassi/grasso, funzionare/funzionano):
     restituisce la parola come l'ha scritta il ragazzo, oppure '' */
  function trovata(testo, parola) {
    var P = norm(parola).trim(); if (!P) return '';
    var radice = P.length >= 5 ? P.slice(0, Math.max(4, P.length - 2)) : P;
    var parole = String(testo || '').split(/[^0-9A-Za-zÀ-ÿ]+/).filter(Boolean);
    for (var k = 0; k < parole.length; k++) { var n = norm(parole[k]).trim(); if (n === P || (P.length >= 5 && n.indexOf(radice) === 0)) return parole[k]; }
    return P.indexOf(' ') > 0 && (' ' + norm(testo) + ' ').indexOf(' ' + P + ' ') >= 0 ? parola : '';
  }

  var MEDAGLIE = [
    { id: 'bronzo', ic: '🥉', nome: 'Bronzo', cosa: 'Hai capito' },
    { id: 'argento', ic: '🥈', nome: 'Argento', cosa: 'Sai applicare' },
    { id: 'oro', ic: '🥇', nome: 'Oro', cosa: 'Ragioni da esperto' }
  ];
  /* min: minuti indicativi; ha: la tappa c'è solo se ci sono i contenuti */
  var TUTTE = [
    { id: 'dossier', ic: '📖', nome: 'Il dossier', med: 'bronzo', ha: function (A) { return A.dossier.length > 0; }, min: function (A) { return 2 + A.dossier.length * 3; } },
    { id: 'trappole', ic: '⚠️', nome: 'Le trappole', med: 'bronzo', ha: function (A) { return arr(A.trappole).length > 0; }, min: function (A) { return 1 + arr(A.trappole).length; } },
    { id: 'caso', ic: '🧭', nome: 'Il caso', med: 'argento', ha: function (A) { return arr(A.casi).length > 0; }, min: function (A) { return arr(A.casi).length * 4; } },
    { id: 'asserzioni', ic: '⚖️', nome: 'Asserzione e ragione', med: 'argento', ha: function (A) { return arr(A.asserzioni).length > 0; }, min: function (A) { return 1 + arr(A.asserzioni).length; } },
    { id: 'errori', ic: '🔎', nome: 'Trova l\'errore', med: 'argento', ha: function (A) { return arr(A.errori).length > 0; }, min: function (A) { return arr(A.errori).length * 2; } },
    { id: 'scrivi', ic: '✍️', nome: 'Scrivi da esperto', med: 'oro', ha: function (A) { return arr(A.aperte).length > 0; }, min: function (A) { return arr(A.aperte).length * 5; } },
    { id: 'sfida', ic: '🏅', nome: 'Sfida dell\'esperto', med: 'oro', ha: function (A) { return arr(A.sfida).length > 0; }, min: function (A) { return 1 + Math.ceil(arr(A.sfida).length * 0.7); } },
    { id: 'ricorda', ic: '📌', nome: 'Da ricordare', med: null, ha: function () { return true; }, min: function () { return 1; } }
  ];
  function tappe(A) { return TUTTE.filter(function (t) { return t.ha(A); }); }
  function minuti(L) { var A = S.area(L); return A ? tappe(A).reduce(function (n, t) { return n + t.min(A); }, 0) : 0; }

  var RISPOSTE_AR = [
    'A e R sono vere, e R spiega A',
    'A e R sono vere, ma R non spiega A',
    'A è vera, R è falsa',
    'A è falsa, R è vera',
    'A e R sono false'
  ];
  var ORO = 0.7; /* per l'oro: almeno il 70% di risposte giuste nella sfida dell'esperto (le scommesse contano solo per i punti) */
  function giustaAR(x) { return x.a && x.r ? (x.nesso ? 0 : 1) : x.a ? 2 : x.r ? 3 : 4; }

  function avvia(L, radice, opz) {
    opz = opz || {};
    var A = S.area(L);
    if (!A) { radice.innerHTML = ''; return; }
    var T = tappe(A);
    var chiave = 'studio-area-' + (opz.id || L.titolo || 'lezione');
    var stato = { fatte: {}, punti: 0, vista: 0 };
    try { var s0 = JSON.parse(localStorage.getItem(chiave) || 'null'); if (s0 && s0.fatte) stato = s0; } catch (e) {}
    function salva() { try { localStorage.setItem(chiave, JSON.stringify(stato)); } catch (e) {} }
    var corrente = Math.min(stato.vista || 0, T.length - 1);
    var TOT = T.reduce(function (n, t) { return n + t.min(A); }, 0);

    radice.classList.add('st', 'ap');
    radice.innerHTML =
      '<div class="st-barra"><div class="w">' +
        '<button type="button" data-z="-1" aria-label="A− Testo più piccolo">A−</button>' +
        '<button type="button" data-z="1" aria-label="A+ Testo più grande">A+</button>' +
        '<button type="button" data-largo aria-pressed="false" title="Lettere e righe più distanziate">↔ Spazi</button>' +
        '<button type="button" data-zitto aria-label="Ferma la voce">🔇</button>' +
        S.stella(stato.punti, true) +
      '</div></div>' +
      '<div class="ap-medaglie" aria-label="Le medaglie dell\'Area di approfondimento"></div>' +
      '<nav class="st-mappa" aria-label="Le tappe dell\'Area di approfondimento">' + T.map(function (t, i) {
        return '<button type="button" class="st-tappa ap-t-' + (t.med || 'fine') + '" data-tappa="' + i + '"><span class="tondo" aria-hidden="true">' + t.ic + '</span><small>' + (i + 1) + '. ' + t.nome + '</small><small class="st-min">~' + t.min(A) + ' min</small></button>';
      }).join('') + '</nav>' +
      '<div class="st-palco" id="ap-palco" tabindex="-1"></div>';
    var palco = radice.querySelector('#ap-palco');
    var zoom = 1; try { zoom = +localStorage.getItem('studio-zoom') || 1; if (localStorage.getItem('studio-largo') === '1') { radice.classList.add('st-largo'); radice.querySelector('[data-largo]').setAttribute('aria-pressed', 'true'); } } catch (e) {}
    radice.style.setProperty('--st-z', zoom);

    function punti(n) {
      if (!n) return;
      stato.punti = Math.max(0, stato.punti + n); salva();
      var el = radice.querySelector('.st-punti'); el.querySelector('b').textContent = stato.punti; el.querySelector('small').textContent = stato.punti === 1 ? 'punto' : 'punti';
      el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
    }
    function vinte() {
      return MEDAGLIE.filter(function (m, k) {
        var serve = T.filter(function (t) { return t.med && MEDAGLIE.map(function (x) { return x.id; }).indexOf(t.med) <= k; });
        return serve.length > 0 && serve.every(function (t) { return stato.fatte[t.id]; });
      }).map(function (m) { return m.id; });
    }
    function disegnaMedaglie() {
      var v = vinte();
      radice.querySelector('.ap-medaglie').innerHTML = MEDAGLIE.map(function (m) {
        var ok = v.indexOf(m.id) >= 0;
        return '<div class="ap-med' + (ok ? ' vinta' : '') + '"><span aria-hidden="true">' + m.ic + '</span><b>' + m.nome + '</b><small>' + m.cosa + (ok ? ' ✓' : '') + '</small></div>';
      }).join('');
    }
    function fatta(id) {
      if (stato.fatte[id]) return;
      var prima = vinte(); stato.fatte[id] = true; salva(); aggiornaMappa();
      var nuova = vinte().filter(function (m) { return prima.indexOf(m) < 0; })[0];
      if (nuova) { var m = MEDAGLIE.filter(function (x) { return x.id === nuova; })[0]; S.toast('Medaglia ' + m.nome + ' ' + m.ic + ' · ' + m.cosa); S.coriandoli(); }
    }
    function aggiornaMappa() {
      radice.querySelectorAll('.st-tappa').forEach(function (b, i) {
        b.classList.toggle('fatta', !!stato.fatte[T[i].id]);
        if (i === corrente) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      disegnaMedaglie();
    }
    function vai(i, scorri) {
      S.zitto(); corrente = i; stato.vista = i; salva(); aggiornaMappa();
      palco.innerHTML = ''; FN[T[i].id](palco);
      var b = radice.querySelectorAll('.st-tappa')[i]; if (b && b.scrollIntoView) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      if (scorri) { palco.focus({ preventScroll: true }); radice.querySelector('.ap-medaglie').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
    function avanti(id, testo) {
      return '<div class="st-azioni"><button type="button" class="st-btn pieno" data-avanti="' + id + '">' + (testo || 'Prossima tappa →') + '</button></div>';
    }
    radice.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t || !radice.contains(t)) return;
      if (t.hasAttribute('data-leggi')) return S.leggi(t.getAttribute('data-leggi'), t);
      if (t.hasAttribute('data-tappa')) return vai(+t.getAttribute('data-tappa'), true);
      if (t.hasAttribute('data-avanti')) { if (t.getAttribute('data-avanti')) fatta(t.getAttribute('data-avanti')); return vai(Math.min(corrente + 1, T.length - 1), true); }
      if (t.hasAttribute('data-zitto')) return S.zitto();
      if (t.hasAttribute('data-z')) { zoom = Math.max(0.85, Math.min(1.6, zoom + 0.1 * t.getAttribute('data-z'))); radice.style.setProperty('--st-z', zoom); try { localStorage.setItem('studio-zoom', zoom); } catch (e2) {} return; }
      if (t.hasAttribute('data-largo')) { var on = radice.classList.toggle('st-largo'); t.setAttribute('aria-pressed', on); try { localStorage.setItem('studio-largo', on ? '1' : '0'); } catch (e3) {} }
    });
    /* un elenco di elementi da fare uno alla volta, con «x di n» */
    function contatore(i, n) { return '<p class="st-cont">' + (i + 1) + ' di ' + n + '</p>'; }

    var FN = {};

    /* ═══ 📖 IL DOSSIER: lo studio vero, una sezione alla volta ═══ */
    FN.dossier = function (el) {
      var D = A.dossier, i = -1;
      function intro() {
        el.innerHTML = '<p class="st-nota" style="margin:0 0 .6rem">⏱️ Tutta l\'Area: circa ' + TOT + ' minuti. Si può fare in più volte: il dispositivo ricorda dove sei arrivato.</p>' +
          '<h2>🚀 Benvenuto nell\'Area di approfondimento</h2><p class="st-sot">' + esc(A.sottotitolo || 'Qui si va più a fondo: si legge, si ragiona, si decide, si scrive.') + '</p>' +
          '<div class="st-card st-entra ap-obiettivi">' +
            (arr(A.obiettivi).length ? '<h3>🎯 Alla fine saprai</h3><ul>' + A.obiettivi.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' : '') +
            '<h3>🏅 Le tre medaglie</h3><ul class="ap-regole">' +
              '<li>🥉 <b>Bronzo</b>: leggi il dossier e smaschera le trappole.</li>' +
              '<li>🥈 <b>Argento</b>: risolvi il caso, giudica asserzioni e ragioni, trova gli errori.</li>' +
              '<li>🥇 <b>Oro</b>: scrivi da esperto e rispondi bene ad almeno il 70% delle domande nella sfida finale.</li></ul>' +
          '</div><div class="st-azioni"><button type="button" class="st-btn oro" id="ap-via">📖 Apri il dossier</button></div>';
        el.querySelector('#ap-via').onclick = function () { i = 0; sezione(); };
      }
      function sezione() {
        if (i >= D.length) return fine();
        var s = D[i], P = paragrafi(s.testo);
        el.innerHTML = '<h2>📖 Il dossier</h2>' + contatore(i, D.length) +
          '<article class="st-card st-entra ap-sezione">' + tastoVoce(s.titolo + '. ' + P.join(' ')) +
            '<h3><span aria-hidden="true">' + esc(s.emoji) + '</span> ' + esc(s.titolo) + '</h3>' +
            (s.domanda ? '<p class="ap-guida">🧭 <b>Mentre leggi, chiediti:</b> ' + esc(s.domanda) + '</p>' : '') +
            P.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
            (s.termini.length ? '<div class="ap-termini"><p class="st-cont">📚 Le parole dell\'esperto · tocca per la spiegazione</p>' + s.termini.map(function (t) {
              return '<details><summary>' + esc(t.termine) + '</summary><p>' + esc(t.spiegazione) + '</p></details>';
            }).join('') + '</div>' : '') +
          '</article>' +
          '<div class="st-puntini" aria-hidden="true">' + D.map(function (_, k) { return '<i' + (k === i ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' +
          '<div class="st-azioni" style="justify-content:space-between"><button type="button" class="st-btn" id="ap-ind">← Indietro</button>' +
          '<button type="button" class="st-btn pieno" id="ap-av">' + (i === D.length - 1 ? 'Ho finito di leggere →' : 'Sezione successiva →') + '</button></div>';
        el.querySelector('#ap-ind').onclick = function () { S.zitto(); i--; if (i < 0) intro(); else sezione(); };
        el.querySelector('#ap-av').onclick = function () { S.zitto(); if (!stato['letta' + i]) { stato['letta' + i] = 1; punti(2); } i++; sezione(); };
      }
      /* la verifica di sé: le domande-guida, senza guardare */
      function fine() {
        var Q = D.filter(function (s) { return s.domanda; });
        if (!Q.length) { el.innerHTML = '<div class="st-card st-entra"><h2>📖 Dossier letto!</h2><p class="st-sot">Ora mettiamo alla prova quello che hai capito.</p></div>' + avanti('dossier'); return; }
        el.innerHTML = '<h2>🧭 Senza guardare</h2><p class="st-sot">Rispondi a voce o nella testa. Se una risposta non ti viene, rileggi quella sezione: è lo studio che funziona di più.</p>' +
          '<div class="st-card st-entra"><ol class="ap-autocontrollo">' + Q.map(function (s) {
            var k = D.indexOf(s);
            return '<li><span>' + esc(s.domanda) + '</span><span class="ap-ac-b"><button type="button" class="st-btn" data-so="' + k + '">✓ So rispondere</button><button type="button" class="st-btn" data-rileggi="' + k + '">↺ Rileggo</button></span></li>';
          }).join('') + '</ol></div>' + avanti('dossier', 'Passo alle trappole →');
        el.querySelectorAll('[data-so]').forEach(function (b) { b.onclick = function () { b.parentNode.innerHTML = '<span class="ap-ok">✓ Bene</span>'; punti(1); }; });
        el.querySelectorAll('[data-rileggi]').forEach(function (b) { b.onclick = function () { i = +b.getAttribute('data-rileggi'); sezione(); }; });
      }
      if (stato.fatte.dossier) { i = D.length; fine(); } else intro();
    };

    /* ═══ ⚠️ LE TRAPPOLE: le idee sbagliate più diffuse ═══ */
    FN.trappole = function (el) {
      var TR = arr(A.trappole), i = 0, sapute = 0;
      function una() {
        if (i >= TR.length) {
          el.innerHTML = '<div class="st-card st-entra" style="text-align:center"><div style="font-size:2.6rem" aria-hidden="true">🕳️</div><h2>Trappole smascherate</h2>' +
            '<p class="st-sot">Ne conoscevi già ' + sapute + ' su ' + TR.length + '. Quelle in cui saresti cascato sono le più preziose: ora le riconosci.</p></div>' + avanti('trappole');
          return;
        }
        var t = TR[i];
        el.innerHTML = '<h2>⚠️ Le trappole</h2><p class="st-sot">Sono idee che sembrano giuste, e che tanti credono. Tu ci saresti cascato?</p>' + contatore(i, TR.length) +
          '<div class="st-card st-entra">' + tastoVoce('Molti pensano che ' + t.idea) +
            '<p class="st-cont">Molti pensano che…</p><p class="st-dom">«' + esc(t.idea) + '»</p>' +
            '<div class="st-vf" id="ap-tr"><button type="button" class="st-scelta" data-c="0">😬 Ci avrei creduto</button><button type="button" class="st-scelta" data-c="1">😎 Sapevo che è sbagliato</button></div>' +
            '<div id="ap-tr-r"></div></div>';
        el.querySelectorAll('#ap-tr [data-c]').forEach(function (b) {
          b.onclick = function () {
            var sapevo = b.getAttribute('data-c') === '1';
            el.querySelectorAll('#ap-tr button').forEach(function (x) { x.disabled = true; });
            b.classList.add(sapevo ? 'ok' : 'no');
            if (sapevo) { sapute++; punti(2); }
            el.querySelector('#ap-tr-r').innerHTML = '<div class="st-spiega ok st-entra">✅ <b>In realtà:</b> ' + esc(t.verita) + (t.perche ? '<br><b>Perché si sbaglia:</b> ' + esc(t.perche) : '') + '</div>' +
              '<div class="st-azioni"><button type="button" class="st-btn pieno" id="ap-tr-av">' + (i < TR.length - 1 ? 'Prossima trappola →' : 'Fatto →') + '</button></div>';
            el.querySelector('#ap-tr-av').onclick = function () { S.zitto(); i++; una(); };
          };
        });
      }
      una();
    };

    /* ═══ 🧭 IL CASO A BIVI: decisioni con conseguenze ═══ */
    FN.caso = function (el) {
      var CS = arr(A.casi), c = 0, p = 0, sbagli = 0;
      function scena() {
        if (c >= CS.length) {
          el.innerHTML = '<div class="st-card st-entra" style="text-align:center"><div style="font-size:2.6rem" aria-hidden="true">🧭</div><h2>Caso risolto!</h2>' +
            '<p class="st-sot">' + (sbagli ? 'Hai cambiato strada ' + sbagli + (sbagli === 1 ? ' volta' : ' volte') + ': anche gli esperti imparano dalle scelte sbagliate.' : 'Tutte le decisioni giuste al primo colpo: da professionista!') + '</p></div>' + avanti('caso');
          return;
        }
        var K = CS[c];
        el.innerHTML = '<h2>🧭 Il caso</h2>' + (CS.length > 1 ? contatore(c, CS.length) : '') +
          '<div class="st-card st-entra ap-scena">' + tastoVoce(K.titolo + '. ' + K.scena) + '<h3><span aria-hidden="true">' + esc(K.emoji) + '</span> ' + esc(K.titolo) + '</h3><p>' + esc(K.scena) + '</p></div>' +
          '<div class="st-azioni"><button type="button" class="st-btn oro" id="ap-cs-via">Tocca a te decidere →</button></div>';
        el.querySelector('#ap-cs-via').onclick = function () { S.zitto(); p = 0; passo(); };
      }
      function passo() {
        var K = CS[c];
        if (p >= K.passi.length) {
          el.innerHTML = '<h2>🧭 ' + esc(K.titolo) + '</h2><div class="st-card st-entra ap-esperto"><p class="st-cont">👩‍🍳 Come avrebbe fatto un esperto</p><p>' + esc(K.esperto || 'Hai seguito la strada giusta passo dopo passo.') + '</p></div>' +
            '<div class="st-azioni"><button type="button" class="st-btn pieno" id="ap-cs-av">' + (c < CS.length - 1 ? 'Prossimo caso →' : 'Avanti →') + '</button></div>';
          el.querySelector('#ap-cs-av').onclick = function () { c++; scena(); };
          return;
        }
        var Q = K.passi[p], ord = mescola(Q.scelte), primo = true;
        el.innerHTML = '<h2>🧭 ' + esc(K.titolo) + '</h2><p class="st-cont">Decisione ' + (p + 1) + ' di ' + K.passi.length + '</p>' +
          '<details class="ap-rivedi"><summary>Rileggi la situazione</summary><p>' + esc(K.scena) + '</p></details>' +
          '<div class="st-card st-entra">' + tastoVoce(Q.domanda) + '<p class="st-dom">' + esc(Q.domanda) + '</p><div class="st-scelte" id="ap-cs">' +
          ord.map(function (x, k) { return '<button type="button" class="st-scelta" data-k="' + k + '">' + esc(x.testo) + '</button>'; }).join('') + '</div><div id="ap-cs-r" aria-live="polite"></div></div>';
        el.querySelectorAll('#ap-cs [data-k]').forEach(function (b) {
          b.onclick = function () {
            var x = ord[+b.getAttribute('data-k')], r = el.querySelector('#ap-cs-r');
            if (x.giusta) {
              el.querySelectorAll('#ap-cs button').forEach(function (y) { y.disabled = true; });
              b.classList.add('ok'); punti(primo ? 3 : 1);
              r.innerHTML = '<div class="st-spiega ok st-entra">✅ ' + esc(x.conseguenza || 'Scelta giusta.') + '</div><div class="st-azioni"><button type="button" class="st-btn pieno" id="ap-cs-n">' + (p < K.passi.length - 1 ? 'Decisione successiva →' : 'Com\'è andata →') + '</button></div>';
              el.querySelector('#ap-cs-n').onclick = function () { S.zitto(); p++; passo(); };
            } else {
              b.classList.add('no'); b.disabled = true; primo = false; sbagli++;
              r.innerHTML = '<div class="st-spiega no st-entra">↩️ ' + esc(x.conseguenza || 'Questa scelta non va.') + ' <b>Torna indietro e scegli un\'altra strada.</b></div>';
            }
          };
        });
      }
      scena();
    };

    /* ═══ ⚖️ ASSERZIONE E RAGIONE ═══ */
    FN.asserzioni = function (el) {
      var AR = arr(A.asserzioni), i = 0, giuste = 0;
      function una() {
        if (i >= AR.length) {
          el.innerHTML = '<div class="st-card st-entra" style="text-align:center"><div style="font-size:2.6rem" aria-hidden="true">⚖️</div><h2>' + giuste + ' su ' + AR.length + '</h2>' +
            '<p class="st-sot">' + (giuste === AR.length ? 'Perfetto: distingui un fatto vero da una spiegazione vera.' : 'Il punto difficile è il terzo: due frasi vere non sono per forza causa ed effetto.') + '</p></div>' + avanti('asserzioni');
          return;
        }
        var x = AR[i], g = giustaAR(x);
        el.innerHTML = '<h2>⚖️ Asserzione e ragione</h2>' +
          (i === 0 ? '<details class="ap-rivedi" open><summary>Come si risponde</summary><p>Leggi le due frasi. Chiediti: <b>A</b> è vera? <b>R</b> è vera? E se sono vere tutte e due: R è proprio il <b>motivo</b> per cui A è vera?</p></details>' : '') +
          contatore(i, AR.length) +
          '<div class="st-card st-entra">' + tastoVoce('Asserzione: ' + x.asserzione + '. Ragione: ' + x.ragione) +
            '<div class="ap-ar"><p><b class="ap-ar-l">A</b> ' + esc(x.asserzione) + '</p><p class="ap-ar-perche">perché</p><p><b class="ap-ar-l">R</b> ' + esc(x.ragione) + '</p></div>' +
            '<div class="st-scelte" id="ap-ar">' + RISPOSTE_AR.map(function (t, k) { return '<button type="button" class="st-scelta" data-k="' + k + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
            '<div id="ap-ar-r" aria-live="polite"></div></div>';
        el.querySelectorAll('#ap-ar [data-k]').forEach(function (b) {
          b.onclick = function () {
            var k = +b.getAttribute('data-k'), ok = k === g;
            el.querySelectorAll('#ap-ar button').forEach(function (y, n) { y.disabled = true; if (n === g) y.classList.add('ok'); });
            if (!ok) b.classList.add('no'); else { giuste++; punti(3); }
            el.querySelector('#ap-ar-r').innerHTML = '<div class="st-spiega ' + (ok ? 'ok' : 'no') + ' st-entra">' + (ok ? S.pesca(S.BRAVO) : '💡 La risposta giusta è evidenziata.') +
              '<br>A è <b>' + (x.a ? 'vera' : 'falsa') + '</b> · R è <b>' + (x.r ? 'vera' : 'falsa') + '</b>' + (x.a && x.r ? ' · R <b>' + (x.nesso ? 'spiega' : 'non spiega') + '</b> A' : '') +
              (x.spiegazione ? '<br>' + esc(x.spiegazione) : '') + '</div>' +
              '<div class="st-azioni"><button type="button" class="st-btn pieno" id="ap-ar-av">' + (i < AR.length - 1 ? 'Prossima →' : 'Fatto →') + '</button></div>';
            el.querySelector('#ap-ar-av').onclick = function () { S.zitto(); i++; una(); };
          };
        });
      }
      una();
    };

    /* ═══ 🔎 TROVA L'ERRORE: un ragionamento con un passaggio sbagliato ═══ */
    FN.errori = function (el) {
      var ER = arr(A.errori), i = 0, alPrimo = 0;
      function uno() {
        if (i >= ER.length) {
          el.innerHTML = '<div class="st-card st-entra" style="text-align:center"><div style="font-size:2.6rem" aria-hidden="true">🔎</div><h2>Occhio da revisore</h2>' +
            '<p class="st-sot">Hai trovato al primo colpo ' + alPrimo + ' errori su ' + ER.length + '. Saper vedere gli errori degli altri aiuta a non farli.</p></div>' + avanti('errori');
          return;
        }
        var x = ER[i], primo = true;
        el.innerHTML = '<h2>🔎 Trova l\'errore</h2><p class="st-sot">Uno di questi passaggi è sbagliato. Toccalo, poi scegli come correggerlo.</p>' + contatore(i, ER.length) +
          '<div class="st-card st-entra">' + tastoVoce(x.titolo + '. ' + x.frasi.join(' ')) + '<p class="st-dom">' + esc(x.titolo) + '</p>' +
          '<ol class="ap-frasi" id="ap-er">' + x.frasi.map(function (f, k) { return '<li><button type="button" class="st-scelta" data-k="' + k + '">' + esc(f) + '</button></li>'; }).join('') + '</ol>' +
          '<div id="ap-er-r" aria-live="polite"></div></div>';
        el.querySelectorAll('#ap-er [data-k]').forEach(function (b) {
          b.onclick = function () {
            var k = +b.getAttribute('data-k'), r = el.querySelector('#ap-er-r');
            if (k !== x.sbagliata) { b.classList.add('ap-giusta'); b.disabled = true; primo = false; S.toast('Questo passaggio è corretto: cerca ancora 🔎'); return; }
            el.querySelectorAll('#ap-er button').forEach(function (y) { y.disabled = true; });
            b.classList.add('no');
            if (primo) alPrimo++;
            var opz = mescola([x.correzione].concat(mescola(x.alternative).slice(0, 3)));
            if (opz.length < 2) return correggi(r, true, primo);
            r.innerHTML = '<div class="st-entra"><p class="st-dom" style="margin-top:1rem">✏️ Trovato! Come si corregge?</p><div class="st-scelte" id="ap-er-c">' +
              opz.map(function (o, n) { return '<button type="button" class="st-scelta" data-n="' + n + '">' + esc(o) + '</button>'; }).join('') + '</div><div id="ap-er-s"></div></div>';
            r.querySelectorAll('#ap-er-c [data-n]').forEach(function (c2) {
              c2.onclick = function () {
                var ok = opz[+c2.getAttribute('data-n')] === x.correzione;
                r.querySelectorAll('#ap-er-c button').forEach(function (y) { y.disabled = true; if (opz[+y.getAttribute('data-n')] === x.correzione) y.classList.add('ok'); });
                if (!ok) c2.classList.add('no');
                correggi(r.querySelector('#ap-er-s'), ok, primo);
              };
            });
          };
        });
        function correggi(box, ok, primo2) {
          punti((primo2 ? 2 : 0) + (ok ? 2 : 0));
          box.innerHTML = '<div class="st-spiega ' + (ok ? 'ok' : 'no') + ' st-entra">' + (ok ? '✅ ' : '💡 ') + '<b>Correzione:</b> ' + esc(x.correzione) + (x.spiegazione ? '<br>' + esc(x.spiegazione) : '') + '</div>' +
            '<div class="st-azioni"><button type="button" class="st-btn pieno" id="ap-er-av">' + (i < ER.length - 1 ? 'Prossimo →' : 'Fatto →') + '</button></div>';
          box.querySelector('#ap-er-av').onclick = function () { S.zitto(); i++; uno(); };
        }
      }
      uno();
    };

    /* ═══ ✍️ SCRIVI DA ESPERTO: risposta aperta, poi confronto con i criteri e autovalutazione ═══ */
    FN.scrivi = function (el) {
      var AP = arr(A.aperte), i = 0;
      function una() {
        if (i >= AP.length) {
          el.innerHTML = '<div class="st-card st-entra" style="text-align:center"><div style="font-size:2.6rem" aria-hidden="true">✍️</div><h2>Hai scritto da esperto</h2>' +
            '<p class="st-sot">Spiegare per iscritto è la prova più difficile, ed è quella che fa ricordare di più.</p></div>' + avanti('scrivi');
          return;
        }
        var x = AP[i];
        el.innerHTML = '<h2>✍️ Scrivi da esperto</h2><p class="st-sot">Rispondi con parole tue, in 4-6 righe. Poi confronta la tua risposta con quella dell\'esperto.</p>' + contatore(i, AP.length) +
          '<div class="st-card st-entra">' + tastoVoce(x.domanda) + '<p class="st-dom">' + esc(x.domanda) + '</p>' +
            '<details class="ap-rivedi"><summary>💡 Che cosa deve esserci in una buona risposta?</summary><ul>' + x.criteri.map(function (c) { return '<li>' + esc(c.criterio) + '</li>'; }).join('') + '</ul></details>' +
            '<label class="st-cont" for="ap-sc">La tua risposta</label><textarea class="st-scrivi" id="ap-sc" rows="6"></textarea>' +
            '<p class="st-nota">🔒 Quello che scrivi resta su questa pagina: non si salva e non si invia a nessuno.</p>' +
            '<div class="st-azioni"><button type="button" class="st-btn oro" id="ap-sc-ok">✅ Ho finito: confronta</button></div><div id="ap-sc-r"></div></div>';
        var ta = el.querySelector('#ap-sc');
        el.querySelector('#ap-sc-ok').onclick = function () {
          var t = ta.value.trim();
          if (t.split(/\s+/).filter(Boolean).length < 8) { S.toast('Scrivi almeno un paio di frasi ✍️'); ta.focus(); return; }
          this.disabled = true; ta.readOnly = true;
          var r = el.querySelector('#ap-sc-r');
          r.innerHTML = '<div class="st-entra"><div class="ap-modello"><p class="st-cont">👩‍🏫 La risposta dell\'esperto</p>' + paragrafi(x.modello).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
            '<p class="st-dom" style="margin-top:1rem">Ora valuta la tua risposta: spunta solo quello che hai fatto davvero.</p>' +
            '<ul class="ap-criteri">' + x.criteri.map(function (c, k) {
              var tr = c.parole.map(function (p) { return trovata(t, p); }).filter(Boolean);
              return '<li><label><input type="checkbox" data-k="' + k + '"' + (tr.length ? ' checked' : '') + '/> <span>' + esc(c.criterio) +
                (tr.length ? '<small>🔎 Nella tua risposta ho trovato: ' + tr.map(function (p) { return '«' + esc(p) + '»'; }).join(', ') + '</small>' : c.parole.length ? '<small>Parole che ci si aspetta: ' + c.parole.map(function (p) { return '«' + esc(p) + '»'; }).join(', ') + '</small>' : '') +
                '</span></label></li>';
            }).join('') + '</ul>' +
            '<div class="st-azioni"><button type="button" class="st-btn pieno" id="ap-sc-voto">Conta i punti</button><button type="button" class="st-btn" id="ap-sc-copia">📋 Copia la mia risposta</button></div><div id="ap-sc-v" aria-live="polite"></div></div>';
          r.querySelector('#ap-sc-copia').onclick = function () {
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(x.domanda + '\n\n' + t).then(function () { S.toast('Risposta copiata: puoi incollarla dove ti chiede il docente/educatore 📋'); });
          };
          r.querySelector('#ap-sc-voto').onclick = function () {
            var n = r.querySelectorAll('.ap-criteri input:checked').length, tot = x.criteri.length;
            r.querySelectorAll('.ap-criteri input').forEach(function (c) { c.disabled = true; }); this.disabled = true;
            punti(n * 2);
            r.querySelector('#ap-sc-v').innerHTML = '<div class="st-spiega ' + (n >= tot - 1 ? 'ok' : 'no') + ' st-entra"><b>' + n + ' criteri su ' + tot + '.</b> ' +
              (n === tot ? 'Risposta completa: da esperto! 🥇' : n >= tot - 1 ? 'Quasi completa: rileggi il criterio che manca nella risposta dell\'esperto.' : 'Confronta con calma la risposta dell\'esperto: le parti che mancano sono quelle da ripassare.') + '</div>' +
              '<div class="st-azioni"><button type="button" class="st-btn pieno" id="ap-sc-av">' + (i < AP.length - 1 ? 'Prossima domanda →' : 'Fatto →') + '</button></div>';
            r.querySelector('#ap-sc-av').onclick = function () { S.zitto(); i++; una(); };
          };
        };
      }
      una();
    };

    /* ═══ 🏅 SFIDA DELL'ESPERTO: rispondi e scommetti sulla tua sicurezza ═══ */
    var PUNTATE = [[1, '🤔', 'Ho un\'idea'], [2, '🙂', 'Abbastanza sicuro'], [3, '😎', 'Sicurissimo']];
    FN.sfida = function (el) {
      var SF = arr(A.sfida), soglia = Math.ceil(SF.length * ORO - 1e-9), aTempo = false, i, tot, giuste, sicuri, sicuriOk, iv;
      function regole() {
        el.innerHTML = '<h2>🏅 La sfida dell\'esperto</h2>' +
          '<div class="st-card st-entra"><p>' + SF.length + ' domande difficili. Per ognuna scegli la risposta e poi <b>scommetti</b> su quanto sei sicuro:</p>' +
            '<ul class="ap-regole"><li>🤔 <b>1 punto</b>: se sbagli ne perdi 1</li><li>🙂 <b>2 punti</b>: se sbagli ne perdi 2</li><li>😎 <b>3 punti</b>: se sbagli ne perdi 3</li></ul>' +
            '<p class="st-nota">Vince chi sa quello che sa: scommettere tanto quando si è sicuri, poco quando si hanno dubbi.</p>' +
            '<p class="st-nota">🥇 Per superarla servono almeno <b>' + soglia + ' risposte giuste su ' + SF.length + '</b>, qualunque sia la scommessa. Puoi rifarla quando vuoi.</p>' +
            '<label class="ap-tempo"><input type="checkbox" id="ap-sf-t"/> ⏱️ A tempo: 40 secondi per domanda (facoltativo)</label>' +
          '</div><div class="st-azioni"><button type="button" class="st-btn oro" id="ap-sf-via">🏅 Inizia la sfida</button></div>';
        el.querySelector('#ap-sf-via').onclick = function () { aTempo = el.querySelector('#ap-sf-t').checked; i = 0; tot = 0; giuste = 0; sicuri = 0; sicuriOk = 0; una(); };
      }
      function una() {
        clearInterval(iv);
        if (i >= SF.length) return fine();
        var q = SF[i], ord = mescola(q.opzioni.map(function (_, k) { return k; })), scelta = -1, chiusa = false;
        el.innerHTML = '<h2>🏅 La sfida dell\'esperto</h2><div class="ap-sf-testa"><span class="st-cont">Domanda ' + (i + 1) + ' di ' + SF.length + '</span><span class="ap-sf-punti">Punti: <b>' + tot + '</b></span>' + (aTempo ? '<span class="ap-sf-t" id="ap-sf-c">⏱️ 40</span>' : '') + '</div>' +
          '<div class="st-card st-entra">' + tastoVoce(q.domanda) + '<p class="st-dom">' + esc(q.domanda) + '</p><div class="st-scelte" id="ap-sf">' +
          ord.map(function (k, n) { return '<button type="button" class="st-scelta" data-n="' + n + '" aria-pressed="false">' + esc(q.opzioni[k]) + '</button>'; }).join('') + '</div>' +
          '<div id="ap-sf-p" hidden><p class="st-dom" style="margin-top:1rem">Quanto sei sicuro?</p><div class="ap-puntate">' +
            PUNTATE.map(function (p) { return '<button type="button" class="st-btn" data-p="' + p[0] + '"><span aria-hidden="true">' + p[1] + '</span> ' + p[2] + ' <b>(' + p[0] + ')</b></button>'; }).join('') +
          '</div></div><div id="ap-sf-r" aria-live="polite"></div></div>';
        el.querySelectorAll('#ap-sf [data-n]').forEach(function (b) {
          b.onclick = function () {
            if (chiusa) return;
            scelta = +b.getAttribute('data-n');
            el.querySelectorAll('#ap-sf button').forEach(function (y) { y.classList.toggle('ap-sel', y === b); y.setAttribute('aria-pressed', y === b); });
            var pp = el.querySelector('#ap-sf-p'); if (pp.hidden) { pp.hidden = false; pp.querySelector('button').focus({ preventScroll: true }); }
          };
        });
        el.querySelectorAll('#ap-sf-p [data-p]').forEach(function (b) { b.onclick = function () { if (scelta >= 0) chiudi(+b.getAttribute('data-p')); }; });
        if (aTempo) {
          var n = 40;
          iv = setInterval(function () {
            n--; var c = el.querySelector('#ap-sf-c'); if (!c) return clearInterval(iv);
            c.textContent = '⏱️ ' + n; if (n <= 10) c.classList.add('poco');
            if (n <= 0) chiudi(0);
          }, 1000);
        }
        function chiudi(puntata) {
          if (chiusa) return; chiusa = true; clearInterval(iv);
          var ok = scelta >= 0 && ord[scelta] === q.corretta, d = puntata ? (ok ? puntata : -puntata) : 0;
          S.esito(q.domanda, ok); tot += d; if (ok && puntata) giuste++; if (puntata === 3) { sicuri++; if (ok) sicuriOk++; }
          el.querySelectorAll('#ap-sf button, #ap-sf-p button').forEach(function (y) { y.disabled = true; });
          el.querySelectorAll('#ap-sf button').forEach(function (y) { if (ord[+y.getAttribute('data-n')] === q.corretta) y.classList.add('ok'); });
          if (scelta >= 0 && !ok) el.querySelector('#ap-sf [data-n="' + scelta + '"]').classList.add('no');
          el.querySelector('#ap-sf-r').innerHTML = '<div class="st-spiega ' + (ok ? 'ok' : 'no') + ' st-entra">' +
            (!puntata ? '⏱️ Tempo scaduto: nessun punto. ' : ok ? '✅ +' + puntata + ' · ' : '❌ −' + puntata + ' · ') + esc(q.spiegazione || '') + '</div>' +
            '<div class="st-azioni"><button type="button" class="st-btn pieno" id="ap-sf-av">' + (i < SF.length - 1 ? 'Prossima →' : 'Risultato →') + '</button></div>';
          el.querySelector('#ap-sf-av').onclick = function () { S.zitto(); i++; una(); };
        }
      }
      function fine() {
        var max = SF.length * 3, quota = tot / max, superata = giuste >= soglia, gia = !!stato.fatte.sfida;
        stato.provata = true; salva();
        punti(Math.max(0, tot));
        el.innerHTML = '<div class="st-card st-finale st-entra"><div class="st-medaglia" aria-hidden="true">' + (superata ? '🏆' : quota >= 0.4 ? '👍' : '💪') + '</div>' +
          '<h2>' + (giuste === 1 ? '1 risposta giusta' : giuste + ' risposte giuste') + ' su ' + SF.length + '</h2><p class="st-cont">' + tot + ' punti su ' + max + '</p>' +
          '<p class="st-sot">' + (superata ? 'Prestazione da esperto: sfida superata.' : quota >= 0.4 ? 'Buona sfida: con un ripasso del dossier arrivi in cima.' : 'Rileggi il dossier e riprova: la seconda volta va molto meglio.') + '</p>' +
          (superata ? '' : '<p class="st-nota">🥇 ' + (gia ? 'L\'avevi già superata: resta valida.' : 'Per superarla servono almeno ' + soglia + ' risposte giuste: ' + (soglia - giuste === 1 ? 'te ne manca 1.' : 'te ne mancano ' + (soglia - giuste) + '.')) + '</p>') +
          (sicuri ? '<p class="ap-calibra">😎 Quando eri <b>sicurissimo</b> hai indovinato <b>' + sicuriOk + ' volte su ' + sicuri + '</b>. ' + (sicuriOk === sicuri ? 'Sai bene quello che sai!' : 'Attenzione alle certezze: alcune erano trappole.') + '</p>' : '<p class="ap-calibra">Non hai mai scommesso 3 punti: la prossima volta fidati di più di quello che sai!</p>') +
          '</div><div class="st-azioni" style="justify-content:center"><button type="button" class="st-btn" id="ap-sf-ri">↺ Rifai la sfida</button><button type="button" class="st-btn pieno" data-avanti="' + (superata ? 'sfida' : '') + '">Avanti →</button></div>';
        el.querySelector('#ap-sf-ri').onclick = regole;
      }
      regole();
    };

    /* ═══ 📌 DA RICORDARE e le medaglie ═══ */
    FN.ricorda = function (el) {
      /* studiata = il dossier letto e almeno un'altra tappa (se no, niente «fatta» e niente ripasso) */
      var prima = !stato.fatte.ricorda, studiata = !!stato.fatte.dossier && Object.keys(stato.fatte).some(function (k) { return k !== 'dossier' && k !== 'ricorda' && stato.fatte[k]; });
      if (stato.fatte.dossier && stato.provata) studiata = true; /* la sfida provata vale come studio, anche se non superata */
      if (studiata) fatta('ricorda');
      var v = vinte(), R = arr(A.da_ricordare).length ? A.da_ricordare : arr(L.da_ricordare);
      el.innerHTML = '<h2>📌 Da ricordare</h2><p class="st-sot">Le frasi dell\'esperto da sapere bene.</p>' +
        (R.length ? '<div class="st-card st-entra">' + tastoVoce(R.join('. ')) + '<ol class="st-ricorda">' + R.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol></div>' : '') +
        '<div class="st-card st-finale st-entra"><div class="st-stelle" aria-hidden="true">' + MEDAGLIE.map(function (m) { return v.indexOf(m.id) >= 0 ? m.ic : '▫️'; }).join(' ') + '</div>' +
        '<h2>' + (v.length === 3 ? 'Tutte e tre le medaglie!' : v.length ? 'Medaglie: ' + v.length + ' su 3' : 'Le medaglie ti aspettano') + '</h2>' +
        '<p class="st-sot">' + (v.length === 3 ? 'Hai fatto tutta l\'Area di approfondimento: ora sai questo argomento come un professionista.' : 'Per ogni medaglia completa le tappe del suo livello; per l\'oro serve anche almeno il 70% di risposte giuste nella sfida finale. Puoi tornarci quando vuoi.') + '</p>' +
        '<p class="st-nota">⭐ Punti in tutto: ' + stato.punti + ' · ' + (studiata ? 'Fra 1, 3 e 7 giorni la Sala studio ti proporrà un ripasso.' : 'Per entrare nel ripasso leggi il dossier e fai almeno un\'altra tappa.') + '</p></div><div id="ap-errori"></div>';
      if (window.MEMORIA) MEMORIA.errori(el.querySelector('#ap-errori'), opz.id);
      if (v.length === 3 && prima) S.coriandoli();
      if (window.RIPASSO && studiata) {
        var dom = arr(A.sfida).map(function (q) { return { d: q.domanda, o: q.opzioni.slice(0, 4), g: Math.min(q.corretta, 3), s: q.spiegazione || '' }; }).filter(function (q) { return q.g < q.o.length; });
        try { RIPASSO.registra(S.livello(L, 'approfondita'), (opz.id || 'lezione') + '-app', location.href, dom); } catch (e) {}
      }
    };

    vai(corrente, false);
  }

  return { avvia: avvia, minuti: minuti };
})();
