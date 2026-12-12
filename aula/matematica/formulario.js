/* Aula · Matematica · il formulario.
   Cerca, mostra una parte, «il mio formulario» (le spunte restano solo nel dispositivo),
   stampa quello che si vede, tavola pitagorica da toccare. Non invia e non salva altro. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var CH = 'mate-formulario', mio = {};
  try { mio = JSON.parse(localStorage.getItem(CH) || '{}') || {}; } catch (e) {}
  function salva() { try { localStorage.setItem(CH, JSON.stringify(mio)); } catch (e) {} }
  var carte = Array.prototype.slice.call(document.querySelectorAll('.fo-card'));
  function norma(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  var testi = carte.map(function (c) { return norma(c.textContent); });

  /* le spunte */
  Array.prototype.forEach.call(document.querySelectorAll('[data-mio]'), function (x) {
    x.checked = !!mio[x.dataset.mio];
    x.addEventListener('change', function () { if (this.checked) mio[this.dataset.mio] = 1; else delete mio[this.dataset.mio]; salva(); conta(); if (scelta() === 'mio') filtra(); });
  });
  function conta() { $('fo-n-mio').textContent = Object.keys(mio).length; }
  function scelta() { var r = document.querySelector('input[name="fo-b"]:checked'); return r ? r.value : ''; }

  /* cerca e mostra */
  function filtra() {
    var q = norma($('fo-q').value.trim()), b = scelta(), n = 0;
    carte.forEach(function (c, i) {
      var blocco = c.closest('.fo-blocco').dataset.b, chiave = c.id.replace(/^f-/, '');
      var si = (!q || q.split(/\s+/).every(function (p) { return testi[i].indexOf(p) >= 0; })) &&
        (!b || (b === 'mio' ? !!mio[chiave] : blocco === b));
      c.hidden = !si; if (si) n++;
    });
    Array.prototype.forEach.call(document.querySelectorAll('.fo-tappa'), function (t) { t.hidden = !t.querySelector('.fo-card:not([hidden])'); });
    Array.prototype.forEach.call(document.querySelectorAll('.fo-blocco'), function (s) { s.hidden = !s.querySelector('.fo-card:not([hidden])'); });
    var e = $('fo-esito');
    if (!q && !b) e.textContent = '';
    else if (!n) e.textContent = b === 'mio' && !q ? 'Il tuo formulario è vuoto: spunta «Nel mio formulario» sotto le regole che ti servono.' : 'Nessuna regola trovata. Prova con un\'altra parola.';
    else e.textContent = 'Regole mostrate: ' + n + '.';
  }
  $('fo-q').addEventListener('input', filtra);
  Array.prototype.forEach.call(document.querySelectorAll('input[name="fo-b"]'), function (r) { r.addEventListener('change', filtra); });

  /* stampa: quello che si vede, con o senza carattere grande */
  $('fo-stampa').addEventListener('click', function () {
    document.documentElement.classList.toggle('fo-stampa-grande', $('fo-grande').checked);
    window.print();
  });
  /* scrittura grande alla LIM */
  $('mt-lim').addEventListener('click', function () {
    var on = this.getAttribute('aria-pressed') !== 'true';
    this.setAttribute('aria-pressed', on ? 'true' : 'false');
    $('main').classList.toggle('fz-grande', on);
  });

  /* tavola pitagorica */
  var tav = document.querySelector('.fo-tp'), out = $('fo-tp-conto'), leggi = $('fo-tp-leggi');
  if (tav) {
    tav.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-r]'); if (!b) return;
      var r = +b.dataset.r, c = +b.dataset.c;
      Array.prototype.forEach.call(tav.querySelectorAll('.on,.croce'), function (x) { x.classList.remove('on', 'croce'); });
      Array.prototype.forEach.call(tav.rows, function (row, i) {
        Array.prototype.forEach.call(row.cells, function (cell, j) { if ((i === r && j <= c) || (j === c && i <= r)) cell.classList.add('croce'); });
      });
      b.parentElement.classList.add('on');
      out.textContent = r + ' × ' + c + ' = ' + r * c;
      out.setAttribute('data-parla', r + ' per ' + c + ' fa ' + r * c);
      leggi.hidden = !window.speechSynthesis;
    });
    leggi.addEventListener('click', function () { if (window.VOCE) VOCE.leggi(out, null); });
  }

  /* arrivando da una tappa (#t-monomi) la sezione è già lì; da un link #f-… si apre il blocco giusto */
  conta(); filtra();
})();
