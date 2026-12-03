/* Biblioteca del Convitto: ricerca e filtri del catalogo.
   Usato da catalogo-libri.html (pubblico) e da aula/biblioteca/ (personale).
   BIBLIO.catalogo(box, libri, opzioni) disegna filtri + elenco; libri = [{id, titolo, autori[], anno, editore,
   generi[], lingua, collocazione, isbn, descrizione, copie, disponibili, ritardi?}].
   opzioni: { personale: bool, url: bool (stato dei filtri nell'indirizzo), azioni: fn(libro) -> html, dopo: fn(box) }
   Nessuna immagine esterna: le copertine sono disegnate qui, così chi guarda il catalogo non manda nulla a terzi. */
window.BIBLIO = (function () {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); };
  /* "Italo Calvino" -> "Calvino Italo"; "Calvino, Italo" resta così */
  function chiaveAutore(a) {
    a = String(a || '').trim();
    if (a.indexOf(',') > 0) return norm(a);
    var p = a.split(/\s+/); if (p.length < 2) return norm(a);
    var part = ['de', 'di', 'da', 'del', 'della', 'dal', 'van', 'von', 'la', 'le', 'lo', "d'"];
    var i = p.length - 1; while (i > 1 && part.indexOf(p[i - 1].toLowerCase()) >= 0) i--;
    return norm(p.slice(i).join(' ') + ' ' + p.slice(0, i).join(' '));
  }
  var LINGUE = { it: 'Italiano', en: 'Inglese', fr: 'Francese', de: 'Tedesco', es: 'Spagnolo', pt: 'Portoghese', la: 'Latino', ru: 'Russo', zh: 'Cinese', ar: 'Arabo', ja: 'Giapponese', ro: 'Romeno', sq: 'Albanese', uk: 'Ucraino', pl: 'Polacco', nl: 'Olandese', el: 'Greco' };
  var lingua = function (c) { return c ? (LINGUE[String(c).toLowerCase()] || c) : ''; };

  function conta(libri, fn) {
    var m = {};
    libri.forEach(function (l) { [].concat(fn(l) || []).forEach(function (v) { if (v === '' || v == null) return; var k = String(v); m[k] = (m[k] || 0) + 1; }); });
    return m;
  }
  function opzioni(libri) {
    var anni = libri.map(function (l) { return l.anno; }).filter(Boolean);
    return {
      autori: conta(libri, function (l) { return l.autori; }),
      editori: conta(libri, function (l) { return l.editore; }),
      generi: conta(libri, function (l) { return l.generi; }),
      lingue: conta(libri, function (l) { return l.lingua; }),
      collocazioni: conta(libri, function (l) { return l.collocazione; }),
      min: anni.length ? Math.min.apply(null, anni) : null, max: anni.length ? Math.max.apply(null, anni) : null
    };
  }
  function testoRicerca(l) {
    if (!l._t) l._t = norm([l.titolo, l.sottotitolo, (l.autori || []).join(' '), l.editore, (l.generi || []).join(' '), l.isbn, l.collocazione, l.descrizione, (l.inventari || []).join(' ')].join(' | '));
    return l._t;
  }
  function filtra(libri, f) {
    var parole = norm(f.q).split(' ').filter(Boolean);
    var da = parseInt(f.da, 10), a = parseInt(f.a, 10);
    var r = libri.filter(function (l) {
      if (parole.length) { var t = testoRicerca(l); for (var i = 0; i < parole.length; i++) if (t.indexOf(parole[i]) < 0 && !(parole[i].length >= 4 && t.indexOf(parole[i].slice(0, -1)) >= 0)) return false; }
      if (f.autore && (l.autori || []).indexOf(f.autore) < 0) return false;
      if (f.editore && l.editore !== f.editore) return false;
      if (f.genere && (l.generi || []).indexOf(f.genere) < 0) return false;
      if (f.lingua && l.lingua !== f.lingua) return false;
      if (f.collocazione && l.collocazione !== f.collocazione) return false;
      if (da && !(l.anno >= da)) return false;
      if (a && !(l.anno <= a)) return false;
      if (f.stato === 'disponibili' && !(l.disponibili > 0)) return false;
      if (f.stato === 'in-prestito' && !(l.disponibili < l.copie)) return false;
      if (f.stato === 'ritardo' && !(l.ritardi > 0)) return false;
      return true;
    });
    var ord = f.ordine || 'titolo';
    var cmp = {
      titolo: function (x, y) { return norm(x.titolo).localeCompare(norm(y.titolo), 'it'); },
      autore: function (x, y) { return chiaveAutore((x.autori || [])[0]).localeCompare(chiaveAutore((y.autori || [])[0]), 'it') || cmp.titolo(x, y); },
      'anno-desc': function (x, y) { return (y.anno || 0) - (x.anno || 0) || cmp.titolo(x, y); },
      'anno-asc': function (x, y) { return (x.anno || 9999) - (y.anno || 9999) || cmp.titolo(x, y); },
      recenti: function (x, y) { return String(y.creato || '').localeCompare(String(x.creato || '')) || cmp.titolo(x, y); }
    };
    return r.sort(cmp[ord] || cmp.titolo);
  }

  /* copertina disegnata: colore dal titolo, iniziali dell'autore */
  var COLORI = ['#2C3E2D', '#3D5C3E', '#5b3a29', '#6b2d2d', '#1f3a5a', '#4a3b66', '#7a5a12', '#2f5458', '#5a4632', '#3b4a2a'];
  function copertina(l) {
    var h = 0, t = String(l.titolo || ''); for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0;
    var aut = (l.autori || [])[0] || '';
    return '<div class="bb-cop" aria-hidden="true" style="background:' + COLORI[h % COLORI.length] + '"><span class="bb-cop-t">' + esc(t.length > 60 ? t.slice(0, 57) + '…' : t) + '</span><span class="bb-cop-a">' + esc(aut) + '</span></div>';
  }
  function disponibilita(l) {
    if (!l.copie) return '<span class="bb-disp no">Non disponibile</span>';
    var testo = l.disponibili > 0 ? (l.copie > 1 ? 'Disponibile · ' + l.disponibili + ' su ' + l.copie : 'Disponibile') : 'In prestito';
    var s = '<span class="bb-disp ' + (l.disponibili > 0 ? 'si' : 'no') + '">' + testo + '</span>';
    if (l.ritardi) s += ' <span class="bb-disp rit">' + l.ritardi + ' in ritardo</span>';
    return s;
  }
  function scheda(l, o) {
    var meta = [l.anno, l.editore, l.pagine ? l.pagine + ' pagine' : '', lingua(l.lingua)].filter(Boolean).map(esc).join(' · ');
    var aut = (l.autori || []).map(function (a) { return '<button type="button" class="bb-link" data-f="autore" data-v="' + esc(a) + '" aria-label="Tutti i libri di ' + esc(a) + '">' + esc(a) + '</button>'; }).join(', ');
    var gen = (l.generi || []).map(function (g) { return '<button type="button" class="bb-chip" data-f="genere" data-v="' + esc(g) + '" aria-label="Filtra per genere: ' + esc(g) + '">' + esc(g) + '</button>'; }).join('');
    var det = l.descrizione ? '<details class="bb-det"><summary>Di che cosa parla</summary><p>' + esc(l.descrizione) + '</p></details>' : '';
    return '<li class="bb-libro" data-id="' + esc(l.id) + '">' + copertina(l) +
      '<div class="bb-corpo"><h3 class="bb-tit">' + esc(l.titolo) + (l.sottotitolo ? ' <span class="bb-sotto">' + esc(l.sottotitolo) + '</span>' : '') + '</h3>' +
      (aut ? '<p class="bb-aut">' + aut + '</p>' : '') +
      (meta ? '<p class="bb-meta">' + meta + '</p>' : '') +
      (gen ? '<p class="bb-gen">' + gen + '</p>' : '') +
      '<p class="bb-stato">' + disponibilita(l) + (l.collocazione ? ' <span class="bb-coll">Scaffale: ' + esc(l.collocazione) + '</span>' : '') + (o.personale && l.isbn ? ' <span class="bb-coll">ISBN ' + esc(l.isbn) + '</span>' : '') + '</p>' +
      det + (o.azioni ? '<div class="bb-azioni">' + o.azioni(l) + '</div>' : '') + '</div></li>';
  }

  function select(id, etichetta, mappa, val, ordina, vuota) {
    var chiavi = Object.keys(mappa).sort(ordina || function (a, b) { return norm(a).localeCompare(norm(b), 'it'); });
    return '<div class="bb-campo"><label for="' + id + '">' + etichetta + '</label><select id="' + id + '" data-k="' + id.replace('bb-', '') + '"><option value="">' + (vuota || 'Tutti') + '</option>' +
      chiavi.map(function (k) { return '<option value="' + esc(k) + '"' + (k === val ? ' selected' : '') + '>' + esc(id === 'bb-lingua' ? lingua(k) : k) + ' (' + mappa[k] + ')</option>'; }).join('') + '</select></div>';
  }

  var CHIAVI = ['q', 'autore', 'editore', 'genere', 'lingua', 'collocazione', 'da', 'a', 'stato', 'ordine'];
  function daUrl() {
    var f = {}, p = new URLSearchParams(location.search);
    CHIAVI.forEach(function (k) { if (p.get(k)) f[k] = p.get(k); });
    return f;
  }
  function inUrl(f) {
    var p = new URLSearchParams();
    CHIAVI.forEach(function (k) { if (f[k]) p.set(k, f[k]); });
    var s = p.toString();
    try { history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash); } catch (e) {}
  }

  function catalogo(box, libri, o) {
    o = o || {};
    var f = o.filtri || (o.url ? daUrl() : {});
    var PAG = 40, mostrati = PAG;
    var op = opzioni(libri);
    var anniOpz = '';
    if (op.min) for (var y = op.max; y >= op.min; y--) anniOpz += '<option value="' + y + '">' + y + '</option>';
    box.innerHTML =
      '<form class="bb-filtri" role="search" aria-label="Cerca nel catalogo" onsubmit="return false">' +
      '<div class="bb-campo bb-q"><label for="bb-q">Cerca titolo, autore, argomento, ISBN</label><input id="bb-q" data-k="q" type="search" autocomplete="off" placeholder="Per esempio: Calvino, giallo, cucina…" value="' + esc(f.q || '') + '"/></div>' +
      select('bb-autore', 'Autore', op.autori, f.autore, function (a, b) { return chiaveAutore(a).localeCompare(chiaveAutore(b), 'it'); }) +
      select('bb-genere', 'Genere o argomento', op.generi, f.genere) +
      '<div class="bb-campo bb-anni"><span class="bb-lab" id="bb-anni-l">Anno di pubblicazione</span><div class="bb-due" role="group" aria-labelledby="bb-anni-l">' +
      '<label class="vh" for="bb-da">Dal</label><select id="bb-da" data-k="da"><option value="">dal…</option>' + anniOpz + '</select>' +
      '<label class="vh" for="bb-a">Al</label><select id="bb-a" data-k="a"><option value="">al…</option>' + anniOpz + '</select></div></div>' +
      select('bb-editore', 'Editore', op.editori, f.editore) +
      select('bb-lingua', 'Lingua', op.lingue, f.lingua, null, 'Tutte') +
      select('bb-collocazione', 'Scaffale', op.collocazioni, f.collocazione) +
      '<div class="bb-campo"><label for="bb-stato">Disponibilità</label><select id="bb-stato" data-k="stato"><option value="">Tutti i libri</option><option value="disponibili">Solo disponibili ora</option><option value="in-prestito">In prestito</option>' + (o.personale ? '<option value="ritardo">Con prestiti in ritardo</option>' : '') + '</select></div>' +
      '<div class="bb-campo"><label for="bb-ordine">Ordina per</label><select id="bb-ordine" data-k="ordine"><option value="titolo">Titolo (A-Z)</option><option value="autore">Autore (cognome)</option><option value="anno-desc">Anno, dal più recente</option><option value="anno-asc">Anno, dal più vecchio</option>' + (o.personale ? '<option value="recenti">Ultimi catalogati</option>' : '') + '</select></div>' +
      '<div class="bb-campo bb-az"><button type="button" class="bb-btn chiaro" id="bb-azzera">Togli i filtri</button></div>' +
      '</form><p class="bb-conto" id="bb-conto" aria-live="polite"></p><ul class="bb-elenco" id="bb-elenco"></ul>' +
      '<p class="bb-altro-p"><button type="button" class="bb-btn chiaro" id="bb-altro" hidden>Mostra altri libri</button></p>';
    ['da', 'a', 'stato', 'ordine'].forEach(function (k) { var s = box.querySelector('#bb-' + k); if (f[k]) s.value = f[k]; });

    var elenco = box.querySelector('#bb-elenco'), contoEl = box.querySelector('#bb-conto'), altro = box.querySelector('#bb-altro');
    function disegna() {
      var r = filtra(libri, f);
      var attivi = CHIAVI.filter(function (k) { return k !== 'ordine' && f[k]; }).length;
      contoEl.textContent = !libri.length ? 'Il catalogo è ancora vuoto.' :
        r.length === 0 ? 'Nessun libro corrisponde alla ricerca.' :
        (r.length === 1 ? '1 libro' + (attivi ? ' trovato' : ' in catalogo') : r.length + ' libri' + (attivi ? ' trovati' : ' in catalogo')) + (f.autore ? ' di ' + f.autore : '') + '.';
      elenco.innerHTML = r.slice(0, mostrati).map(function (l) { return scheda(l, o); }).join('');
      altro.hidden = r.length <= mostrati;
      if (o.url) inUrl(f);
      if (o.dopo) o.dopo(box, r);
    }
    var timer;
    box.querySelector('.bb-filtri').addEventListener('input', function (e) {
      var k = e.target.getAttribute('data-k'); if (!k) return;
      f[k] = e.target.value; mostrati = PAG;
      clearTimeout(timer); timer = setTimeout(disegna, k === 'q' ? 180 : 0);
    });
    box.querySelector('#bb-azzera').addEventListener('click', function () {
      Object.keys(f).forEach(function (k) { if (k !== 'ordine') delete f[k]; }); mostrati = PAG;
      box.querySelectorAll('.bb-filtri [data-k]').forEach(function (el) { if (el.getAttribute('data-k') !== 'ordine') el.value = ''; });
      disegna();
    });
    altro.addEventListener('click', function () { mostrati += PAG; disegna(); });
    elenco.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]'); if (!b) return;
      var k = b.getAttribute('data-f'), v = b.getAttribute('data-v');
      f[k] = v; var s = box.querySelector('#bb-' + k); if (s) s.value = v; mostrati = PAG;
      disegna(); try { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) {}
    });
    disegna();
    return { aggiorna: function (nuovi) { libri = nuovi; catalogo(box, libri, Object.assign({}, o, { filtri: f })); }, filtri: function () { return f; } };
  }

  return { esc: esc, norm: norm, chiaveAutore: chiaveAutore, filtra: filtra, opzioni: opzioni, catalogo: catalogo, lingua: lingua, copertina: copertina };
})();
