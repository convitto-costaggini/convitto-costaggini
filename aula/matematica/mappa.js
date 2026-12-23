/* AULA · Matematica · la stampa nelle tappe (vedi matematica.css). Non salva niente.
   - «Stampa la mappa» stampa solo la mappa (classe mp-stampa su <html> durante la stampa);
   - la scheda «Ad alta leggibilità» (#sc-dsa): carattere ad alta leggibilità, testo grande, più spazio
     fra lettere e righe, più spazio per scrivere. Parte già spuntata se su questo dispositivo sono accesi
     il carattere ad alta leggibilità, il testo più grande o lo spazio in più del pannello «Leggi a modo tuo». */
(function () {
  'use strict';
  var doc = document.documentElement;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.mp-stampa'); if (!b) return;
    doc.classList.add('mp-stampa'); window.print();
  });
  window.addEventListener('afterprint', function () { doc.classList.remove('mp-stampa'); });

  /* la scheda: dopo «Prepara la scheda» il foglio prende lo stile ad alta leggibilità, se scelto */
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#sc-crea')) return;
    setTimeout(function () {
      var o = document.getElementById('sc-out'), c = document.getElementById('sc-dsa'); if (!o || !c) return;
      o.classList.toggle('sc-grande', c.checked); o.classList.toggle('vf-grande', c.checked);
    }, 0);
  });
  function spunta() {
    var c = document.getElementById('sc-dsa'); if (!c || c.dataset.visto) return;
    c.dataset.visto = '1';
    if (/(^| )sup-(car|sp|z[123])( |$)/.test(doc.className)) c.checked = true;
  }
  if (document.readyState === 'complete') spunta(); else window.addEventListener('load', function () { setTimeout(spunta, 0); });
})();
