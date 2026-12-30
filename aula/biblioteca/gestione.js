/* Biblioteca del Convitto: gestione riservata al personale.
   Accesso: la sessione dell'Aula (localStorage "studio-sessione"), rilasciata da aula-accesso con un codice per e-mail.
   Tutte le letture e scritture passano dalla funzione "biblioteca", che accetta solo chi è in biblioteca_gestori.
   Dati dei libri da ISBN: li cerca la funzione "biblioteca" (catalogo SBN, Open Library, Google Libri). */
(function () {
  'use strict';
  var esc = BIBLIO.esc, norm = BIBLIO.norm;
  var API = SUPABASE_URL + '/functions/v1/biblioteca';
  var ACCESSO = SUPABASE_URL + '/functions/v1/aula-accesso';
  var K_SES = 'studio-sessione';
  var PUO_CAM = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.isSecureContext !== false);
  var app = document.getElementById('bg-app'), dlg = document.getElementById('bg-dlg'), dlgC = document.getElementById('bg-dlg-c');
  var S = { tab: 'banco' };

  /* ───── comunicazione ───── */
  function sessione() { try { var o = JSON.parse(localStorage.getItem(K_SES) || 'null'); return o && o.t && o.scade > Date.now() ? o : null; } catch (e) { return null; } }
  function post(url, corpo) {
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_PUB }, body: JSON.stringify(corpo) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) { var e = new Error(j.errore || 'rete'); e.stato = r.status; e.dati = j; throw e; } return j; });
    });
  }
  var PROVA = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]prova\b/.test(location.search);
  function chiama(azione, extra) {
    var s = sessione(); if (!s && !PROVA) return Promise.reject(Object.assign(new Error('sessione'), { stato: 401 }));
    var corpo = Object.assign({ azione: azione, sessione: s && s.t }, extra || {});
    return PROVA ? window.BIBLIO_PROVA(corpo) : post(API, corpo);
  }
  function messaggio(e) {
    var m = String((e && e.message) || e || '');
    var mappa = {
      'troppo-presto': 'Attendete mezzo minuto prima di chiedere un altro codice.', troppi: 'Troppe richieste: riprovate tra un po\'.',
      codice: 'Codice non valido o scaduto. Richiedetene uno nuovo.', email: 'Indirizzo non valido: serve la mail istituzionale.',
      doppione: 'Questo ISBN è già in catalogo' + (e && e.dati && e.dati.titolo ? ' («' + e.dati.titolo + '»)' : '') + '.',
      titolo: 'Manca il titolo.', isbn: 'Il codice ISBN non è valido.', 'in-prestito': 'Ci sono copie in prestito: prima vanno restituite.',
      'gia-in-prestito': 'Questa copia risulta già in prestito.', 'copia-non-attiva': 'Questa copia è segnata come smarrita o ritirata.',
      'inventario-doppio': 'Questo numero di inventario esiste già.', lettore: 'Scrivete il nome di chi prende il libro.',
      'se-stesso': 'Non potete togliere voi stessi dai gestori.', valori: 'Controllate i valori: qualcuno è fuori dai limiti.',
      sessione: 'La sessione è scaduta: rientrate.', 'non-abilitato': 'Questo indirizzo non è abilitato alla biblioteca.'
    };
    if (mappa[m]) return mappa[m];
    if (/rete|fetch|network|Failed/i.test(m)) return 'Connessione non riuscita. Controllate la rete e riprovate.';
    return 'Operazione non riuscita. Riprovate tra poco.';
  }

  /* ───── date ───── */
  function gg(iso) { return iso ? iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4) : ''; }
  function diff(a, b) { return Math.round((Date.parse(a + 'T12:00:00Z') - Date.parse(b + 'T12:00:00Z')) / 86400000); }
  function piu(iso, g) { return new Date(Date.parse(iso + 'T12:00:00Z') + g * 86400000).toISOString().slice(0, 10); }

  /* ───── accesso ───── */
  var K_MAIL = 'biblioteca-mail';
  function login(msg, info) {
    var ultima = ''; try { ultima = localStorage.getItem(K_MAIL) || ''; } catch (e) {}
    document.getElementById('bg-chi').textContent = 'Si entra con la mail istituzionale, come per l\'Aula.';
    app.innerHTML = '<div class="bg-box bg-login"><h2>Accesso del personale</h2><p>Scrivete la vostra e-mail istituzionale: arriva un codice da inserire qui. È lo stesso accesso dell\'Aula: se siete già entrati lì, siete già dentro anche qui. Il codice serve solo la prima volta: poi questo dispositivo vi riconosce per due mesi, finché non premete «Esci».</p>' +
      (info ? '<p class="bg-msg o" role="status">' + esc(info) + '</p>' : '') +
      '<form id="bg-f1"><div class="bb-campo"><label for="bg-mail">E-mail istituzionale</label><input id="bg-mail" type="email" autocomplete="username" required placeholder="nome.cognome@alberghierorieti.it" value="' + esc(ultima) + '"/></div>' +
      '<p class="bg-msg e" role="alert">' + esc(msg || '') + '</p><button class="bb-btn" type="submit">Invia il codice</button></form></div>';
    var f = document.getElementById('bg-f1');
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var b = f.querySelector('button'), mail = f.querySelector('#bg-mail').value.trim().toLowerCase(); b.disabled = true;
      try { localStorage.setItem(K_MAIL, mail); } catch (x) {}
      post(ACCESSO, { azione: 'richiedi', email: mail }).then(function () { codice(mail); }).catch(function (er) { b.disabled = false; f.querySelector('.bg-msg').textContent = messaggio(er); });
    });
  }
  function codice(mail) {
    app.innerHTML = '<div class="bg-box bg-login"><h2>Codice di accesso</h2><p>Se l\'indirizzo <b>' + esc(mail) + '</b> è abilitato all\'Aula, tra pochi istanti arriva una mail con un codice di 6 cifre. Controllate anche la posta indesiderata.</p>' +
      '<form id="bg-f2"><div class="bb-campo"><label for="bg-cod">Codice ricevuto</label><input id="bg-cod" class="bg-cod" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required/></div>' +
      '<p class="bg-msg e" role="alert"></p><button class="bb-btn" type="submit">Entra</button> <button class="bb-btn chiaro" type="button" id="bg-ind">Cambia indirizzo</button></form></div>';
    var f = document.getElementById('bg-f2'); f.querySelector('input').focus();
    document.getElementById('bg-ind').addEventListener('click', function () { login(); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var b = f.querySelector('button'); b.disabled = true;
      post(ACCESSO, { azione: 'verifica', email: mail, codice: f.querySelector('#bg-cod').value }).then(function (r) {
        try { localStorage.setItem(K_SES, JSON.stringify({ t: r.sessione, email: r.email, nome: r.nome, scade: Date.now() + 59 * 24 * 3600 * 1000 })); } catch (x) {}
        carica();
      }).catch(function (er) {
        b.disabled = false;
        f.querySelector('.bg-msg').textContent = er.message === 'non-abilitato' ? 'Questo indirizzo non è ancora abilitato all\'Aula: la richiesta è registrata e l\'amministratore la vedrà nel pannello.' : messaggio(er);
      });
    });
  }
  function esci() {
    conferma('Uscire?', 'Per rientrare servirà un nuovo codice via mail. Su questo dispositivo si esce anche dall\'Aula.', 'Esci').then(function (ok) {
      if (!ok) return;
      try { localStorage.removeItem(K_SES); } catch (e) {}
      login('', 'Siete usciti. Per rientrare chiedete un nuovo codice.');
    });
  }

  /* ───── dati ───── */
  function prepara(d) {
    S.d = d; S.oggi = d.oggi; S.imp = d.impostazioni;
    var libri = {}, copie = {}, aperto = {};
    d.libri.forEach(function (l) { l.copieL = []; l.inventari = []; l.copie = 0; l.disponibili = 0; l.ritardi = 0; libri[l.id] = l; });
    d.copie.forEach(function (c) { copie[c.id] = c; var l = libri[c.libro_id]; if (l) { l.copieL.push(c); l.inventari.push(c.inventario); } });
    d.prestiti.forEach(function (p) {
      p.copia = copie[p.copia_id]; p.libro = p.copia && libri[p.copia.libro_id];
      if (!p.restituito) { aperto[p.copia_id] = p; p.giorni = diff(p.scadenza, S.oggi); }
    });
    d.libri.forEach(function (l) {
      l.copieL.forEach(function (c) {
        c.prestito = aperto[c.id] || null;
        if (c.stato === 'attiva') { l.copie++; if (!c.prestito) l.disponibili++; }
        if (c.prestito && c.prestito.giorni < 0) l.ritardi++;
      });
      l._t = null;
    });
    S.libri = d.libri; S.libroDa = libri; S.copiaDa = copie;
    S.aperti = d.prestiti.filter(function (p) { return !p.restituito; }).sort(function (a, b) { return a.scadenza.localeCompare(b.scadenza); });
    S.ritardi = S.aperti.filter(function (p) { return p.giorni < 0; });
    S.inScadenza = S.aperti.filter(function (p) { return p.giorni >= 0 && p.giorni <= S.imp.preavviso_giorni; });
  }
  function carica(dopo) {
    return chiama('dati').then(function (d) {
      prepara(d);
      document.getElementById('bg-chi').innerHTML = 'Siete entrati come <b>' + esc(d.io.nome) + '</b>. <button type="button" id="bg-esci" class="bg-esci">Esci</button>';
      document.getElementById('bg-esci').addEventListener('click', esci);
      disegna(); if (dopo) dopo();
    }).catch(function (e) {
      if (e.stato === 401) { try { localStorage.removeItem(K_SES); } catch (x) {} return login(); }
      if (e.stato === 403) {
        var s = sessione();
        app.innerHTML = '<div class="bg-box"><p><b>' + esc(s ? s.email : '') + '</b> è entrato nell\'Aula ma non è ancora tra chi gestisce la biblioteca.</p><p>Chiedete a un collega che già la gestisce di aggiungervi (scheda «Impostazioni»), oppure all\'amministratore del sito.</p><p><button class="bb-btn chiaro" type="button" id="bg-x">Entra con un altro indirizzo</button></p></div>';
        document.getElementById('bg-x').addEventListener('click', esci); return;
      }
      app.innerHTML = '<div class="bg-box"><p>' + esc(messaggio(e)) + '</p><p><button class="bb-btn" type="button" id="bg-r">Riprova</button></p></div>';
      document.getElementById('bg-r').addEventListener('click', function () { carica(); });
    });
  }

  /* ───── interfaccia ───── */
  var TABS = [['banco', 'Prestiti'], ['catalogo', 'Catalogo'], ['nuovo', 'Nuovo libro'], ['lettori', 'Lettori'], ['impostazioni', 'Impostazioni']];
  function disegna() {
    var n = S.ritardi.length;
    app.innerHTML = '<div class="bg-tab" role="tablist" aria-label="Sezioni della biblioteca">' + TABS.map(function (t) {
      return '<button type="button" role="tab" id="tab-' + t[0] + '" aria-controls="bg-pan" aria-selected="' + (S.tab === t[0]) + '" data-tab="' + t[0] + '">' + t[1] +
        (t[0] === 'banco' && n ? '<span class="n" aria-label="' + n + ' in ritardo">' + n + '</span>' : '') + '</button>';
    }).join('') + '</div><div id="bg-pan" role="tabpanel" aria-labelledby="tab-' + S.tab + '"></div>';
    app.querySelector('.bg-tab').addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (b) { S.tab = b.getAttribute('data-tab'); S.modifica = null; disegna(); } });
    var pan = document.getElementById('bg-pan');
    ({ banco: banco, catalogo: catalogo, nuovo: nuovo, lettori: lettori, impostazioni: impostazioni })[S.tab](pan);
  }

  function statoPrestito(p) {
    if (p.giorni < 0) return '<span class="bb-disp rit">In ritardo di ' + (-p.giorni) + (p.giorni === -1 ? ' giorno' : ' giorni') + '</span>';
    if (p.giorni === 0) return '<span class="bb-disp no">Scade oggi</span>';
    if (p.giorni <= S.imp.preavviso_giorni) return '<span class="bb-disp no">Scade tra ' + p.giorni + (p.giorni === 1 ? ' giorno' : ' giorni') + '</span>';
    return '<span class="bb-disp si">Entro il ' + gg(p.scadenza) + '</span>';
  }
  function chiLettore(p) { return esc(p.lettore) + (p.classe ? ' <span class="p">(' + esc(p.classe) + ')</span>' : '') + (p.tipo && p.tipo !== 'convittore' ? ' <span class="p">· ' + esc(p.tipo) + '</span>' : ''); }
  function righePrestiti(lista, vuoto) {
    if (!lista.length) return '<p class="bg-box">' + vuoto + '</p>';
    return '<table class="bg-tabella"><thead><tr><th>Libro</th><th>Chi l\'ha preso</th><th>Dal</th><th>Scadenza</th><th><span class="vh">Azioni</span></th></tr></thead><tbody>' +
      lista.map(function (p) {
        var l = p.libro || { titolo: '(libro eliminato)' };
        return '<tr class="' + (p.giorni < 0 ? 'rit' : '') + '"><td data-l="Libro"><span class="t">' + esc(l.titolo) + '</span><br><span class="p">' + esc((l.autori || []).join(', ')) + ' · copia <span class="bg-inv">' + esc(p.copia ? p.copia.inventario : '?') + '</span></span></td>' +
          '<td data-l="Lettore">' + chiLettore(p) + '</td><td data-l="Dal">' + gg(p.prestato) + (p.rinnovi ? '<br><span class="p">rinnovato ' + p.rinnovi + (p.rinnovi === 1 ? ' volta' : ' volte') + '</span>' : '') + '</td>' +
          '<td data-l="Scadenza">' + gg(p.scadenza) + '<br>' + statoPrestito(p) + '</td>' +
          '<td class="az"><button type="button" class="bb-btn piccolo" data-rest="' + p.id + '" aria-label="Restituito: ' + esc(l.titolo) + '">Restituito</button><button type="button" class="bb-btn piccolo chiaro" data-rinn="' + p.id + '" aria-label="Rinnova: ' + esc(l.titolo) + '">Rinnova</button></td></tr>';
      }).join('') + '</tbody></table>';
  }
  function azioniPrestiti(box) {
    box.addEventListener('click', function (e) {
      var r = e.target.closest('[data-rest]'), n = e.target.closest('[data-rinn]');
      if (r) restituisci(+r.getAttribute('data-rest'), r);
      if (n) rinnova(+n.getAttribute('data-rinn'));
    });
  }

  /* Banco: avvisi, codice rapido, prestiti aperti */
  function banco(pan) {
    var avv = '';
    if (S.ritardi.length) avv += '<div class="bg-avviso rit" role="alert"><b>' + S.ritardi.length + '</b><span>' + (S.ritardi.length === 1 ? 'prestito ha superato' : 'prestiti hanno superato') + ' la scadenza. Sono in cima all\'elenco, in rosso.</span></div>';
    if (S.inScadenza.length) avv += '<div class="bg-avviso pre"><b>' + S.inScadenza.length + '</b><span>' + (S.inScadenza.length === 1 ? 'prestito scade' : 'prestiti scadono') + ' entro ' + S.imp.preavviso_giorni + ' giorni.</span></div>';
    if (!avv) avv = '<div class="bg-avviso ok"><b>✓</b><span>Nessun prestito in ritardo.</span></div>';
    pan.innerHTML = '<div class="bg-avvisi">' + avv + '</div>' +
      '<form class="bg-rapido" id="bg-rap"><div class="bb-campo"><label for="bg-rap-i">Presta o restituisci: ISBN, numero di inventario o titolo</label><input id="bg-rap-i" autocomplete="off" placeholder="Passate il lettore sul codice a barre o scrivete…"/></div>' +
      '<button class="bb-btn" type="submit">Vai</button>' + (PUO_CAM ? '<button class="bb-btn chiaro" type="button" id="bg-rap-cam">📷 Inquadra</button>' : '') + '</form><div id="bg-rap-r"></div>' +
      '<div class="bg-riga"><h2>In prestito ora (' + S.aperti.length + ')</h2><span><button type="button" class="bb-btn chiaro piccolo" id="bg-csv">Scarica elenco (Excel)</button></span></div>' +
      '<div class="bb-campo" style="max-width:380px;margin:0 0 .7rem"><label for="bg-flt">Filtra per nome, classe o titolo</label><input id="bg-flt" type="search" autocomplete="off"/></div><div id="bg-lista"></div>';
    var lista = pan.querySelector('#bg-lista');
    function aggiorna() {
      var q = norm(pan.querySelector('#bg-flt').value);
      var r = S.aperti.filter(function (p) { return !q || norm([p.lettore, p.classe, p.libro && p.libro.titolo, p.copia && p.copia.inventario].join(' ')).indexOf(q) >= 0; });
      lista.innerHTML = righePrestiti(r, q ? 'Nessun prestito corrisponde.' : 'Nessun libro in prestito.');
    }
    pan.querySelector('#bg-flt').addEventListener('input', aggiorna); aggiorna(); azioniPrestiti(lista);
    pan.querySelector('#bg-csv').addEventListener('click', function () {
      csv('prestiti-biblioteca-' + S.oggi + '.csv', [['Titolo', 'Autori', 'Inventario', 'Lettore', 'Classe', 'Tipo', 'Prestato', 'Scadenza', 'Giorni di ritardo']].concat(S.aperti.map(function (p) {
        return [p.libro && p.libro.titolo, p.libro && (p.libro.autori || []).join(', '), p.copia && p.copia.inventario, p.lettore, p.classe, p.tipo, gg(p.prestato), gg(p.scadenza), p.giorni < 0 ? -p.giorni : ''];
      })));
    });
    var f = pan.querySelector('#bg-rap'), inp = f.querySelector('input'), out = pan.querySelector('#bg-rap-r');
    f.addEventListener('submit', function (e) { e.preventDefault(); rapido(inp.value, out); });
    var cam = pan.querySelector('#bg-rap-cam'); if (cam) cam.addEventListener('click', function () { scansiona(function (v) { inp.value = v; rapido(v, out); }); });
    azioniPrestiti(out);
    out.addEventListener('click', function (e) {
      var b = e.target.closest('[data-presta]'); if (b) prestaDialogo(S.libroDa[b.getAttribute('data-presta')]);
      var n = e.target.closest('[data-nuovo-isbn]'); if (n) { S.tab = 'nuovo'; S.isbnIniziale = n.getAttribute('data-nuovo-isbn'); disegna(); }
    });
    try { inp.focus(); } catch (x) {}
  }
  function rapido(v, out) {
    v = String(v || '').trim(); if (!v) { out.innerHTML = ''; return; }
    var isbn = isbn13(v), inv = norm(v).replace(/\s/g, '');
    var copia = S.d.copie.filter(function (c) { return norm(c.inventario).replace(/\s/g, '') === inv; })[0];
    if (copia) {
      var l = S.libroDa[copia.libro_id];
      if (copia.prestito) { out.innerHTML = '<p class="bg-box">La copia <span class="bg-inv">' + esc(copia.inventario) + '</span> di <b>' + esc(l.titolo) + '</b> è in prestito: segnatela come restituita?</p>' + righePrestiti([copia.prestito], ''); return; }
      out.innerHTML = ''; return prestaDialogo(l, copia.id);
    }
    var trovati = isbn ? S.libri.filter(function (l) { return l.isbn === isbn; }) : BIBLIO.filtra(S.libri, { q: v }).slice(0, 8);
    if (!trovati.length) {
      out.innerHTML = '<p class="bg-box">Nessun libro trovato per «' + esc(v) + '».' + (isbn ? ' <button type="button" class="bb-btn oro piccolo" data-nuovo-isbn="' + isbn + '">Cataloga questo ISBN</button>' : '') + '</p>';
      return;
    }
    if (trovati.length === 1 && isbn) {
      var lb = trovati[0], aperti = lb.copieL.filter(function (c) { return c.prestito; }).map(function (c) { return c.prestito; });
      if (lb.disponibili > 0) { out.innerHTML = aperti.length ? '<p class="bg-box">Altre copie di questo libro sono in prestito: se ne state restituendo una, usate il pulsante qui sotto.</p>' + righePrestiti(aperti, '') : ''; return prestaDialogo(lb); }
      out.innerHTML = '<p class="bg-box"><b>' + esc(lb.titolo) + '</b>: tutte le copie sono in prestito. Se ne state restituendo una:</p>' + righePrestiti(aperti, '');
      return;
    }
    out.innerHTML = '<ul class="bg-copie">' + trovati.map(function (l) {
      return '<li><span><b>' + esc(l.titolo) + '</b> · ' + esc((l.autori || []).join(', ')) + ' — ' + (l.disponibili ? l.disponibili + ' disponibili' : 'tutte in prestito') + '</span>' +
        (l.disponibili ? '<button type="button" class="bb-btn piccolo" data-presta="' + l.id + '">Presta</button>' : '') + '</li>';
    }).join('') + '</ul>';
  }

  /* Prestito */
  function apriDialogo(html, init) {
    dlgC.innerHTML = html; if (!dlg.open) dlg.showModal();
    dlgC.querySelectorAll('[data-chiudi]').forEach(function (b) { b.addEventListener('click', function () { dlg.close(); }); });
    if (init) init(dlgC);
  }
  dlg.addEventListener('close', function () { if (S.ferma) { S.ferma(); S.ferma = null; } dlgC.innerHTML = ''; });
  function lettoriNoti() {
    var m = {}; S.d.prestiti.forEach(function (p) { if (p.lettore && p.lettore !== '(cancellato)') m[p.lettore] = p; });
    return m;
  }
  function prestaDialogo(l, copiaId) {
    var libere = l.copieL.filter(function (c) { return c.stato === 'attiva' && !c.prestito; });
    if (!libere.length) return apriDialogo('<h2 id="bg-dlg-t">' + esc(l.titolo) + '</h2><p>Nessuna copia disponibile in questo momento.</p><div class="fondo"><button class="bb-btn" type="button" data-chiudi>Chiudi</button></div>');
    var noti = lettoriNoti();
    var scad = piu(S.oggi, S.imp.durata_giorni);
    apriDialogo('<h2 id="bg-dlg-t">Prestito: ' + esc(l.titolo) + '</h2><form id="bg-pf">' +
      (libere.length > 1 || copiaId ? '<div class="bb-campo"><label for="bg-pc">Copia</label><select id="bg-pc">' + libere.map(function (c) { return '<option value="' + c.id + '"' + (c.id === copiaId ? ' selected' : '') + '>' + esc(c.inventario) + '</option>'; }).join('') + '</select></div>' : '<input type="hidden" id="bg-pc" value="' + libere[0].id + '"/><p>Copia <span class="bg-inv">' + esc(libere[0].inventario) + '</span></p>') +
      '<div class="bb-campo"><label for="bg-pl">Nome e cognome di chi lo prende</label><input id="bg-pl" list="bg-pl-l" autocomplete="off" required maxlength="120"/><datalist id="bg-pl-l">' + Object.keys(noti).sort().map(function (n) { return '<option value="' + esc(n) + '"></option>'; }).join('') + '</datalist></div>' +
      '<div class="bg-form" style="padding:0;border:0"><div class="bb-campo"><label for="bg-pt">È un</label><select id="bg-pt"><option value="convittore">convittore</option><option value="semiconvittore">semiconvittore</option><option value="personale">personale</option><option value="altro">altro</option></select></div>' +
      '<div class="bb-campo"><label for="bg-pk">Classe (facoltativa)</label><input id="bg-pk" maxlength="20" placeholder="es. 3B"/></div>' +
      '<div class="bb-campo"><label for="bg-ps">Da restituire entro il</label><input id="bg-ps" type="date" required min="' + S.oggi + '" value="' + scad + '"/><p class="bg-aiuto">Proposta: ' + S.imp.durata_giorni + ' giorni da oggi.</p></div></div>' +
      '<div class="bb-campo"><label for="bg-pn">Note (facoltative)</label><input id="bg-pn" maxlength="500"/></div>' +
      '<p class="bg-msg e" role="alert"></p><div class="fondo"><button class="bb-btn chiaro" type="button" data-chiudi>Annulla</button><button class="bb-btn" type="submit">Registra il prestito</button></div></form>', function (c) {
      var nome = c.querySelector('#bg-pl'); nome.focus();
      nome.addEventListener('change', function () { var p = noti[nome.value]; if (p) { c.querySelector('#bg-pt').value = p.tipo || 'convittore'; c.querySelector('#bg-pk').value = p.classe || ''; } });
      var forza = false;
      c.querySelector('#bg-pf').addEventListener('submit', function (e) {
        e.preventDefault(); var b = e.target.querySelector('[type=submit]'), m = c.querySelector('.bg-msg'); b.disabled = true; m.textContent = '';
        chiama('presta', { copia_id: +c.querySelector('#bg-pc').value, lettore: nome.value, tipo: c.querySelector('#bg-pt').value, classe: c.querySelector('#bg-pk').value, scadenza: c.querySelector('#bg-ps').value, note: c.querySelector('#bg-pn').value, forza: forza }).then(function () {
          dlg.close(); carica(function () { avviso('Prestito registrato: «' + l.titolo + '» a ' + nome.value + '.'); });
        }).catch(function (er) {
          b.disabled = false;
          if (er.message === 'limite') {
            var d = er.dati || {};
            m.innerHTML = esc(nome.value) + ' ha già ' + d.aperti + ' ' + (d.aperti === 1 ? 'libro' : 'libri') + ' in prestito' + (d.ritardi ? ', di cui ' + d.ritardi + ' in ritardo' : '') + ' (limite: ' + d.max + '). Per registrare comunque, premete di nuovo «Registra il prestito».';
            forza = true; return;
          }
          m.textContent = messaggio(er);
        });
      });
    });
  }
  function restituisci(id, btn) {
    if (btn) btn.disabled = true;
    chiama('restituisci', { id: id }).then(function () { carica(function () { avviso('Restituzione registrata.'); }); }).catch(function (e) { if (btn) btn.disabled = false; avvisa(messaggio(e), 'Restituzione non riuscita'); });
  }
  function rinnova(id) {
    var p = S.aperti.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    var base = p.scadenza > S.oggi ? p.scadenza : S.oggi;
    apriDialogo('<h2 id="bg-dlg-t">Rinnovo: ' + esc(p.libro ? p.libro.titolo : '') + '</h2><p>' + chiLettore(p) + ' · scadenza attuale ' + gg(p.scadenza) + '</p><form id="bg-rf"><div class="bb-campo"><label for="bg-rs">Nuova scadenza</label><input id="bg-rs" type="date" required min="' + S.oggi + '" value="' + piu(base, S.imp.durata_giorni) + '"/></div><p class="bg-msg e" role="alert"></p><div class="fondo"><button class="bb-btn chiaro" type="button" data-chiudi>Annulla</button><button class="bb-btn" type="submit">Rinnova</button></div></form>', function (c) {
      c.querySelector('#bg-rf').addEventListener('submit', function (e) {
        e.preventDefault(); var b = e.target.querySelector('[type=submit]'); b.disabled = true;
        chiama('rinnova', { id: id, scadenza: c.querySelector('#bg-rs').value }).then(function () { dlg.close(); carica(function () { avviso('Prestito rinnovato.'); }); })
          .catch(function (er) { b.disabled = false; c.querySelector('.bg-msg').textContent = messaggio(er); });
      });
    });
  }
  /* Avvisi e conferme nello stile del sito, al posto di alert() e confirm() del browser.
     Una finestra a parte (bg-avv), così può comparire anche sopra un'altra finestra già aperta. */
  var avv = null;
  function finestra(o) {
    if (!avv) {
      avv = document.createElement('dialog'); avv.className = 'bg-dlg bg-avv'; avv.setAttribute('aria-labelledby', 'bg-avv-t'); avv.setAttribute('aria-describedby', 'bg-avv-p');
      document.body.appendChild(avv);
    }
    return new Promise(function (fatto) {
      avv.innerHTML = '<div><h2 id="bg-avv-t">' + esc(o.titolo) + '</h2><p id="bg-avv-p" class="bg-avv-testo">' + esc(o.testo) + '</p><div class="fondo">' +
        (o.no ? '<button class="bb-btn chiaro" type="button" data-r="0">' + esc(o.no) + '</button>' : '') +
        '<button class="bb-btn' + (o.pericolo ? ' bg-pericolo' : '') + '" type="button" data-r="1">' + esc(o.si || 'Ho capito') + '</button></div></div>';
      var esito = false;
      avv.querySelectorAll('[data-r]').forEach(function (b) { b.addEventListener('click', function () { esito = b.getAttribute('data-r') === '1'; avv.close(); }); });
      avv.addEventListener('close', function chiusa() { avv.removeEventListener('close', chiusa); fatto(esito); });
      avv.showModal();
      // con una domanda pericolosa il primo tasto attivo è «Annulla»
      (avv.querySelector(o.no ? '[data-r="0"]' : '[data-r="1"]') || avv).focus();
    });
  }
  function avvisa(testo, titolo) { return finestra({ titolo: titolo || 'Attenzione', testo: testo }); }
  function conferma(titolo, testo, si) { return finestra({ titolo: titolo, testo: testo, si: si, no: 'Annulla', pericolo: true }); }
  function avviso(t) {
    var p = document.createElement('p'); p.className = 'bg-msg o'; p.setAttribute('role', 'status'); p.textContent = t;
    app.insertBefore(p, app.firstChild.nextSibling); setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, 6000);
  }

  /* Catalogo con le azioni del personale */
  function catalogo(pan) {
    pan.innerHTML = '<div class="bg-riga"><h2>Catalogo (' + S.libri.length + ' titoli, ' + S.d.copie.length + ' copie)</h2><span><button type="button" class="bb-btn chiaro piccolo" id="bg-csv2">Scarica il catalogo (Excel)</button> <a class="bb-btn chiaro piccolo" href="catalogo-libri.html" target="_blank" rel="noopener">Vedi la pagina pubblica</a></span></div><div id="bg-cat"></div>';
    BIBLIO.catalogo(pan.querySelector('#bg-cat'), S.libri, {
      personale: true, filtri: S.filtri || (S.filtri = {}),
      azioni: function (l) {
        return (l.disponibili ? '<button type="button" class="bb-btn piccolo" data-presta="' + l.id + '">Presta</button>' : '') +
          '<button type="button" class="bb-btn piccolo chiaro" data-copie="' + l.id + '">Copie e storico (' + l.copieL.length + ')</button>' +
          '<button type="button" class="bb-btn piccolo chiaro" data-modifica="' + l.id + '">Modifica</button>' +
          '<button type="button" class="bb-btn piccolo rosso" data-elimina="' + l.id + '" aria-label="Elimina il libro ' + esc(l.titolo) + '">Elimina</button>';
      }
    });
    pan.querySelector('#bg-cat').addEventListener('click', function (e) {
      var b;
      if ((b = e.target.closest('[data-presta]'))) prestaDialogo(S.libroDa[b.getAttribute('data-presta')]);
      if ((b = e.target.closest('[data-copie]'))) copieDialogo(S.libroDa[b.getAttribute('data-copie')]);
      if ((b = e.target.closest('[data-elimina]'))) eliminaLibro(S.libroDa[b.getAttribute('data-elimina')]);
      if ((b = e.target.closest('[data-modifica]'))) { S.modifica = S.libroDa[b.getAttribute('data-modifica')]; S.tab = 'nuovo'; disegna(); window.scrollTo(0, 0); }
    });
    pan.querySelector('#bg-csv2').addEventListener('click', function () {
      csv('catalogo-biblioteca-' + S.oggi + '.csv', [['Titolo', 'Sottotitolo', 'Autori', 'Editore', 'Anno', 'ISBN', 'Generi', 'Lingua', 'Scaffale', 'Copie', 'Disponibili', 'Inventari']].concat(S.libri.map(function (l) {
        return [l.titolo, l.sottotitolo, (l.autori || []).join(', '), l.editore, l.anno, l.isbn, (l.generi || []).join(', '), BIBLIO.lingua(l.lingua), l.collocazione, l.copie, l.disponibili, l.inventari.join(' ')];
      })));
    });
  }
  function eliminaLibro(l, m) {
    conferma('Eliminare il libro?', '«' + l.titolo + '» sarà tolto dal catalogo con tutte le sue copie e il suo storico. Non si può annullare.', 'Elimina').then(function (ok) {
      if (!ok) return;
      chiama('elimina_libro', { id: l.id }).then(function () { if (dlg.open) dlg.close(); carica(function () { avviso('Libro eliminato.'); }); })
        .catch(function (e) { if (m) m.textContent = messaggio(e); else avvisa(messaggio(e), 'Eliminazione non riuscita'); });
    });
  }
  function copieDialogo(l) {
    var storico = S.d.prestiti.filter(function (p) { return p.libro === l; }).sort(function (a, b) { return b.prestato.localeCompare(a.prestato); });
    var STATI = { attiva: 'In uso', smarrita: 'Smarrita', ritirata: 'Ritirata (scartata)' };
    apriDialogo('<h2 id="bg-dlg-t">' + esc(l.titolo) + '</h2><p class="bg-aiuto">Scrivete il numero di inventario a matita nella prima pagina di ogni copia: è quello che si cerca al banco.</p><ul class="bg-copie">' + l.copieL.map(function (c) {
      return '<li><span><span class="bg-inv">' + esc(c.inventario) + '</span> ' + (c.prestito ? '· in prestito a ' + esc(c.prestito.lettore) + ' fino al ' + gg(c.prestito.scadenza) : '') + '</span>' +
        '<span><label class="vh" for="bg-st-' + c.id + '">Stato della copia ' + esc(c.inventario) + '</label><select id="bg-st-' + c.id + '" data-stato="' + c.id + '">' + Object.keys(STATI).map(function (k) { return '<option value="' + k + '"' + (c.stato === k ? ' selected' : '') + '>' + STATI[k] + '</option>'; }).join('') + '</select></span></li>';
    }).join('') + '</ul><p><button type="button" class="bb-btn chiaro piccolo" id="bg-addc">Aggiungi una copia</button></p><p class="bg-msg e" role="alert"></p>' +
      '<h3>Storico dei prestiti</h3>' + (storico.length ? '<ol class="bg-storico">' + storico.map(function (p) {
        return '<li>' + gg(p.prestato) + ' → ' + (p.restituito ? gg(p.restituito) : '<b>in corso</b>') + ' · ' + esc(p.lettore) + (p.classe ? ' (' + esc(p.classe) + ')' : '') + ' · <span class="bg-inv">' + esc(p.copia.inventario) + '</span></li>';
      }).join('') + '</ol>' : '<p class="bg-aiuto">Mai prestato finora.</p>') +
      '<div class="fondo"><button class="bb-btn rosso piccolo" type="button" id="bg-del">Elimina il libro dal catalogo</button><button class="bb-btn" type="button" data-chiudi>Chiudi</button></div>', function (c) {
      var m = c.querySelector('.bg-msg');
      c.querySelectorAll('[data-stato]').forEach(function (s) {
        s.addEventListener('change', function () {
          chiama('stato_copia', { id: +s.getAttribute('data-stato'), stato: s.value }).then(function () { carica(function () { copieDialogo(S.libroDa[l.id]); }); }).catch(function (e) { m.textContent = messaggio(e); });
        });
      });
      c.querySelector('#bg-addc').addEventListener('click', function () {
        chiama('aggiungi_copia', { libro_id: l.id }).then(function () { carica(function () { copieDialogo(S.libroDa[l.id]); }); }).catch(function (e) { m.textContent = messaggio(e); });
      });
      c.querySelector('#bg-del').addEventListener('click', function () {
        eliminaLibro(l, m);
      });
    });
  }

  /* ───── ISBN ───── */
  function isbn13(v) {
    var s = String(v || '').toUpperCase().replace(/[^0-9X]/g, '');
    if (/^97[89]\d{10}$/.test(s)) { var t = 0; for (var i = 0; i < 12; i++) t += (+s[i]) * (i % 2 ? 3 : 1); return (10 - t % 10) % 10 === +s[12] ? s : null; }
    if (/^\d{9}[\dX]$/.test(s)) {
      var u = 0; for (var j = 0; j < 10; j++) u += (s[j] === 'X' ? 10 : +s[j]) * (10 - j); if (u % 11) return null;
      var b = '978' + s.slice(0, 9), w = 0; for (var k = 0; k < 12; k++) w += (+b[k]) * (k % 2 ? 3 : 1); return b + ((10 - w % 10) % 10);
    }
    return null;
  }
  var CATEGORIE = {
    'fiction': 'Narrativa', 'juvenile fiction': 'Narrativa per ragazzi', 'young adult fiction': 'Narrativa per ragazzi', 'cooking': 'Cucina',
    'history': 'Storia', 'biography & autobiography': 'Biografia', 'poetry': 'Poesia', 'drama': 'Teatro', 'comics & graphic novels': 'Fumetti',
    'science': 'Scienze', 'social science': 'Scienze sociali', 'philosophy': 'Filosofia', 'religion': 'Religione', 'travel': 'Viaggi', 'art': 'Arte',
    'music': 'Musica', 'sports & recreation': 'Sport', 'foreign language study': 'Lingue', 'language arts & disciplines': 'Lingue',
    'literary criticism': 'Critica letteraria', 'psychology': 'Psicologia', 'education': 'Educazione', 'business & economics': 'Economia',
    'political science': 'Politica', 'self-help': 'Crescita personale', 'juvenile nonfiction': 'Saggistica per ragazzi', 'health & fitness': 'Salute',
    'nature': 'Natura', 'law': 'Diritto', 'mathematics': 'Matematica', 'technology & engineering': 'Tecnologia', 'literary collections': 'Antologie',
    'humor': 'Umorismo', 'true crime': 'Cronaca', 'reference': 'Consultazione', 'family & relationships': 'Famiglia e relazioni', 'computers': 'Informatica',
    'mystery & detective': 'Giallo', 'fantasy & magic': 'Fantasy', 'mysteries & detective stories': 'Giallo', 'thrillers': 'Thriller', 'fantasy': 'Fantasy', 'science fiction': 'Fantascienza', 'romance': 'Rosa', 'classics': 'Classici'
  };
  var GENERI = ['Narrativa', 'Narrativa per ragazzi', 'Classici', 'Giallo', 'Thriller', 'Fantasy', 'Fantascienza', 'Avventura', 'Rosa', 'Poesia', 'Teatro', 'Fumetti', 'Biografia', 'Storia', 'Saggistica', 'Attualità', 'Cucina', 'Enogastronomia', 'Pasticceria', 'Sala e bar', 'Accoglienza e turismo', 'Lingue', 'Dizionari', 'Scienze', 'Arte', 'Musica', 'Sport', 'Religione', 'Filosofia', 'Psicologia', 'Rieti e territorio', 'Consultazione'];
  function categorie(lista) {
    var out = [];
    (lista || []).forEach(function (c) {
      String(c).split('/').forEach(function (p) { var k = p.trim().toLowerCase(), v = CATEGORIE[k]; if (v && out.indexOf(v) < 0) out.push(v); });
    });
    return out;
  }
  /* i dati si cercano dal server (catalogo SBN, Open Library, Google Libri): dal browser parte solo la richiesta al nostro servizio */
  function cercaIsbn(isbn) {
    return chiama('cerca_isbn', { isbn: isbn }).then(function (r) {
      var d = r.dati; if (!d) return null;
      d.generi = categorie(d.categorie);
      return d;
    });
  }
  /* lettura del codice a barre con la fotocamera.
     Chrome su Android ha un lettore proprio (BarcodeDetector); iPhone, iPad e le webcam dei PC usano la libreria
     ZXing (licenza Apache 2.0) copiata nel sito, aula/biblioteca/zxing.min.js: si carica solo quando serve e non
     manda nulla a servizi esterni. */
  function lettoreNativo() {
    if (!window.BarcodeDetector) return Promise.resolve(false);
    if (!BarcodeDetector.getSupportedFormats) return Promise.resolve(true);
    return BarcodeDetector.getSupportedFormats().then(function (f) { return f.indexOf('ean_13') >= 0; }, function () { return false; });
  }
  var zxingPronto = null;
  function caricaZxing() {
    if (window.ZXing) return Promise.resolve(window.ZXing);
    if (!zxingPronto) zxingPronto = new Promise(function (ok, ko) {
      var s = document.createElement('script'); s.src = 'aula/biblioteca/zxing.min.js';
      s.onload = function () { window.ZXing ? ok(window.ZXing) : ko(new Error('zxing')); };
      s.onerror = function () { zxingPronto = null; ko(new Error('zxing')); };
      document.head.appendChild(s);
    });
    return zxingPronto;
  }
  var K_CAM = 'biblioteca-fotocamera';
  var MOBILE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform || ''));
  /* il motivo preciso per cui la fotocamera non parte */
  function erroreCamera(e) {
    var n = (e && e.name) || '';
    if (n === 'NotAllowedError' || n === 'PermissionDeniedError' || n === 'SecurityError')
      return 'Il permesso per la fotocamera è negato. Toccate o cliccate il lucchetto accanto all\'indirizzo → Fotocamera → Consenti, poi ricaricate la pagina. Su Windows controllate anche Impostazioni → Privacy e sicurezza → Fotocamera (accesso attivo, anche per le app desktop).';
    if (n === 'NotFoundError' || n === 'DevicesNotFoundError' || n === 'OverconstrainedError')
      return 'Non trovo nessuna fotocamera su questo dispositivo, oppure è spenta (alcuni portatili hanno un tasto o uno sportellino). Potete usare un lettore di codici a barre o scrivere il numero.';
    if (n === 'NotReadableError' || n === 'TrackStartError' || n === 'AbortError')
      return 'La fotocamera è già in uso da un altro programma (Teams, Zoom, Meet, Collegamento al telefono…): chiudetelo e riprovate, oppure sceglietene un\'altra qui sopra.';
    return 'La fotocamera non si avvia' + (n ? ' (' + n + ')' : '') + '. Riprovate, oppure usate un lettore di codici a barre o scrivete il numero.';
  }
  function scansiona(fatto) {
    if (!PUO_CAM) { avvisa('Questo browser non può usare la fotocamera. Usate un lettore di codici a barre oppure scrivete il numero.', 'Fotocamera non disponibile'); return; }
    apriDialogo('<h2 id="bg-dlg-t">Inquadrate il codice a barre</h2>' +
      '<div class="bb-campo bg-camsel" hidden><label for="bg-camsel">Fotocamera</label><select id="bg-camsel"></select></div>' +
      '<video class="bg-video" playsinline muted autoplay></video><p class="bg-aiuto">Tenete il libro fermo, con il codice a barre (quello che inizia con 978 o 979) dentro l\'immagine. Con la webcam del computer avvicinate il libro finché le righe sono nitide. Se vedete l\'immagine sbagliata (per esempio quella del telefono collegato al PC), scegliete un\'altra fotocamera qui sopra.</p><p class="bg-msg e" role="alert"></p><div class="fondo"><button class="bb-btn chiaro" type="button" data-chiudi>Chiudi</button></div>', function (c) {
      var video = c.querySelector('video'), msg = c.querySelector('.bg-msg'), scelta = c.querySelector('.bg-camsel'), sel = c.querySelector('#bg-camsel');
      var flusso = null, attivo = true, t, zx = null, giro = 0, nativo = false, det = null, Z = null;
      var scrivi = function (testo, tipo) { msg.className = 'bg-msg ' + (tipo || 'e'); msg.textContent = testo; };
      function spegni() {
        clearTimeout(t);
        if (zx) { try { zx.reset(); } catch (e) { /* già fermo */ } }
        if (flusso) flusso.getTracks().forEach(function (x) { x.stop(); });
        flusso = null;
      }
      S.ferma = function () { attivo = false; giro++; spegni(); };
      // l'evento close arriva dopo dlg.close() e svuota la finestra: si prosegue solo allora, perché fatto() può riaprirla (prestito)
      var trovato = function (v) {
        if (!attivo || !dlg.open) return;
        attivo = false;
        dlg.addEventListener('close', function () { fatto(isbn13(v)); }, { once: true });
        dlg.close();
      };
      function vincoli(id) {
        var v = { width: { ideal: 1280 }, height: { ideal: 720 } };
        if (id) v.deviceId = { exact: id };
        else if (MOBILE) v.facingMode = { ideal: 'environment' };
        return { video: v, audio: false };
      }
      function elenca(attuale) {
        if (!navigator.mediaDevices.enumerateDevices) return;
        navigator.mediaDevices.enumerateDevices().then(function (d) {
          if (!attivo) return;
          var cam = d.filter(function (x) { return x.kind === 'videoinput'; });
          if (cam.length < 2) { scelta.hidden = true; return; }
          sel.innerHTML = cam.map(function (x, i) {
            return '<option value="' + esc(x.deviceId) + '"' + (x.deviceId === attuale ? ' selected' : '') + '>' + esc(x.label || ('Fotocamera ' + (i + 1))) + '</option>';
          }).join('');
          scelta.hidden = false;
        }).catch(function () { /* elenco non disponibile: resta la fotocamera scelta dal browser */ });
      }
      function leggi(mio) {
        if (nativo) {
          (function ciclo() {
            if (!attivo || mio !== giro) return;
            det.detect(video).then(function (codici) {
              var v = (codici || []).map(function (x) { return x.rawValue; }).filter(function (x) { return isbn13(x); })[0];
              if (v) { trovato(v); return; }
              t = setTimeout(ciclo, 250);
            }).catch(function () { t = setTimeout(ciclo, 400); });
          })();
          return Promise.resolve();
        }
        var hints = new Map();
        hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.EAN_13, Z.BarcodeFormat.EAN_8, Z.BarcodeFormat.UPC_A]);
        // niente TRY_HARDER: con il video continuo fa fallire ogni lettura (provato con @zxing/library 0.21.3)
        zx = new Z.BrowserMultiFormatReader(hints, 250);
        return zx.decodeFromStream(flusso, video, function (r) { if (mio === giro && r && isbn13(r.getText())) trovato(r.getText()); });
      }
      function avvia(id, secondoTentativo) {
        var mio = ++giro; spegni();
        scrivi('Accendo la fotocamera…', 'o');
        return navigator.mediaDevices.getUserMedia(vincoli(id)).then(function (s) {
          if (!attivo || mio !== giro) { s.getTracks().forEach(function (x) { x.stop(); }); return; }
          flusso = s;
          var traccia = s.getVideoTracks()[0], usata = traccia && traccia.getSettings ? traccia.getSettings().deviceId : '';
          elenca(usata || id);
          if (nativo) { video.srcObject = s; return video.play().then(function () { return leggi(mio); }); }
          return leggi(mio);
        }).then(function () { if (attivo && mio === giro) scrivi(''); }).catch(function (e) {
          if (!attivo || mio !== giro) return;
          // la fotocamera ricordata non c'è più (scollegata, telefono non collegato): si riprova con quella predefinita
          if (id && !secondoTentativo && e && (e.name === 'OverconstrainedError' || e.name === 'NotFoundError' || e.name === 'NotReadableError')) {
            try { localStorage.removeItem(K_CAM); } catch (x) {}
            return avvia('', true);
          }
          scrivi(erroreCamera(e));
          elenca(id);
        });
      }
      sel.addEventListener('change', function () { try { localStorage.setItem(K_CAM, sel.value); } catch (e) {} avvia(sel.value); });
      var ricordata = ''; try { ricordata = localStorage.getItem(K_CAM) || ''; } catch (e) {}
      lettoreNativo().then(function (n) {
        if (!attivo) return;
        nativo = n;
        if (n) { try { det = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a'] }); } catch (e) { det = new BarcodeDetector(); } return avvia(ricordata); }
        scrivi('Preparo il lettore…', 'o');
        return caricaZxing().then(function (z) { Z = z; if (attivo) return avvia(ricordata); },
          function () { scrivi('Non riesco a preparare il lettore: ricaricate la pagina oppure scrivete il numero.'); });
      });
    });
  }

  /* Nuovo libro / modifica */
  function nuovo(pan) {
    var l = S.modifica || {};
    var n = !l.id;
    var gen = {}; GENERI.forEach(function (g) { gen[g] = 1; }); S.libri.forEach(function (x) { (x.generi || []).forEach(function (g) { gen[g] = 1; }); });
    var coll = {}; S.libri.forEach(function (x) { if (x.collocazione) coll[x.collocazione] = 1; });
    var v = function (k) { return esc(l[k] == null ? '' : l[k]); };
    pan.innerHTML = '<div class="bg-riga"><h2>' + (n ? 'Cataloga un libro' : 'Modifica: ' + esc(l.titolo)) + '</h2>' + (n ? '' : '<button type="button" class="bb-btn chiaro piccolo" id="bg-annulla">Torna al nuovo libro</button>') + '</div>' +
      '<form id="bg-lf" class="bg-form" novalidate>' +
      '<div class="largo"><div class="bg-isbn"><div class="bb-campo"><label for="bg-isbn">Codice ISBN</label><input id="bg-isbn" inputmode="numeric" autocomplete="off" value="' + esc(l.isbn || S.isbnIniziale || '') + '" placeholder="978…"/></div>' +
      '<button type="button" class="bb-btn oro" id="bg-cerca">Cerca i dati</button>' + (PUO_CAM ? '<button type="button" class="bb-btn chiaro" id="bg-cam">📷 Inquadra</button>' : '') + '</div>' +
      '<p class="bg-aiuto">Il numero sta sotto il codice a barre sul retro o nelle prime pagine. Con un lettore di codici a barre basta passarlo qui: i dati si cercano da soli. Per i libri senza ISBN lasciate vuoto e compilate a mano.</p><p class="bg-msg" id="bg-lm" role="status"></p><div id="bg-prev"></div></div>' +
      '<div class="bb-campo largo"><label for="bg-tit">Titolo</label><input id="bg-tit" required maxlength="300" value="' + v('titolo') + '"/></div>' +
      '<div class="bb-campo largo"><label for="bg-sot">Sottotitolo</label><input id="bg-sot" maxlength="300" value="' + v('sottotitolo') + '"/></div>' +
      '<div class="bb-campo largo"><label for="bg-aut">Autori (separati da punto e virgola)</label><input id="bg-aut" maxlength="600" value="' + esc((l.autori || []).join('; ')) + '" placeholder="Italo Calvino; …"/></div>' +
      '<div class="bb-campo"><label for="bg-edi">Editore</label><input id="bg-edi" maxlength="160" list="bg-edi-l" value="' + v('editore') + '"/><datalist id="bg-edi-l">' + Object.keys(BIBLIO.opzioni(S.libri).editori).map(function (e) { return '<option value="' + esc(e) + '"></option>'; }).join('') + '</datalist></div>' +
      '<div class="bb-campo"><label for="bg-anno">Anno di pubblicazione</label><input id="bg-anno" inputmode="numeric" maxlength="4" value="' + v('anno') + '"/></div>' +
      '<div class="bb-campo"><label for="bg-pag">Pagine</label><input id="bg-pag" inputmode="numeric" maxlength="5" value="' + v('pagine') + '"/></div>' +
      '<div class="bb-campo"><label for="bg-lin">Lingua</label><select id="bg-lin">' + [['', '—'], ['it', 'Italiano'], ['en', 'Inglese'], ['fr', 'Francese'], ['de', 'Tedesco'], ['es', 'Spagnolo'], ['la', 'Latino'], ['altro', 'Altra']].map(function (o) { return '<option value="' + o[0] + '"' + ((l.lingua || (n ? 'it' : '')) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
      '<div class="bb-campo largo"><label for="bg-gen">Generi o argomenti (separati da punto e virgola)</label><input id="bg-gen" maxlength="600" value="' + esc((l.generi || []).join('; ')) + '"/>' +
      '<p class="bg-aiuto">Tocca per aggiungere: ' + Object.keys(gen).sort().map(function (g) { return '<button type="button" class="bb-chip" data-gen="' + esc(g) + '">' + esc(g) + '</button>'; }).join(' ') + '</p></div>' +
      '<div class="bb-campo"><label for="bg-col">Scaffale / collocazione</label><input id="bg-col" maxlength="80" list="bg-col-l" value="' + v('collocazione') + '" placeholder="es. A2, Narrativa"/><datalist id="bg-col-l">' + Object.keys(coll).map(function (e) { return '<option value="' + esc(e) + '"></option>'; }).join('') + '</datalist></div>' +
      (n ? '<div class="bb-campo"><label for="bg-nc">Numero di copie</label><input id="bg-nc" type="number" min="1" max="50" value="1"/></div>' : '') +
      '<div class="bb-campo largo"><label for="bg-des">Di che cosa parla (si vede nel catalogo pubblico)</label><textarea id="bg-des" maxlength="4000">' + v('descrizione') + '</textarea></div>' +
      '<div class="bb-campo largo"><label for="bg-not">Note interne (non si vedono nel catalogo pubblico)</label><input id="bg-not" maxlength="1000" value="' + v('note') + '"/></div>' +
      '<input type="hidden" id="bg-copert" value="' + v('copertina') + '"/>' +
      '<div class="largo">' + (n ? '<p class="bg-check"><input type="checkbox" id="bg-seg" checked/><label for="bg-seg">Dopo il salvataggio, pronto per il libro successivo</label></p>' : '') +
      '<p class="bg-msg e" id="bg-le" role="alert"></p><button class="bb-btn" type="submit">' + (n ? 'Aggiungi al catalogo' : 'Salva le modifiche') + '</button></div></form>';
    S.isbnIniziale = null;
    var f = pan.querySelector('#bg-lf'), q = function (s) { return f.querySelector(s); };
    var lm = q('#bg-lm'), le = q('#bg-le');
    function anteprima(d) {
      q('#bg-prev').innerHTML = d && d.copertina ? '<div class="bg-anteprima"><img src="' + esc(d.copertina) + '" alt="Copertina trovata" referrerpolicy="no-referrer"/><span class="bg-aiuto">Dati da ' + esc(d.fonte) + ': controllateli prima di salvare.</span></div>' : '';
    }
    if (l.copertina) anteprima({ copertina: l.copertina, fonte: 'scheda salvata' });
    function riempi(d) {
      var set = function (id, val) { if (val !== undefined && val !== null && val !== '') q(id).value = val; };
      set('#bg-tit', d.titolo); set('#bg-sot', d.sottotitolo); set('#bg-aut', (d.autori || []).join('; ')); set('#bg-edi', d.editore);
      set('#bg-anno', d.anno); set('#bg-pag', d.pagine); if (d.lingua) q('#bg-lin').value = ['it', 'en', 'fr', 'de', 'es', 'la'].indexOf(d.lingua) >= 0 ? d.lingua : 'altro';
      if (d.generi && d.generi.length && !q('#bg-gen').value) q('#bg-gen').value = d.generi.join('; ');
      set('#bg-des', d.descrizione); q('#bg-copert').value = d.copertina || ''; anteprima(d);
    }
    function cerca() {
      var isbn = isbn13(q('#bg-isbn').value);
      if (!isbn) { lm.className = 'bg-msg e'; lm.textContent = 'Il codice ISBN non è valido: controllate le cifre (13 cifre che iniziano con 978 o 979, oppure 10).'; return; }
      q('#bg-isbn').value = isbn;
      var gia = S.libri.filter(function (x) { return x.isbn === isbn && x.id !== l.id; })[0];
      if (gia) {
        lm.className = 'bg-msg o'; lm.innerHTML = 'È già in catalogo: <b>' + esc(gia.titolo) + '</b> (' + gia.copieL.length + (gia.copieL.length === 1 ? ' copia' : ' copie') + '). <button type="button" class="bb-btn piccolo" id="bg-piu1">Aggiungi un\'altra copia</button>';
        lm.querySelector('#bg-piu1').addEventListener('click', function (e) {
          e.target.disabled = true;
          chiama('aggiungi_copia', { libro_id: gia.id }).then(function (r) { carica(function () { avviso('Aggiunta la copia ' + r.copia.inventario + ' di «' + gia.titolo + '». Scrivete il numero nella prima pagina.'); }); }).catch(function (er) { lm.textContent = messaggio(er); });
        });
        return;
      }
      lm.className = 'bg-msg o'; lm.textContent = 'Cerco i dati del libro…';
      var b = q('#bg-cerca'); b.disabled = true;
      cercaIsbn(isbn).then(function (d) {
        b.disabled = false;
        if (!d) { lm.className = 'bg-msg e'; lm.textContent = 'Nessun dato trovato per questo ISBN: compilate a mano titolo e autore.'; q('#bg-tit').focus(); return; }
        riempi(d); lm.className = 'bg-msg o'; lm.textContent = 'Trovato: «' + d.titolo + '». Controllate i campi, scegliete i generi e lo scaffale, poi salvate.';
        q('#bg-col').focus();
      }).catch(function () { b.disabled = false; lm.className = 'bg-msg e'; lm.textContent = 'Ricerca non riuscita: compilate a mano.'; });
    }
    q('#bg-cerca').addEventListener('click', cerca);
    q('#bg-isbn').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); cerca(); } });
    var cam = q('#bg-cam'); if (cam) cam.addEventListener('click', function () { scansiona(function (v) { q('#bg-isbn').value = v; cerca(); }); });
    var ann = pan.querySelector('#bg-annulla'); if (ann) ann.addEventListener('click', function () { S.modifica = null; disegna(); });
    f.addEventListener('click', function (e) {
      var b = e.target.closest('[data-gen]'); if (!b) return;
      var g = q('#bg-gen'), att = g.value.split(';').map(function (x) { return x.trim(); }).filter(Boolean), val = b.getAttribute('data-gen');
      if (att.indexOf(val) < 0) att.push(val); else att.splice(att.indexOf(val), 1);
      g.value = att.join('; ');
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); le.textContent = '';
      var isbnV = q('#bg-isbn').value.trim();
      if (isbnV && !isbn13(isbnV)) { le.textContent = 'Il codice ISBN non è valido.'; return; }
      if (!q('#bg-tit').value.trim()) { le.textContent = 'Manca il titolo.'; q('#bg-tit').focus(); return; }
      var libro = {
        id: l.id, isbn: isbnV ? isbn13(isbnV) : null, titolo: q('#bg-tit').value, sottotitolo: q('#bg-sot').value, autori: q('#bg-aut').value.split(';'),
        editore: q('#bg-edi').value, anno: q('#bg-anno').value, pagine: q('#bg-pag').value, lingua: q('#bg-lin').value, generi: q('#bg-gen').value.split(';'),
        collocazione: q('#bg-col').value, descrizione: q('#bg-des').value, note: q('#bg-not').value, copertina: q('#bg-copert').value
      };
      var b = f.querySelector('[type=submit]'); b.disabled = true;
      var seg = q('#bg-seg') && q('#bg-seg').checked;
      chiama('salva_libro', { libro: libro, copie: n ? +(q('#bg-nc').value || 1) : undefined }).then(function (r) {
        S.modifica = null;
        if (!n || !seg) S.tab = 'catalogo';
        carica(function () {
          var lib = S.libroDa[r.id];
          avviso(n ? '«' + libro.titolo + '» è in catalogo. Numero di inventario da scrivere nella prima pagina: ' + (lib ? lib.inventari.join(', ') : '') + '.' : 'Modifiche salvate.');
          if (S.tab === 'nuovo') { var i = document.getElementById('bg-isbn'); if (i) i.focus(); }
        });
      }).catch(function (er) { b.disabled = false; le.textContent = messaggio(er); });
    });
    if (q('#bg-isbn').value && n && !l.id) cerca();
    else try { q(n ? '#bg-isbn' : '#bg-tit').focus(); } catch (x) {}
  }

  /* Lettori: chi ha che cosa, e lo storico */
  function lettori(pan) {
    var m = {};
    S.d.prestiti.forEach(function (p) {
      if (p.lettore === '(cancellato)') return;
      var k = norm(p.lettore), o = m[k] || (m[k] = { nome: p.lettore, classe: p.classe, tipo: p.tipo, aperti: 0, ritardi: 0, tot: 0, ultimo: '' });
      o.tot++; if (!p.restituito) { o.aperti++; if (p.giorni < 0) o.ritardi++; }
      if (p.prestato > o.ultimo) { o.ultimo = p.prestato; o.classe = p.classe || o.classe; }
    });
    var elenco = Object.keys(m).map(function (k) { return m[k]; });
    pan.innerHTML = '<div class="bg-riga"><h2>Lettori (' + elenco.length + ')</h2></div><p class="bg-aiuto">Per la riservatezza, ' + S.imp.conserva_mesi + ' mesi dopo la restituzione il nome sparisce dallo storico (si cambia in «Impostazioni»).</p>' +
      '<div class="bb-campo" style="max-width:380px;margin:.6rem 0"><label for="bg-lq">Cerca un lettore</label><input id="bg-lq" type="search" autocomplete="off"/></div><div id="bg-ll"></div>';
    function disegnaL() {
      var q = norm(pan.querySelector('#bg-lq').value);
      var r = elenco.filter(function (o) { return !q || norm(o.nome + ' ' + (o.classe || '')).indexOf(q) >= 0; })
        .sort(function (a, b) { return b.ritardi - a.ritardi || b.aperti - a.aperti || norm(a.nome).localeCompare(norm(b.nome), 'it'); });
      pan.querySelector('#bg-ll').innerHTML = r.length ? '<table class="bg-tabella"><thead><tr><th>Lettore</th><th>Ha ora</th><th>Letti in tutto</th><th>Ultimo prestito</th><th><span class="vh">Azioni</span></th></tr></thead><tbody>' + r.map(function (o) {
        return '<tr class="' + (o.ritardi ? 'rit' : '') + '"><td data-l="Lettore"><span class="t">' + esc(o.nome) + '</span>' + (o.classe ? ' <span class="p">(' + esc(o.classe) + ')</span>' : '') + '</td>' +
          '<td data-l="Ha ora">' + o.aperti + (o.ritardi ? ' <span class="bb-disp rit">' + o.ritardi + ' in ritardo</span>' : '') + '</td><td data-l="In tutto">' + o.tot + '</td><td data-l="Ultimo">' + gg(o.ultimo) + '</td>' +
          '<td class="az"><button type="button" class="bb-btn piccolo chiaro" data-lett="' + esc(o.nome) + '" aria-label="Storico di ' + esc(o.nome) + '">Storico</button></td></tr>';
      }).join('') + '</tbody></table>' : '<p class="bg-box">Nessun lettore' + (q ? ' con questo nome' : ' ancora') + '.</p>';
    }
    pan.querySelector('#bg-lq').addEventListener('input', disegnaL); disegnaL();
    pan.querySelector('#bg-ll').addEventListener('click', function (e) {
      var b = e.target.closest('[data-lett]'); if (!b) return;
      var nome = b.getAttribute('data-lett'), k = norm(nome);
      var ps = S.d.prestiti.filter(function (p) { return norm(p.lettore) === k; }).sort(function (a, c) { return c.prestato.localeCompare(a.prestato); });
      apriDialogo('<h2 id="bg-dlg-t">' + esc(nome) + '</h2><div id="bg-lp">' + righePrestiti(ps.filter(function (p) { return !p.restituito; }), 'Nessun libro in prestito ora.') + '</div><h3>Già restituiti</h3><ol class="bg-storico">' +
        ps.filter(function (p) { return p.restituito; }).map(function (p) { return '<li>' + esc(p.libro ? p.libro.titolo : '?') + ' · ' + gg(p.prestato) + ' → ' + gg(p.restituito) + '</li>'; }).join('') + '</ol><div class="fondo"><button class="bb-btn" type="button" data-chiudi>Chiudi</button></div>', function (c) {
        c.querySelector('#bg-lp').addEventListener('click', function (ev) {
          var r = ev.target.closest('[data-rest]'), n = ev.target.closest('[data-rinn]');
          if (r) { dlg.close(); restituisci(+r.getAttribute('data-rest')); }
          if (n) rinnova(+n.getAttribute('data-rinn'));
        });
      });
    });
  }

  /* Impostazioni e gestori */
  function impostazioni(pan) {
    var I = S.imp;
    pan.innerHTML = '<div class="bg-riga"><h2>Regole del prestito</h2></div><form id="bg-if" class="bg-form">' +
      '<div class="bb-campo"><label for="bg-i1">Durata del prestito (giorni)</label><input id="bg-i1" type="number" min="1" max="365" value="' + I.durata_giorni + '"/></div>' +
      '<div class="bb-campo"><label for="bg-i2">Libri al massimo per persona</label><input id="bg-i2" type="number" min="1" max="50" value="' + I.max_prestiti + '"/></div>' +
      '<div class="bb-campo"><label for="bg-i3">Avviso «in scadenza» (giorni prima)</label><input id="bg-i3" type="number" min="0" max="60" value="' + I.preavviso_giorni + '"/></div>' +
      '<div class="bb-campo"><label for="bg-i4">Il nome del lettore resta nello storico per (mesi)</label><input id="bg-i4" type="number" min="1" max="120" value="' + I.conserva_mesi + '"/></div>' +
      '<div class="largo"><p class="bg-aiuto">Chi ha un libro in ritardo o ha già raggiunto il massimo può avere un altro libro solo confermando una seconda volta.</p><p class="bg-msg e" role="alert"></p><button class="bb-btn" type="submit">Salva le regole</button></div></form>' +
      '<div class="bg-riga"><h2>Chi gestisce la biblioteca</h2></div><ul class="bg-copie">' + S.d.gestori.map(function (g) {
        return '<li><span><b>' + esc(g.nome || '') + '</b> · ' + esc(g.email) + (g.attivo ? '' : ' · <i>disattivato</i>') + '</span>' + (g.email === S.d.io.email ? '<span class="bg-aiuto">siete voi</span>' : '<button type="button" class="bb-btn piccolo chiaro" data-g="' + esc(g.email) + '" data-on="' + (!g.attivo) + '">' + (g.attivo ? 'Disattiva' : 'Riattiva') + '</button>') + '</li>';
      }).join('') + '</ul>' +
      '<form id="bg-gf" class="bg-form"><div class="bb-campo"><label for="bg-g1">E-mail istituzionale del collega</label><input id="bg-g1" type="email" required placeholder="nome.cognome@alberghierorieti.it"/></div><div class="bb-campo"><label for="bg-g2">Nome (facoltativo)</label><input id="bg-g2" maxlength="80"/></div>' +
      '<div class="largo"><p class="bg-aiuto">Il collega deve essere abilitato anche all\'Aula: è da lì che arriva il codice di accesso.</p><p class="bg-msg" role="status"></p><button class="bb-btn" type="submit">Aggiungi</button></div></form>';
    var f = pan.querySelector('#bg-if');
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var b = f.querySelector('button'); b.disabled = true;
      chiama('impostazioni', { durata_giorni: f.querySelector('#bg-i1').value, max_prestiti: f.querySelector('#bg-i2').value, preavviso_giorni: f.querySelector('#bg-i3').value, conserva_mesi: f.querySelector('#bg-i4').value })
        .then(function () { carica(function () { avviso('Regole salvate.'); }); }).catch(function (er) { b.disabled = false; f.querySelector('.bg-msg').textContent = messaggio(er); });
    });
    var g = pan.querySelector('#bg-gf');
    g.addEventListener('submit', function (e) {
      e.preventDefault(); var b = g.querySelector('button'), m = g.querySelector('.bg-msg'); b.disabled = true;
      chiama('gestore', { email: g.querySelector('#bg-g1').value, nome: g.querySelector('#bg-g2').value, attivo: true }).then(function (r) {
        carica(function () { avviso(r.aula ? 'Collega aggiunto: può entrare subito.' : 'Collega aggiunto. Non è ancora abilitato all\'Aula: finché l\'amministratore non lo abilita, il codice di accesso non gli arriva.'); });
      }).catch(function (er) { b.disabled = false; m.className = 'bg-msg e'; m.textContent = messaggio(er); });
    });
    pan.querySelector('.bg-copie').addEventListener('click', function (e) {
      var b = e.target.closest('[data-g]'); if (!b) return; b.disabled = true;
      chiama('gestore', { email: b.getAttribute('data-g'), attivo: b.getAttribute('data-on') === 'true' }).then(function () { carica(); }).catch(function (er) { b.disabled = false; avvisa(messaggio(er), 'Modifica non riuscita'); });
    });
  }

  /* CSV per Excel (separatore ; e BOM, come vuole Excel in italiano) */
  function csv(nome, righe) {
    var t = '﻿' + righe.map(function (r) { return r.map(function (c) { c = c == null ? '' : String(c); return /[;"\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(';'); }).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/csv;charset=utf-8' })); a.download = nome;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  window.BIBLIO_GESTIONE = { isbn13: isbn13, categorie: categorie };
  if (PROVA) { var s = document.createElement('script'); s.src = 'aula/biblioteca/prova.js'; s.onload = function () { carica(); }; document.head.appendChild(s); }
  else if (sessione()) carica(); else login();
})();
