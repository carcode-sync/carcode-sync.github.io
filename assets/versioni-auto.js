/* CarCode Sync — versioni e download sempre allineati da soli.
 *
 * Questo è l'unico meccanismo di allineamento del sito: all'apertura di una
 * pagina legge in background le ultime uscite pubblicate nei canali ufficiali
 * di aggiornamento e aggiorna sul posto le etichette di versione e i pulsanti
 * di download contrassegnati con questi attributi:
 *
 *   data-cc-ver="prodotto"   -> testo sostituito con l'etichetta versione
 *                               (es. "Hybrid 67" per Hybrid, "8.5.49" per Classic)
 *   data-cc-num="prodotto"   -> testo sostituito con il solo numero Hybrid
 *   data-cc-dl="file"        -> href sostituito con il download diretto del file
 *   data-cc-file="file"      -> testo sostituito con il nome del file
 *
 * Prodotti: win-hybrid, scanner-hybrid, pack-hybrid,
 *           win-classic, scanner-classic, pack-classic.
 * File: win-hybrid-setup, win-hybrid-zip, scanner-hybrid-apk, pack-hybrid-apk,
 *       win-classic-exe, win-classic-zip, scanner-classic-apk, pack-classic-apk.
 *
 * Se la lettura non riesce, o i dati non superano le verifiche, non cambia
 * nulla: restano i valori scritti nelle pagine (valori di riserva, sempre
 * veri al momento della pubblicazione). Nessun errore viene mostrato.
 */
