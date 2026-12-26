/* CarCode Sync — pagina Novità: le note dell'ultima uscita Hybrid.
 *
 * Legge in background l'elenco delle uscite pubblicate nel canale ufficiale
 * di aggiornamento Hybrid (lo stesso letto da versioni-auto.js), sceglie
 * l'uscita pubblicata con il numero Hybrid più alto — bozze e anteprime
 * ignorate — e ne presenta le note in forma leggibile al posto della riserva.
 *
 * Se la lettura non riesce o i dati non superano le verifiche, non cambia
 * nulla: resta la riserva scritta nella pagina (le novità dell'ultima uscita
 * al momento della pubblicazione della pagina). Nessun errore mostrato.
 */
(function () {
  'use strict';

  var PROPRIETARIO = 'carlorelli97';
  var CANALE_HYBRID = 'CarCode-Hybrid-Updates';

  function esc(testo) {
    return String(testo)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Resa leggibile e prudente delle note pubblicate: solo titoli, elenchi,
     grassetto, codice in linea e paragrafi. Tutto il resto resta testo. */
  function inline(testo) {
    return esc(testo)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function rendiNote(md) {
    var righe = String(md || '').replace(/\r\n?/g, '\n').split('\n');
    var html = '';
    var inElenco = false;
    function chiudiElenco() {
      if (inElenco) { html += '</ul>'; inElenco = false; }
    }
    righe.forEach(function (riga) {
      var r = riga.replace(/\s+$/, '');
      var m;
      if ((m = /^###\s+(.*)$/.exec(r))) { chiudiElenco(); html += '<h4>' + inline(m[1]) + '</h4>'; }
      else if ((m = /^##\s+(.*)$/.exec(r))) { chiudiElenco(); html += '<h3>' + inline(m[1]) + '</h3>'; }
      else if ((m = /^#\s+(.*)$/.exec(r))) { chiudiElenco(); html += '<h3>' + inline(m[1]) + '</h3>'; }
      else if ((m = /^\s*[-*]\s+(.*)$/.exec(r))) {
        if (!inElenco) { html += '<ul>'; inElenco = true; }
        html += '<li>' + inline(m[1]) + '</li>';
      }
      else if (!r.trim()) { chiudiElenco(); }
      else { chiudiElenco(); html += '<p>' + inline(r) + '</p>'; }
    });
    chiudiElenco();
    return html;
  }

  function avvia() {
    var contenitore = document.getElementById('novita-note');
    if (!contenitore) return;
    fetch('https://api.github.com/repos/' + PROPRIETARIO + '/' + CANALE_HYBRID + '/releases?per_page=50',
      { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('canale non raggiungibile');
        return r.json();
      })
      .then(function (uscite) {
        if (!Array.isArray(uscite)) return;
        var scelta = null;
        uscite.forEach(function (u) {
          if (!u || u.draft || u.prerelease || typeof u.tag_name !== 'string') return;
          var mt = /-hybrid\.(\d+)$/.exec(u.tag_name);
          if (!mt) return;
          var n = parseInt(mt[1], 10);
          if (typeof u.body !== 'string' || !u.body.trim()) return;
          if (!scelta || n > scelta.n) scelta = { n: n, corpo: u.body };
        });
        if (!scelta) return;
        var html = rendiNote(scelta.corpo);
        if (!html) return;
        contenitore.innerHTML = html;
        document.querySelectorAll('[data-novita-num]').forEach(function (el) {
          el.textContent = String(scelta.n);
        });
      })
      .catch(function () { /* resta la riserva scritta */ });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', avvia);
  } else {
    avvia();
  }
})();
