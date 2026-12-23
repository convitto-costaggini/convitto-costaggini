/* ════════════════════════════════════════════════════════
   SALA STUDIO — la memoria del dispositivo: «I miei errori» e «Riprendi da dove eri»
   Tutto resta nel browser di chi studia: nessun nome, nessun invio, nessun server.
   MEMORIA.lezione({id, titolo, icona, materia}, L)   la lezione aperta: da qui in poi gli errori sono i suoi
   MEMORIA.esito(testo, giusta)     com'è andata, al primo tentativo, una domanda della lezione aperta
                                    (quelle che non sono scritte nella lezione si ignorano)
   MEMORIA.esitoRipasso(v, q, giusta)   lo stesso, per una domanda del ripasso (v = la voce di RIPASSO)
   MEMORIA.errori(el[, id])         il riquadro «I miei errori» (con id, solo quelli di una lezione)
   MEMORIA.recente({...}) / .riprendi(el)   le ultime lezioni cominciate e il riquadro per riprenderle
   MEMORIA.pulizia(el)              «Computer condiviso?»: cancella tutto dal dispositivo
   Una domanda sbagliata esce dall'elenco quando si risponde giusto in due giorni diversi.
   ════════════════════════════════════════════════════════ */
window.MEMORIA = (function () {
  'use strict';
  var CH_E = 'studio-errori', CH_R = 'studio-recenti', MAX_E = 60, MAX_R = 5, GIRO = 7;
  var TAPPE = ['Il gancio', 'Le idee', 'Memorizza', 'Allenati', 'Flashcard', 'Sfida finale', 'Da ricordare'];
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function arr(x) { return Array.isArray(x) ? x : []; }
  function leggi(ch) { try { return arr(JSON.parse(localStorage.getItem(ch) || '[]')); } catch (e) { return []; } }
  function scrivi(ch, a, max) { try { localStorage.setItem(ch, JSON.stringify(a.slice(0, max))); } catch (e) {} }
  function giorno(piu) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + (piu || 0)); return d.getTime(); }
  function chiave(t) { return String(t || '').replace(/_{2,}/g, ' … ').replace(/\s+/g, ' ').trim(); }

  /* ───── la lezione aperta: le sue domande, com'è scritta oggi ───── */
  var qui = null, domande = {};
  function raccogli(L) {
    arr(L.quiz).forEach(function (q) { if (q && q.domanda && arr(q.opzioni)[q.corretta] != null) domande[chiave(q.domanda)] = { d: q.domanda, o: q.opzioni, g: q.corretta, s: q.spiegazione || '' }; });
    arr(L.vero_falso).forEach(function (q) { if (q && q.affermazione) domande[chiave(q.affermazione)] = { d: q.affermazione, o: ['Vero', 'Falso'], g: q.vero ? 0 : 1, s: q.spiegazione || '', vf: 1 }; });
    arr(L.completa).forEach(function (q) { if (q && q.frase && q.risposta && arr(q.distrattori).length) domande[chiave(q.frase)] = { d: chiave(q.frase), o: [q.risposta].concat(q.distrattori.slice(0, 3)), g: 0, s: '' }; });
  }
  function lezione(ctx, L) {
    qui = ctx; domande = {}; raccogli(L);
    if (window.STUDIO && STUDIO.haApprofondita(L)) raccogli(STUDIO.livello(L, 'approfondita'));
    /* il docente ha corretto o tolto una domanda: l'errore annotato si aggiorna, o sparisce */
    var a = leggi(CH_E), b = a.filter(function (x) { return x.id !== ctx.id || domande[x.k]; }).map(function (x) {
      if (x.id !== ctx.id) return x;
      var q = domande[x.k]; x.d = q.d; x.o = q.o; x.g = q.g; x.s = q.s; x.titolo = ctx.titolo; return x;
    });
    if (a.length) scrivi(CH_E, b, MAX_E);
  }

  /* ───── I miei errori ───── */
  function segna(ctx, k, q, giusta) {
    var a = leggi(CH_E), i = -1;
    a.forEach(function (x, n) { if (x.id === ctx.id && x.k === k) i = n; });
    if (!giusta) {
      if (i >= 0) a.splice(i, 1);
      a.unshift({ id: ctx.id, k: k, titolo: ctx.titolo, icona: ctx.icona || '📚', d: q.d, o: q.o, g: q.g, s: q.s || '', vf: q.vf, r: 0, poi: giorno() });
    } else if (i >= 0 && a[i].poi <= giorno()) {
      if (++a[i].r >= 2) a.splice(i, 1); else a[i].poi = giorno(1);
    } else return;
    scrivi(CH_E, a, MAX_E);
  }
  function esito(testo, giusta) { var k = chiave(testo); if (qui && domande[k]) segna(qui, k, domande[k], giusta); }
  function esitoRipasso(v, q, giusta) { segna({ id: String(v.id).replace(/-app$/, ''), titolo: v.titolo, icona: v.icona }, chiave(q.d), q, giusta); }
  function errori(el, id) {
    if (!el) return;
    var T = leggi(CH_E).filter(function (x) { return !id || x.id === id; }), ora = T.filter(function (x) { return x.poi <= giorno(); }), dopo = T.length - ora.length;
    if (!T.length || !window.RIPASSO) { el.innerHTML = ''; return; }
    RIPASSO.stile();
    var attesa = dopo ? (dopo === 1 ? '1 domanda torna nei prossimi giorni, per vedere se la ricordi ancora.' : dopo + ' domande tornano nei prossimi giorni, per vedere se le ricordi ancora.') : '';
    el.innerHTML = '<div class="rp-card rp-invito rp-entra"><span class="e" aria-hidden="true">🎯</span><div style="flex:1;min-width:180px"><b>I miei errori' + (id ? ' in questa lezione' : '') + '</b><span class="rp-nota">' +
      (ora.length ? (ora.length === 1 ? '1 domanda da riprendere' : ora.length + ' domande da riprendere') + '. Una domanda esce dall\'elenco quando la sai in due giorni diversi.' + (attesa ? ' ' + attesa : '') : 'Per oggi hai finito. ' + attesa) + '</span></div>' +
      (ora.length ? '<div class="rp-azioni" style="margin:0"><button type="button" class="rp-btn pieno" data-err>Riprendi gli errori</button></div>' : '') + '</div>';
    var b = el.querySelector('[data-err]');
    if (b) b.onclick = function () {
      RIPASSO.gioca({ id: '', domande: ora.slice(0, GIRO) }, el, {
        n: GIRO, titolo: 'I miei errori', chiudi: 'Fatto',
        nota: function (q) { return id ? '' : q.icona + ' ' + q.titolo; },
        esito: function (q, ok) { segna(q, q.k, q, ok); },
        fine: function () { errori(el, id); }
      });
    };
  }

  /* ───── Riprendi da dove eri ───── */
  function recente(o) {
    var a = leggi(CH_R).filter(function (x) { return x.p !== o.p; });
    a.unshift(o); scrivi(CH_R, a, MAX_R);
  }
  function punto(x) {
    var s = null; try { s = JSON.parse(localStorage.getItem(x.p) || 'null'); } catch (e) {}
    var fatte = s && s.fatte || {};
    if (fatte.ricorda && (x.area || fatte.sfida)) return { finita: true, testo: 'Finita' };
    if (x.area) { var n = Object.keys(fatte).length; return { testo: 'Area di approfondimento' + (n ? ' · tappe fatte: ' + n : '') }; }
    var v = Math.min(s && s.vista || 0, TAPPE.length - 1);
    return { testo: 'Tappa ' + (v + 1) + ' di ' + TAPPE.length + ' · ' + TAPPE[v] };
  }
  function riprendi(el) {
    if (!el) return;
    var a = leggi(CH_R).map(function (x) { return { x: x, p: punto(x) }; });
    if (!a.length || !window.RIPASSO) { el.innerHTML = ''; return; }
    RIPASSO.stile();
    function riga(y, pieno) {
      return '<div class="rp-riga"><span class="e" aria-hidden="true">' + esc(y.x.icona) + '</span><span style="flex:1"><b>' + esc(y.x.titolo) + '</b><small>' + esc(y.p.testo) + '</small></span><a class="rp-btn' + (pieno ? ' pieno' : '') + '" href="' + esc(y.x.url) + '" aria-label="' + (y.p.finita ? 'Riapri' : 'Riprendi') + ': ' + esc(y.x.titolo) + '">' + (y.p.finita ? 'Riapri' : 'Riprendi') + '</a></div>';
    }
    var prima = a.filter(function (y) { return !y.p.finita; })[0], altre = a.filter(function (y) { return y !== prima; });
    el.innerHTML = '<div class="rp-card rp-oggi rp-entra">' + (prima ? '<div class="rp-cont">▶ Riprendi da dove eri</div>' + riga(prima, true) : '') +
      (altre.length ? '<details class="rp-altre"' + (prima ? '' : ' open') + '><summary>' + (prima ? 'Altre lezioni aperte da qui' : 'Le ultime lezioni aperte da qui') + ' (' + altre.length + ')</summary>' + altre.map(function (y) { return riga(y); }).join('') + '</details>' : '') + '</div>';
  }

  /* ───── computer condiviso ───── */
  /* restano le preferenze di lettura e ciò che serve ai docenti (accesso, autore, bozza) */
  function mie() {
    var k = []; try { for (var i = 0; i < localStorage.length; i++) k.push(localStorage.key(i)); } catch (e) {}
    return k.filter(function (x) { return /^studio-/.test(x) && !/^studio-(sessione|scorta|codice|autore|bozza|zoom|largo)$/.test(x); });
  }
  function pulizia(el, fatto) {
    if (!el) return;
    if (!mie().length) { el.innerHTML = ''; return; }
    el.innerHTML = '<p class="st-nota"><b>Computer condiviso?</b> Quando hai finito, cancella da qui le lezioni aperte, i punti, gli errori e i ripassi.</p><button type="button" class="st-btn">🧹 Cancella tutto da questo dispositivo</button>';
    el.querySelector('button').onclick = function () {
      FINESTRA.chiedi({ titolo: 'Cancellare tutto da questo dispositivo?', testo: 'Spariscono lezioni aperte, punti, errori e ripassi, anche quelli di Lingue e Matematica. Non si può annullare.', si: 'Cancella', pericolo: true }).then(function (ok) {
        if (!ok) return;
        mie().forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
        pulizia(el); if (fatto) fatto();
      });
    };
  }

  return { lezione: lezione, esito: esito, esitoRipasso: esitoRipasso, errori: errori, recente: recente, punto: punto, riprendi: riprendi, pulizia: pulizia };
})();
