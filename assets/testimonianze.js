/* Le parole dei clienti — idea 42 (Carlo, 2026-12-26).
   Qui dentro vanno SOLO frasi vere di clienti veri, pubblicate col loro
   permesso scritto. Finche' l'elenco e' vuoto, sul sito non compare nulla:
   nessuna frase inventata, mai. Per aggiungerne una: una voce con
   testo, nome (o azienda) e permesso:true. */
window.CARCODE_TESTIMONIANZE = [
];
(function () {
  var voci = (window.CARCODE_TESTIMONIANZE || []).filter(function (v) { return v && v.permesso === true && v.testo; });
  if (!voci.length) return;
  var main = document.querySelector('main');
  if (!main) return;
  var sec = document.createElement('section');
  sec.className = 'section band';
  sec.setAttribute('aria-label', 'Le parole dei clienti');
  var html = '<div class="wrap"><p class="eyebrow">Le parole dei clienti</p><h2>Chi usa CarCode, <span class="gold">lo racconta così.</span></h2><div class="cards">';
  voci.forEach(function (v) {
    html += '<article class="panel"><p>“' + String(v.testo).replace(/</g, '&lt;') + '”</p><p class="fine">' +
      String(v.nome || '').replace(/</g, '&lt;') + '</p></article>';
  });
  html += '</div></div>';
  sec.innerHTML = html;
  main.appendChild(sec);
})();
