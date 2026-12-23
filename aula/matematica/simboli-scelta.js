/* AULA · Matematica · la pagina «I miei simboli»: per ogni parola si sceglie il simbolo, oppure nessuno.
   Le scelte vanno in SIMBOLI (localStorage «aula-simboli», solo su questo dispositivo). */
(function () {
  'use strict';
  var S = window.SIMBOLI; if (!S) return;
  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function disegna() {
    $('cs-elenco').innerHTML = S.PAROLE.map(function (p) {
      var k = p[0], sc = S.scelta(k);
      var opz = p[3].map(function (o, i) {
        var id = 'cs-' + k + '-' + i;
        return '<span class="cs-opz"><input type="radio" name="cs-' + k + '" id="' + id + '" value="' + i + '"' + (sc === i ? ' checked' : '') + '/>' +
          '<label for="' + id + '"><img src="' + S.DIR + o[0] + '.png" alt="" width="72" height="72" loading="lazy"/><span>' + esc(o[1]) + '</span></label></span>';
      }).join('');
      var idn = 'cs-' + k + '-n';
      opz += '<span class="cs-opz"><input type="radio" name="cs-' + k + '" id="' + idn + '" value="-1"' + (sc === -1 ? ' checked' : '') + '/>' +
        '<label for="' + idn + '"><span class="cs-nessuno" aria-hidden="true">—</span><span>nessun simbolo</span></label></span>';
      return '<fieldset class="cs-parola"><legend>' + esc(p[1]) + '</legend><div class="cs-opzioni">' + opz + '</div></fieldset>';
    }).join('');
    $('cs-link').value = location.origin + '/aula/matematica/#cs=' + S.codice();
  }
  $('cs-elenco').addEventListener('change', function (e) {
    var r = e.target; if (r.type !== 'radio') return;
    S.scegli(r.name.slice(3), +r.value); $('cs-link').value = location.origin + '/aula/matematica/#cs=' + S.codice();
  });
  $('cs-tutti1').addEventListener('click', function () { S.tutti(0); disegna(); $('cs-fb').className = 'fz-fb si'; $('cs-fb').textContent = 'Fatto: per ogni parola il primo simbolo.'; });
  $('cs-nessuno').addEventListener('click', function () { S.tutti(-1); disegna(); $('cs-fb').className = 'fz-fb si'; $('cs-fb').textContent = 'Fatto: nessun simbolo.'; });
  $('cs-copia').addEventListener('click', function () {
    var t = $('cs-link').value, fb = $('cs-fb');
    function ok() { fb.className = 'fz-fb si'; fb.textContent = 'Collegamento copiato.'; }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () { $('cs-link').select(); });
    else { $('cs-link').select(); try { document.execCommand('copy'); ok(); } catch (e) {} }
  });
  $('cs-fonte-fissa').innerHTML = S.FONTE + ' I file sono quelli originali, non modificati. Uso senza scopo di lucro.';
  disegna();
})();