(function () {
  'use strict';

  var PROPRIETARIO = 'carlorelli97';
  var CANALE_HYBRID = 'CarCode-Hybrid-Updates';
  var CANALI_CLASSIC = {
    'win-classic': 'CarCode-Updates',
    'scanner-classic': 'CarCode-Scanner-Updates',
    'pack-classic': 'CarCode-Pack-Updates'
  };
  var PRODOTTO_DEL_FILE = {
    'win-hybrid-setup': 'win-hybrid',
    'win-hybrid-zip': 'win-hybrid',
    'scanner-hybrid-apk': 'scanner-hybrid',
    'pack-hybrid-apk': 'pack-hybrid',
    'win-classic-exe': 'win-classic',
    'win-classic-zip': 'win-classic',
    'scanner-classic-apk': 'scanner-classic',
    'pack-classic-apk': 'pack-classic'
  };

  /* Esiti verificati, per prodotto:
     { etichetta: 'Hybrid 67' | '8.5.49', numero: '67' (solo Hybrid),
       file: { chiaveFile: { nome, url } } } */
  var esiti = {};

  function leggiJson(url) {
    return fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('canale non raggiungibile');
        return r.json();
      });
  }

  /* Un file è valido solo se il suo indirizzo di download è esattamente
     quello atteso per l'uscita e la dimensione è un numero positivo. */
  function urlVerificata(repo, uscita, file) {
    if (!file || typeof file.name !== 'string' || !file.name) return null;
    if (!Number.isSafeInteger(file.size) || file.size <= 0) return null;
    var atteso = 'https://github.com/' + PROPRIETARIO + '/' + repo +
      '/releases/download/' + encodeURIComponent(uscita.tag_name) +
      '/' + encodeURIComponent(file.name);
    return file.browser_download_url === atteso ? atteso : null;
  }

  function trovaFile(repo, uscita, criterio) {
    var elenco = Array.isArray(uscita.assets) ? uscita.assets : [];
    for (var i = 0; i < elenco.length; i++) {
      var f = elenco[i];
      if (f && typeof f.name === 'string' && criterio(f.name)) {
        var url = urlVerificata(repo, uscita, f);
        if (url) return { nome: f.name, url: url };
      }
    }
    return null;
  }

  function numeroDaNome(re, nome) {
    var m = re.exec(nome);
    return m ? parseInt(m[1], 10) : null;
  }

  /* Canale Hybrid: una sola lettura dell'elenco uscite; per ogni prodotto
     vince l'uscita con il numero Hybrid più alto tra quelle pubblicate. */
  function derivaHybrid(uscite) {
    if (!Array.isArray(uscite)) return;
    var migliore = {};
    function considera(prodotto, n, file) {
      if (!migliore[prodotto] || n > migliore[prodotto].n) {
        migliore[prodotto] = {
          n: n,
          etichetta: 'Hybrid ' + n,
          numero: String(n),
          file: file
        };
      }
    }
    uscite.forEach(function (u) {
      if (!u || u.draft || u.prerelease || typeof u.tag_name !== 'string') return;
      var mt = /-hybrid\.(\d+)$/.exec(u.tag_name);
      if (!mt) return;
      var nTag = parseInt(mt[1], 10);

      var zip = trovaFile(CANALE_HYBRID, u, function (nome) {
        return numeroDaNome(/^CarCode-Windows-Hybrid-(\d+)\.zip$/i, nome) === nTag;
      });
      if (zip) {
        var fileWin = { 'win-hybrid-zip': zip };
        var setup = trovaFile(CANALE_HYBRID, u, function (nome) {
          return nome === 'CarCode-Hybrid-Setup.exe';
        });
        if (setup) fileWin['win-hybrid-setup'] = setup;
        considera('win-hybrid', nTag, fileWin);
      }

      var apkScanner = trovaFile(CANALE_HYBRID, u, function (nome) {
        return numeroDaNome(/^CarCode-Scanner-Hybrid-(\d+)\.apk$/i, nome) === nTag;
      });
      if (apkScanner) considera('scanner-hybrid', nTag, { 'scanner-hybrid-apk': apkScanner });

      var apkPack = trovaFile(CANALE_HYBRID, u, function (nome) {
        return numeroDaNome(/^CarCode-Pack-Hybrid-(\d+)\.apk$/i, nome) === nTag;
      });
      if (apkPack) considera('pack-hybrid', nTag, { 'pack-hybrid-apk': apkPack });
    });
    Object.keys(migliore).forEach(function (p) { esiti[p] = migliore[p]; });
  }

  /* Canali Classic: ultima uscita pubblicata di ciascun canale. */
  function derivaClassic(prodotto, repo, u) {
    if (!u || u.draft || u.prerelease || typeof u.tag_name !== 'string') return;
    var tag = u.tag_name.replace(/^v/, '');
    var file = {};
    if (prodotto === 'win-classic') {
      if (!/^\d+\.\d+\.\d+$/.test(tag)) return;
      var exe = trovaFile(repo, u, function (nome) { return nome === 'CarCodeSetup.exe'; });
      var zip = trovaFile(repo, u, function (nome) { return nome === 'CarCode_' + tag + '.zip'; });
      if (exe) file['win-classic-exe'] = exe;
      if (zip) file['win-classic-zip'] = zip;
    } else if (prodotto === 'scanner-classic') {
      if (!/^\d+\.\d+\.\d+$/.test(tag)) return;
      var apkS = trovaFile(repo, u, function (nome) { return nome === 'CarCode-Scanner-' + tag + '.apk'; });
      if (apkS) file['scanner-classic-apk'] = apkS;
    } else if (prodotto === 'pack-classic') {
      if (!/^\d+\.\d+$/.test(tag)) return;
      /* Stessa prudenza del meccanismo precedente: niente versioni Pack
         precedenti alla 1.5 e niente salti non verificati. */
      if (!/^v?1\.(?:[5-9]|[1-9][0-9])(?:\.|$)/.test(u.tag_name) &&
          !/^v?[2-9][0-9]*(?:\.|$)/.test(u.tag_name)) return;
      var apkP = trovaFile(repo, u, function (nome) { return nome === 'CarCode-Pack-' + tag + '.apk'; });
      if (apkP) file['pack-classic-apk'] = apkP;
    }
    if (!Object.keys(file).length) return;
    esiti[prodotto] = { etichetta: tag, file: file };
  }

  function applica() {
    Object.keys(esiti).forEach(function (prodotto) {
      var e = esiti[prodotto];
      document.querySelectorAll('[data-cc-ver="' + prodotto + '"]').forEach(function (el) {
        el.textContent = e.etichetta;
      });
      if (e.numero != null) {
        document.querySelectorAll('[data-cc-num="' + prodotto + '"]').forEach(function (el) {
          el.textContent = e.numero;
        });
      }
      Object.keys(e.file).forEach(function (chiave) {
        var f = e.file[chiave];
        document.querySelectorAll('[data-cc-dl="' + chiave + '"]').forEach(function (el) {
          el.setAttribute('href', f.url);
        });
        document.querySelectorAll('[data-cc-file="' + chiave + '"]').forEach(function (el) {
          el.textContent = f.nome;
        });
      });
    });
  }

  function prodottiPresenti() {
    var presenti = {};
    document.querySelectorAll('[data-cc-ver], [data-cc-num]').forEach(function (el) {
      var v = el.getAttribute('data-cc-ver') || el.getAttribute('data-cc-num');
      if (v) presenti[v] = true;
    });
    document.querySelectorAll('[data-cc-dl], [data-cc-file]').forEach(function (el) {
      var v = el.getAttribute('data-cc-dl') || el.getAttribute('data-cc-file');
      if (v && PRODOTTO_DEL_FILE[v]) presenti[PRODOTTO_DEL_FILE[v]] = true;
    });
    return presenti;
  }

  function avvia() {
    var presenti = prodottiPresenti();
    var lavori = [];

    if (presenti['win-hybrid'] || presenti['scanner-hybrid'] || presenti['pack-hybrid']) {
      lavori.push(
        leggiJson('https://api.github.com/repos/' + PROPRIETARIO + '/' + CANALE_HYBRID + '/releases?per_page=50')
          .then(derivaHybrid)
          .catch(function () { /* restano i valori di riserva */ })
      );
    }
    Object.keys(CANALI_CLASSIC).forEach(function (prodotto) {
      if (!presenti[prodotto]) return;
      var repo = CANALI_CLASSIC[prodotto];
      lavori.push(
        leggiJson('https://api.github.com/repos/' + PROPRIETARIO + '/' + repo + '/releases/latest')
          .then(function (u) { derivaClassic(prodotto, repo, u); })
          .catch(function () { /* restano i valori di riserva */ })
      );
    });

    if (!lavori.length) return;
    Promise.all(lavori).then(applica).catch(function () { /* nessun cambiamento */ });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', avvia);
  } else {
    avvia();
  }
})();
