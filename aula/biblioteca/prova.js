/* Solo per le prove in locale (http://localhost/aula/biblioteca/?prova): finta funzione "biblioteca" in memoria.
   Non viene mai caricato sul sito vero (gestione.js lo chiede solo su localhost con ?prova). Dati inventati. */
(function () {
  'use strict';
  var oggi = new Date().toISOString().slice(0, 10);
  var piu = function (g) { return new Date(Date.now() + g * 86400000).toISOString().slice(0, 10); };
  var id = 100, io = { email: 'prova.educatore@alberghierorieti.it', nome: 'Prova Educatore' };
  var imp = { durata_giorni: 30, max_prestiti: 3, preavviso_giorni: 3, conserva_mesi: 12 };
  var libri = [
    { id: 1, isbn: '9788804668237', titolo: 'Il barone rampante', autori: ['Italo Calvino'], editore: 'Mondadori', anno: 2016, pagine: 288, lingua: 'it', generi: ['Narrativa', 'Classici'], collocazione: 'A1', descrizione: 'Cosimo sale su un albero a dodici anni e non scende più.', creato: '2026-12-01' },
    { id: 2, isbn: '9788806219352', titolo: 'Le città invisibili', autori: ['Italo Calvino'], editore: 'Einaudi', anno: 1972, lingua: 'it', generi: ['Narrativa', 'Classici'], collocazione: 'A1', creato: '2026-12-01' },
    { id: 3, isbn: '9788817157513', titolo: 'Di madre in figlia', autori: ['Concita De Gregorio'], editore: 'Feltrinelli', anno: 2019, lingua: 'it', generi: ['Narrativa'], collocazione: 'A2', creato: '2026-12-02' },
    { id: 4, isbn: '9788830448209', titolo: "L'uomo dagli occhi tristi", autori: ['Piergiorgio Pulixi'], editore: 'Rizzoli', anno: 2021, lingua: 'it', generi: ['Giallo'], collocazione: 'B1', creato: '2026-12-02' },
    { id: 5, isbn: null, titolo: 'Il cucchiaio d\'argento', autori: [], editore: 'Editoriale Domus', anno: 1997, lingua: 'it', generi: ['Cucina', 'Consultazione'], collocazione: 'C3', creato: '2026-12-03' },
    { id: 6, isbn: '9780141439518', titolo: 'Pride and Prejudice', autori: ['Jane Austen'], editore: 'Penguin', anno: 2003, lingua: 'en', generi: ['Classici', 'Lingue'], collocazione: 'L1', creato: '2026-12-03' }
  ];
  var copie = [
    { id: 11, libro_id: 1, inventario: 'B0001', stato: 'attiva' }, { id: 12, libro_id: 1, inventario: 'B0002', stato: 'attiva' },
    { id: 13, libro_id: 2, inventario: 'B0003', stato: 'attiva' }, { id: 14, libro_id: 3, inventario: 'B0004', stato: 'attiva' },
    { id: 15, libro_id: 4, inventario: 'B0005', stato: 'attiva' }, { id: 16, libro_id: 5, inventario: 'B0006', stato: 'attiva' },
    { id: 17, libro_id: 6, inventario: 'B0007', stato: 'attiva' }
  ];
  var prestiti = [
    { id: 21, copia_id: 11, lettore: 'Mario Rossi', tipo: 'convittore', classe: '3B', prestato: piu(-40), scadenza: piu(-10), restituito: null, rinnovi: 0 },
    { id: 22, copia_id: 15, lettore: 'Giulia Bianchi', tipo: 'convittore', classe: '2A', prestato: piu(-28), scadenza: piu(2), restituito: null, rinnovi: 0 },
    { id: 23, copia_id: 13, lettore: 'Mario Rossi', tipo: 'convittore', classe: '3B', prestato: piu(-90), scadenza: piu(-60), restituito: piu(-62), rinnovi: 0 }
  ];
  var gestori = [{ email: io.email, nome: io.nome, attivo: true }];
  var errore = function (e, stato, dati) { var x = new Error(e); x.stato = stato || 400; x.dati = Object.assign({ ok: false, errore: e }, dati || {}); return Promise.reject(x); };
  var copia = function (v) { return JSON.parse(JSON.stringify(v)); };
  var prossimo = function () { var m = 0; copie.forEach(function (c) { var n = parseInt(c.inventario.replace(/\D/g, ''), 10); if (n > m) m = n; }); return 'B' + String(m + 1).padStart(4, '0'); };
  window.BIBLIO_PROVA = function (c) {
    return new Promise(function (r) { setTimeout(r, 120); }).then(function () {
      switch (c.azione) {
        case 'cerca_isbn': return { ok: true, dati: c.isbn === '9788869183157' ? { isbn: c.isbn, titolo: 'Harry Potter e la Pietra Filosofale', sottotitolo: '', autori: ['J. K. Rowling'], editore: 'Salani', anno: 2023, pagine: 246, lingua: 'it', categorie: ['Juvenile Fiction / Fantasy & Magic'], descrizione: '', copertina: '', fonte: 'catalogo SBN (prova)' } : null };
        case 'dati': return { ok: true, oggi: oggi, io: io, impostazioni: copia(imp), libri: copia(libri), copie: copia(copie), prestiti: copia(prestiti), gestori: copia(gestori) };
        case 'salva_libro': {
          var l = c.libro, isbn = l.isbn || null;
          var d = isbn && libri.filter(function (x) { return x.isbn === isbn && x.id !== l.id; })[0];
          if (d) return errore('doppione', 409, { titolo: d.titolo });
          var riga = { isbn: isbn, titolo: l.titolo.trim(), sottotitolo: l.sottotitolo || null, autori: l.autori.map(function (a) { return a.trim(); }).filter(Boolean), editore: l.editore || null, anno: +l.anno || null, pagine: +l.pagine || null, lingua: l.lingua || null, generi: l.generi.map(function (a) { return a.trim(); }).filter(Boolean), collocazione: l.collocazione || null, descrizione: l.descrizione || null, note: l.note || null, copertina: l.copertina || null };
          if (l.id) { Object.assign(libri.filter(function (x) { return x.id === l.id; })[0], riga); return { ok: true, id: l.id }; }
          riga.id = ++id; riga.creato = new Date().toISOString(); libri.push(riga);
          for (var i = 0; i < (c.copie || 1); i++) copie.push({ id: ++id, libro_id: riga.id, inventario: prossimo(), stato: 'attiva' });
          return { ok: true, id: riga.id };
        }
        case 'elimina_libro': libri = libri.filter(function (x) { return x.id !== c.id; }); return { ok: true };
        case 'aggiungi_copia': { var n = { id: ++id, libro_id: c.libro_id, inventario: prossimo(), stato: 'attiva' }; copie.push(n); return { ok: true, copia: n }; }
        case 'stato_copia': copie.filter(function (x) { return x.id === c.id; })[0].stato = c.stato; return { ok: true };
        case 'presta': {
          var suoi = prestiti.filter(function (p) { return !p.restituito && p.lettore.toLowerCase() === c.lettore.trim().toLowerCase(); });
          var rit = suoi.filter(function (p) { return p.scadenza < oggi; }).length;
          if (!c.forza && (suoi.length >= imp.max_prestiti || rit)) return errore('limite', 409, { aperti: suoi.length, ritardi: rit, max: imp.max_prestiti });
          if (!c.lettore.trim()) return errore('lettore');
          var p = { id: ++id, copia_id: c.copia_id, lettore: c.lettore.trim(), tipo: c.tipo, classe: c.classe || null, prestato: oggi, scadenza: c.scadenza, restituito: null, rinnovi: 0, note: c.note };
          prestiti.push(p); return { ok: true, prestito: p };
        }
        case 'restituisci': prestiti.filter(function (p) { return p.id === c.id; })[0].restituito = oggi; return { ok: true };
        case 'rinnova': { var q = prestiti.filter(function (p) { return p.id === c.id; })[0]; q.scadenza = c.scadenza; q.rinnovi++; return { ok: true, scadenza: c.scadenza }; }
        case 'impostazioni': imp = { durata_giorni: +c.durata_giorni, max_prestiti: +c.max_prestiti, preavviso_giorni: +c.preavviso_giorni, conserva_mesi: +c.conserva_mesi }; return { ok: true };
        case 'gestore': { var g = gestori.filter(function (x) { return x.email === c.email; })[0]; if (g) g.attivo = c.attivo; else gestori.push({ email: c.email, nome: c.nome || c.email, attivo: true }); return { ok: true, aula: false }; }
      }
      return errore('azione');
    });
  };
})();
