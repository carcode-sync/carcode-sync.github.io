/* Download Hybrid sempre all'ultima uscita, senza mostrare numeri di versione.
   Legge l'elenco pubblico delle uscite del canale Hybrid, sceglie per ogni
   linea (Windows / Scanner / Pack / Carol) l'uscita piu recente che contiene il file
   cercato e riscrive i collegamenti. Se la verifica non riesce, restano i
   collegamenti scritti nelle pagine. */
(function () {
  var API = 'https://api.github.com/repos/carlorelli97/CarCode-Hybrid-Updates/releases?per_page=100';
  var LINEE = [
    { nome: 'windows-setup', tag: /^v8\.5\.\d+-hybrid\.(\d+)$/, file: function (n) { return n === 'CarCode-Hybrid-Setup.exe'; }, href: /\/CarCode-Hybrid-Setup\.exe$/ },
    { nome: 'windows-zip', tag: /^v8\.5\.\d+-hybrid\.(\d+)$/, file: function (n) { return /^CarCode-Windows-Hybrid-\d+\.zip$/.test(n); }, href: /\/CarCode-Windows-Hybrid-\d+\.zip$/ },
    { nome: 'scanner', tag: /^v3\.0\.\d+-hybrid\.(\d+)$/, file: function (n) { return /^CarCode-Scanner-Hybrid-\d+\.apk$/.test(n); }, href: /\/CarCode-Scanner-Hybrid-\d+\.apk$/ },
    { nome: 'pack', tag: /^v1\.\d+-hybrid\.(\d+)$/, file: function (n) { return /^CarCode-Pack-Hybrid-\d+\.apk$/.test(n); }, href: /\/CarCode-Pack-Hybrid-\d+\.apk$/ },
    { nome: 'carol', tag: /^v1\.0-hybrid\.(\d+)$/, file: function (n) { return /^CarCode-Carol-Hybrid-\d+\.apk$/.test(n); }, href: /\/CarCode-Carol-Hybrid-\d+\.apk$/ }
  ];
  function migliore(releases, linea) {
    var best = null, bestN = -1;
    releases.forEach(function (r) {
      if (!r || r.draft || r.prerelease || typeof r.tag_name !== 'string') return;
      var m = linea.tag.exec(r.tag_name);
      if (!m) return;
      var n = parseInt(m[1], 10);
      if (n <= bestN || !Array.isArray(r.assets)) return;
      var prefix = 'https://github.com/carlorelli97/CarCode-Hybrid-Updates/releases/download/' + encodeURIComponent(r.tag_name) + '/';
      var a = r.assets.find(function (x) { return x && typeof x.name === 'string' && linea.file(x.name) && x.browser_download_url === prefix + encodeURIComponent(x.name); });
      if (a) { best = a.browser_download_url; bestN = n; }
    });
    return best;
  }
  function applica(releases) {
    var urls = {};
    LINEE.forEach(function (l) { urls[l.nome] = migliore(releases, l); });
    document.querySelectorAll('a[href*="CarCode-Hybrid-Updates/releases/download/"]').forEach(function (a) {
      for (var i = 0; i < LINEE.length; i++) {
        if (LINEE[i].href.test(a.getAttribute('href') || '') && urls[LINEE[i].nome]) { a.href = urls[LINEE[i].nome]; break; }
      }
    });
    return LINEE.every(function (l) { return !!urls[l.nome]; });
  }
  /* Sfoglia TUTTE le pagine del canale, fino all'ultima: si applicano i
     collegamenti solo con l'elenco completo, scegliendo per ogni linea il
     numero piu' alto davvero pubblicato. Fermarsi prima (appena ogni linea
     ha un risultato qualsiasi) lascerebbe indietro le uscite che stanno
     nelle pagine successive: e' successo con il Setup, fermo alla 86
     mentre la 109 stava in seconda pagina. Se una pagina non si legge,
     non si applica nulla e restano i collegamenti scritti nelle pagine. */
  function carica(pagina, raccolte) {
    return fetch(API + '&page=' + pagina, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { if (!r.ok) throw new Error('canale non verificabile'); return r.json(); })
      .then(function (releases) {
        if (!Array.isArray(releases)) throw new Error('canale non verificabile');
        var tutte = raccolte.concat(releases);
        if (releases.length < 100) { applica(tutte); return; }
        return carica(pagina + 1, tutte);
      });
  }
  carica(1, []).catch(function () { /* restano i collegamenti scritti nelle pagine */ });
})();
