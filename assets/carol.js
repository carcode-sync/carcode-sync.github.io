/* Carol sul sito — chat visitatori di carcode.it (2026-12-27, v2).
   Motore a regole 100% statico nel browser: risponde SOLO con i
   fatti veri qui sotto (stessa base di cai_sito.py /
   carol_sito_base.json) e con i contenuti veri del sito
   (strumenti consigliati, video pubblicati, pagine del sito).
   Nessun servizio esterno, nessun costo, nessun dato raccolto.
   Fuori base: rimando onesto a Contatti / Richiedi licenza.
   Funzioni v2 (scelte da Carlo il 2026-12-27):
   1) navigazione guidata («Te la mostro», stessa scheda);
   2) percorso a tre domande con riepilogo pronto da copiare
      e apertura del modulo «Richiesta licenza»;
   3) consiglio strumenti dalle schede vere del sito;
   4) proposta del video pubblicato giusto per l'argomento;
   5) domanda successiva dinamica dopo ogni risposta;
   6) presentazione proattiva, una volta per pagina;
   7) ricerca Amazon per gli articoli da magazzino non coperti
      dagli strumenti consigliati, col codice affiliato del
      SITO (carcodesync-21). Carol NON legge prezzi ne'
      disponibilita' in diretta da Amazon: porta alla ricerca.
   Icona: quella VERA di Carol nel programma (C-AI_Icona_Ufficiale /
   C-AI_Riposo in app/html/ui-gpt/cai/ di Windows Hybrid), riprodotta
   in SVG inline: sbatte le palpebre come nel programma e il bottone
   fa i saltelli casuali del programma (animazioni di bridge.js).
   Prima di rispondere Carol «pensa»: tre puntini dorati come
   l'indicatore .cai-typing del programma. */
(function () {
  "use strict";

  var CONTATTO_TESTO = "Per questa domanda non ho una risposta sicura tra le informazioni del sito, e non voglio inventare. La trovi alla pagina Contatti, oppure scrivi a carcodesync@gmail.com.";
  var CONTATTO_LINKS = [
    { testo: "Pagina Contatti", href: "contatti.html" },
    { testo: "Richiedi licenza", href: "richiedi-attivazione.html" }
  ];
  var MODULO_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfWaxCz_UOKmgB-ZmJAMlRiO05lC4IZahlEtW8fRrDEjxc9Mg/viewform";
  var TAG_SITO = "carcodesync-21";

  /* SOLO fatti veri del prodotto e del sito. Niente numeri di
     versione. Licenza nella forma pubblica: «gratuita».
     Campi v2: pagina = pulsante «Te la mostro» (stessa scheda);
     video = chiave in VIDEO; dopo = domande successive dinamiche. */
  var BASE = [
    {
      chiavi: ["quanto costa", "costo", "prezzo", "licenza", "gratis", "gratuito", "gratuita", "abbonamento", "pagare", "costa"],
      risposta: "La licenza aziendale di CarCode è gratuita: niente abbonamenti mensili e niente funzioni a pagamento. Per iniziare basta compilare il modulo nella pagina «Richiedi licenza».",
      links: [{ testo: "Richiedi licenza", href: "richiedi-attivazione.html" }],
      pagina: "richiedi-attivazione.html",
      dopo: ["Come si inizia?", "Cosa fa CarCode?"]
    },
    {
      chiavi: ["cosa fa", "cos'e", "a cosa serve", "programma", "software", "gestionale", "carcode"],
      risposta: "CarCode aiuta chi vende online a preparare gli ordini: dal PDF con gli ordini alla spedizione, passando per il prelievo in magazzino con i palmari. È composto da CarCode per Windows, dall'app Scanner e dall'app Pack per i telefoni Android.",
      links: [{ testo: "Tutte le funzionalità", href: "funzionalita.html" }],
      pagina: "funzionalita.html",
      video: "demo",
      dopo: ["Come funzionano le etichette?", "Quanto costa la licenza?"]
    },
    {
      chiavi: ["scanner professionale", "palmare professionale", "apparecchiatura", "attrezzatura", "hardware", "devo comprare", "cosa devo comprare", "serve comprare"],
      risposta: "Nessuna apparecchiatura da comprare: CarCode gira su ciò che un magazzino ha già — un normale PC Windows e normali telefoni Android. Niente scanner professionali da acquistare e niente postazioni dedicate.",
      dopo: ["Cosa fa CarCode?", "Come si inizia?"]
    },
    {
      chiavi: ["scanner", "palmare", "palmari", "telefono", "android"],
      risposta: "Per il prelievo in magazzino si usa l'app Scanner su un normale telefono Android: gli ordini arrivano dal computer e l'operatore conferma taglia e colore di ogni articolo. La chiusura dei pacchi si fa con l'app Pack, sempre su Android.",
      links: [{ testo: "Come funziona", href: "come-funziona.html" }],
      pagina: "come-funziona.html",
      video: "palmari",
      dopo: ["Come funziona il Pack?", "Come funzionano le etichette?"]
    },
    {
      chiavi: ["pack", "chiusura", "pacchi", "stazione"],
      risposta: "L'app Pack è la stazione di chiusura: lì l'ordine si chiude davvero, dopo il ricontrollo degli articoli prelevati con lo Scanner.",
      pagina: "pack.html",
      dopo: ["Come funzionano le etichette?", "Come funziona lo Scanner?"]
    },
    {
      chiavi: ["windows", "computer", "pc", "installare", "installazione", "requisiti", "scaricare", "download"],
      risposta: "CarCode per Windows si installa con un solo file e un doppio clic, su un normale PC Windows: niente passaggi tecnici e niente finestre nere. Dalla pagina Hybrid del sito scarichi l'installazione.",
      links: [{ testo: "Pagina Hybrid", href: "hybrid.html" }],
      pagina: "hybrid.html",
      video: "principale",
      dopo: ["Cosa fa CarCode?", "Come si inizia?"]
    },
    {
      chiavi: ["etichette", "spedizione", "corriere", "spedire"],
      risposta: "CarCode prepara le spedizioni e abbina ogni etichetta del corriere al suo pacco, per nome e indirizzo: gli abbinamenti sicuri li fa da solo, quelli dubbi li sceglie l'operatore.",
      pagina: "funzionalita.html",
      video: "etichette",
      dopo: ["Come funziona il Pack?", "Quali stampanti per etichette consigli?"]
    },
    {
      chiavi: ["magazzino", "giacenze", "scorte", "inventario"],
      risposta: "Il Magazzino di CarCode tiene articoli, varianti (taglie e colori), quantità e depositi, sincronizzato sul foglio aziendale: ogni azienda vede solo i suoi dati.",
      pagina: "funzionalita.html",
      video: "magazzino",
      dopo: ["Come funzionano le etichette?", "Come si inizia?"]
    },
    {
      chiavi: ["carol", "c-ai", "assistente", "intelligenza"],
      risposta: "Dentro CarCode c'è Carol, l'assistente che risponde su ordini, magazzino e spedizioni usando solo i dati veri dell'azienda, e impara le parole e le abitudini di chi la usa. Lavora in locale, sul computer dell'azienda. Sono io: questa è la mia versione per i visitatori del sito.",
      links: [{ testo: "La pagina di Carol (C-AI)", href: "c-ai.html" }],
      pagina: "c-ai.html",
      video: "cai",
      dopo: ["Cosa fa CarCode?", "Quanto costa la licenza?"]
    },
    {
      chiavi: ["come si inizia", "iniziare", "prova", "provare", "attivazione", "richiedi", "iniziamo", "partire"],
      risposta: "Per iniziare: dalla pagina «Richiedi licenza» del sito compili il modulo, ricevi il codice di attivazione e installi il programma con un doppio clic. La licenza è gratuita.",
      links: [
        { testo: "Come si inizia", href: "come-si-inizia.html" },
        { testo: "Richiedi licenza", href: "richiedi-attivazione.html" }
      ],
      pagina: "come-si-inizia.html",
      dopo: ["Quanto costa la licenza?", "Cosa fa CarCode?"]
    },
    {
      chiavi: ["dati", "privacy", "sicurezza", "google", "foglio", "cloud"],
      risposta: "Ogni azienda entra con il suo account Google e i suoi dati restano suoi, nel suo archivio: le aziende non vedono mai i dati delle altre.",
      links: [{ testo: "Informativa privacy", href: "privacy.html" }],
      pagina: "privacy.html",
      dopo: ["Come si inizia?", "Cosa fa CarCode?"]
    },
    {
      chiavi: ["amazon", "ebay", "marketplace", "shopify", "ordini da"],
      risposta: "CarCode lavora sugli ordini che arrivano dai canali di vendita (fogli PDF e distinte): li elabora, li manda ai palmari per il prelievo e prepara le spedizioni.",
      dopo: ["Cosa fa CarCode?", "Come funzionano le etichette?"]
    },
    {
      chiavi: ["classic", "hybrid", "differenza", "differenze", "quale scelgo", "due linee"],
      risposta: "CarCode vive in due linee che convivono: Hybrid, la linea di punta, con interfacce leggere e veloci pensate per adattarsi a ogni computer; e Classic, il programma classico originale, affidabile e in produzione nelle aziende. La licenza aziendale è comune.",
      links: [
        { testo: "Scopri Hybrid", href: "hybrid.html" },
        { testo: "Il ramo Classic", href: "applicazioni.html" }
      ],
      pagina: "hybrid.html",
      dopo: ["Come si inizia?", "Cosa fa CarCode?"]
    },
    {
      chiavi: ["contatti", "contattare", "email", "aiuto", "supporto", "assistenza", "telefono di"],
      risposta: "Per contattarci: pagina Contatti del sito, oppure email a carcodesync@gmail.com.",
      links: [{ testo: "Pagina Contatti", href: "contatti.html" }],
      pagina: "contatti.html",
      dopo: ["Quanto costa la licenza?", "Come si inizia?"]
    }
  ];

  /* Conversazione breve: usata solo se nessuna voce di fatti
     ha un punteggio (mai al posto di una risposta vera). */
  var CONVERSAZIONE = [
    {
      chiavi: ["chi sei", "come ti chiami", "parlami di te"],
      risposta: "Sono Carol, l'assistente di CarCode. Nel programma aiuto chi lavora con ordini, magazzino e spedizioni; qui sul sito rispondo alle domande dei visitatori usando solo le informazioni vere di queste pagine."
    },
    {
      chiavi: ["ciao", "buongiorno", "buonasera", "salve"],
      risposta: "Ciao, sono Carol. Chiedimi pure di CarCode: cosa fa, quanto costa la licenza, come si inizia."
    },
    {
      chiavi: ["grazie"],
      risposta: "Prego! Se ti serve altro su CarCode, chiedi pure."
    }
  ];

  /* Strumenti veri della pagina «Strumenti consigliati»:
     stesse voci, stesse descrizioni (condensate fedelmente)
     e stessi collegamenti Amazon della pagina, col codice
     affiliato del sito. Carol non legge prezzi in diretta:
     li dichiara e rimanda ad Amazon. */
  var STRUMENTI = [
    {
      nome: "Brother QL-1110NWB",
      categoria: "Stampante per etichette",
      desc: "Stampante termica diretta 300 dpi per etichette larghe fino a 4 pollici, con USB, Wi-Fi, Ethernet e Bluetooth. Stampa le etichette di spedizione 100×150 e i codici a barre degli articoli senza inchiostro.",
      asin: "B079G51QT9",
      chiavi: ["stampante per etichette", "stampanti per etichette", "stampante etichette", "stampante", "stampanti", "brother", "etichette 100x150", "termica"]
    },
    {
      nome: "DYMO LabelWriter 5XL",
      categoria: "Stampante per etichette",
      desc: "Stampante termica per etichette di spedizione extra-large 4×6 pollici, 300 dpi, USB e LAN. Alternativa semplice e veloce per le etichette dei corrieri, con riconoscimento automatico del rotolo inserito. Usa solo rotoli originali DYMO.",
      asin: "B09DZ2BRZ3",
      chiavi: ["stampante per etichette", "stampanti per etichette", "stampante etichette", "stampante", "stampanti", "dymo", "labelwriter", "etichette grandi", "4x6"]
    },
    {
      nome: "Zebra DS2208 — Kit USB con supporto",
      categoria: "Lettore di codici a barre",
      desc: "Lettore cablato 1D/2D con supporto e cavo USB: il lettore fisso della postazione di chiusura, legge codici 1D e QR a mani libere mentre impacchetti.",
      asin: "B06VYGFGR7",
      chiavi: ["lettore di codici", "lettori di codici", "lettore codici", "lettore", "lettori", "zebra", "lettore fisso", "postazione", "codici a barre", "scanner codici"]
    },
    {
      nome: "NETUM NT-1228BL",
      categoria: "Lettore di codici a barre senza filo",
      desc: "Lettore 1D/2D senza fili, con Bluetooth e USB: si collega al telefono o al tablet e controlli i codici degli articoli girando tra gli scaffali, senza fili in mezzo.",
      asin: "B07CBS52KJ",
      chiavi: ["lettore di codici", "lettori di codici", "lettore codici", "lettore", "lettori", "netum", "lettore bluetooth", "lettore senza fili", "senza fili", "bluetooth", "codici a barre", "scanner codici"]
    },
    {
      nome: "Samsung Galaxy Tab A9 8,7″ Wi-Fi 64GB",
      categoria: "Tablet per la postazione",
      desc: "Tablet Android da 8,7 pollici, Wi-Fi e 64 GB: da tenere alla postazione di chiusura, con ordini, foto degli articoli e controllo finale sempre sott'occhio.",
      asin: "B0CMD4SSL2",
      chiavi: ["tablet", "tab a9", "samsung galaxy tab"]
    },
    {
      nome: "DYMO M5 — Bilancia postale USB 5 kg",
      categoria: "Bilancia per pacchi",
      desc: "Bilancia postale digitale fino a 5 kg con collegamento USB: pesa buste e pacchi e passa il peso al computer, senza pesi scritti a mano prima di stampare l'etichetta.",
      asin: "B004HD8A4Y",
      chiavi: ["bilancia", "bilance", "bilancia per pacchi", "bilancia postale", "bilancia dymo", "pesare", "peso pacchi", "dymo m5"]
    },
    {
      nome: "Samsung Monitor S31C 24″ Full HD",
      categoria: "Monitor per il computer",
      desc: "Monitor da 24 pollici Full HD con pannello IPS: uno schermo grande e nitido per il computer del magazzino, per leggere ordini, schede degli articoli e anteprime delle etichette senza sforzo.",
      asin: "B0BQWGGNBV",
      chiavi: ["monitor", "schermo", "schermo grande", "s31c"]
    },
    {
      nome: "MUNBYN IPDA101P — Palmare Android con lettore",
      categoria: "Palmare per il magazzino",
      desc: "Palmare touch Android con schermo da 5,5 pollici e lettore di codici professionale integrato: per girare tra gli scaffali e preparare gli ordini con CarCode Scanner senza mai fermarsi. (CarCode funziona comunque su un normale telefono Android: il palmare è un di più, non un obbligo.)",
      asin: "B0CZ3V8TLZ",
      chiavi: ["palmare con lettore", "palmare professionale", "palmare android", "munbyn", "palmare per il magazzino", "terminale", "palmare"]
    },
    {
      nome: "OMOTON Supporto Tablet Regolabile in Alluminio",
      categoria: "Supporto da banco per tablet",
      desc: "Supporto da scrivania in alluminio con inclinazione regolabile, per tablet e telefoni da 4 a 12,9 pollici: tiene il tablet fermo e all'altezza giusta sulla postazione di chiusura, mani libere per impacchettare.",
      asin: "B0175YDU3M",
      chiavi: ["supporto", "supporti", "supporto tablet", "supporto per tablet", "omoton", "reggitablet"]
    }
  ];

  /* Video REALMENTE pubblicati del canale YouTube CarCode Sync
     (serie «Le pagine di CarCode», verificati pubblici nei
     registri di pubblicazione) piu' il video dimostrativo
     collegato dalla home del sito. Nient'altro. */
  var VIDEO = {
    demo: { titolo: "Il video dimostrativo di CarCode", url: "assets/video-demo-carcode.mp4", interno: true },
    principale: { titolo: "Schermata principale: gli ordini del giorno", url: "https://www.youtube.com/watch?v=RTuNcHSP1Rk" },
    prepara: { titolo: "Dal PDF al prelievo: preparare gli ordini senza impazzire", url: "https://www.youtube.com/watch?v=3RchxYyzLho" },
    risultato: { titolo: "Ordini doppi e varianti: gli errori si vedono prima di spedire", url: "https://youtu.be/uTLEIkal3Vo" },
    magazzino: { titolo: "Varianti e taglie sotto controllo: mai più l'articolo sbagliato", url: "https://youtu.be/plGL9fcO0ro" },
    cai: { titolo: "Un assistente che impara il tuo magazzino", url: "https://youtu.be/fuqXO6v0iEc" },
    palmari: { titolo: "Palmari collegati: posti, presenza e invii in una pagina", url: "https://youtu.be/1blzOfhBMaY" },
    etichette: { titolo: "Etichette di spedizione: ognuna sul pacco giusto", url: "https://youtu.be/FivnymzXtHg" }
  };
  /* Argomenti → video, per la richiesta esplicita di un video. */
  var VIDEO_ARGOMENTI = [
    { chiavi: ["etichette"], video: "etichette" },
    { chiavi: ["magazzino", "varianti", "taglie"], video: "magazzino" },
    { chiavi: ["carol", "c-ai", "assistente"], video: "cai" },
    { chiavi: ["palmari", "scanner", "prelievo"], video: "palmari" },
    { chiavi: ["prepara", "preparare", "pdf", "prelievo"], video: "prepara" },
    { chiavi: ["doppi", "errori", "risultato"], video: "risultato" },
    { chiavi: ["schermata principale", "ordini del giorno", "installare", "windows"], video: "principale" }
  ];

  /* Articoli da magazzino NON coperti dagli strumenti
     consigliati: per questi Carol compone una ricerca Amazon
     mirata per l'uso aziendale. Parole di ricerca curate. */
  var AMAZON_VOCI = [
    { chiavi: ["scaffal"], query: "scaffalatura metallica magazzino" },
    { chiavi: ["rotoli", "rotolo"], query: "rotoli etichette termiche adesive 100x150" },
    { chiavi: ["buste imbottite", "buste per spedizione", "buste"], query: "buste imbottite per spedizioni" },
    { chiavi: ["scatole", "scatole di cartone", "cartoni"], query: "scatole di cartone per spedizioni" },
    { chiavi: ["nastro adesivo", "nastro da imballaggio", "nastro"], query: "nastro adesivo da imballaggio" },
    { chiavi: ["film estensibile", "pellicola"], query: "film estensibile per imballaggio" },
    { chiavi: ["taglierino", "cutter"], query: "taglierino professionale" },
    { chiavi: ["guanti"], query: "guanti da lavoro magazzino" },
    { chiavi: ["carrello", "carrelli"], query: "carrello portapacchi magazzino" },
    { chiavi: ["pennarelli", "pennarello", "marker"], query: "pennarelli indelebili" },
    { chiavi: ["forbici"], query: "forbici professionali" },
    { chiavi: ["etichette adesive"], query: "etichette adesive termiche" }
  ];

  function normalizza(testo) {
    var t = String(testo || "").toLowerCase();
    if (t.normalize) t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return t.replace(/[^\w\s]/g, " ");
  }

  function punteggio(voce, norm) {
    var punti = 0;
    for (var i = 0; i < voce.chiavi.length; i++) {
      var k = voce.chiavi[i];
      if (norm.indexOf(k) !== -1) punti += (k.indexOf(" ") !== -1 ? 2 : 1);
    }
    return punti;
  }

  function cerca(base, norm) {
    var migliore = null, max = 0;
    for (var i = 0; i < base.length; i++) {
      var p = punteggio(base[i], norm);
      if (p > max) { max = p; migliore = base[i]; }
    }
    return max > 0 ? migliore : null;
  }

  function amazonUrl(query) {
    return "https://www.amazon.it/s?k=" + encodeURIComponent(query) + "&tag=" + TAG_SITO;
  }
  function amazonDp(asin) {
    return "https://www.amazon.it/dp/" + asin + "?tag=" + TAG_SITO;
  }

  var INTENZIONE_ACQUISTO = ["consigli", "consigliami", "consiglia", "quale compro", "comprare", "comprar", "cerco", "cercare", "mi serve", "mi servirebbe", "vorrei", "voglio", "dove compro", "dove trovo", "acquistare", "acquisto", "amazon", "quanto costa", "prezzo di", "prezzo della", "prezzo del"];
  function haIntenzione(norm, parole) {
    for (var i = 0; i < parole.length; i++) {
      if (norm.indexOf(" " + parole[i]) !== -1 || norm.indexOf(parole[i] + " ") !== -1) return true;
    }
    return false;
  }

  /* Strumenti: ritorna i migliori (max 2 a pari merito). */
  function cercaStrumenti(norm) {
    var max = 0, scelti = [];
    var punteggi = [];
    for (var i = 0; i < STRUMENTI.length; i++) {
      var p = punteggio(STRUMENTI[i], norm);
      punteggi.push(p);
      if (p > max) max = p;
    }
    if (max === 0) return [];
    for (var j = 0; j < STRUMENTI.length; j++) {
      if (punteggi[j] === max) scelti.push(STRUMENTI[j]);
    }
    return scelti.slice(0, 2);
  }

  function rispostaStrumenti(scelti) {
    var testo, azioni = [], i;
    if (scelti.length === 1) {
      var s = scelti[0];
      testo = "Per questo, nella pagina «Strumenti consigliati» c'è " + s.nome + " (" + s.categoria.toLowerCase() + "). " + s.desc + " Prezzo e disponibilità aggiornati li trovi su Amazon: non li leggo in diretta, quindi non te li invento.";
      azioni.push({ testo: "Vedi " + s.nome + " su Amazon", tipo: "esterno", href: amazonDp(s.asin) });
    } else {
      testo = "Nella pagina «Strumenti consigliati» per questo ci sono due opzioni vere:";
      for (i = 0; i < scelti.length; i++) {
        testo += "\n• " + scelti[i].nome + " — " + scelti[i].desc;
        azioni.push({ testo: scelti[i].nome + " su Amazon", tipo: "esterno", href: amazonDp(scelti[i].asin) });
      }
      testo += "\nPrezzi e disponibilità aggiornati li trovi su Amazon: non li leggo in diretta, quindi non te li invento.";
    }
    azioni.push({ testo: "Te la mostro: Strumenti consigliati", tipo: "vai", href: "strumenti-consigliati.html" });
    return { testo: testo, links: [], azioni: azioni, dopo: ["Lettore di codici a barre", "Bilancia per pacchi", "Palmare per il magazzino"] };
  }

  /* Ricerca Amazon per articoli non coperti dagli strumenti. */
  function cercaAmazonVoci(norm) {
    for (var i = 0; i < AMAZON_VOCI.length; i++) {
      for (var j = 0; j < AMAZON_VOCI[i].chiavi.length; j++) {
        if (norm.indexOf(AMAZON_VOCI[i].chiavi[j]) !== -1) return AMAZON_VOCI[i].query;
      }
    }
    return null;
  }
  var PAROLE_VUOTE = ["cerco", "cercare", "cercami", "comprare", "comprami", "vorrei", "voglio", "serve", "servono", "amazon", "su", "per", "del", "della", "delle", "dei", "un", "una", "uno", "il", "lo", "la", "le", "gli", "di", "da", "che", "mi", "ci", "qualche", "dove", "trovo", "trovare", "acquistare", "magazzino", "azienda", "uso"];
  function queryDaTesto(norm) {
    var parole = norm.split(/\s+/), buone = [];
    for (var i = 0; i < parole.length; i++) {
      var p = parole[i];
      if (p && PAROLE_VUOTE.indexOf(p) === -1 && buone.indexOf(p) === -1) buone.push(p);
    }
    return buone.length >= 2 ? buone.join(" ") : null;
  }
  function rispostaAmazon(query) {
    return {
      testo: "Questo articolo non è tra gli strumenti consigliati del sito, ma posso portarti a cercarlo su Amazon con una ricerca già mirata per l'uso in magazzino. La ricerca si apre col codice di CarCode (" + TAG_SITO + "), così se compri qualcosa il progetto riceve una piccola commissione, senza costi in più per te. Prezzi e disponibilità li vedi lì, aggiornati: io non li leggo in diretta da Amazon.",
      links: [],
      azioni: [{ testo: "Cerca «" + query + "» su Amazon", tipo: "esterno", href: amazonUrl(query) }],
      dopo: ["Quali stampanti per etichette consigli?", "Cosa fa CarCode?"]
    };
  }

  /* Video: richiesta esplicita o argomento coperto. */
  function cercaVideo(norm) {
    for (var i = 0; i < VIDEO_ARGOMENTI.length; i++) {
      for (var j = 0; j < VIDEO_ARGOMENTI[i].chiavi.length; j++) {
        if (norm.indexOf(VIDEO_ARGOMENTI[i].chiavi[j]) !== -1) return VIDEO[VIDEO_ARGOMENTI[i].video];
      }
    }
    return null;
  }
  function rispostaVideo(v) {
    return {
      testo: "Sì: sul canale YouTube di CarCode c'è il video «" + v.titolo + "». Vuoi vederlo?",
      links: [],
      azioni: [{ testo: "Guarda il video", tipo: v.interno ? "vai" : "esterno", href: v.url }],
      dopo: ["Quanto costa la licenza?", "Come si inizia?"]
    };
  }

  /* Risposta di Carol: SOLO dalla base e dai contenuti veri.
     Ritorna {testo, links, azioni, dopo}. */
  function carolRispondi(domanda) {
    var norm = " " + normalizza(domanda) + " ";
    var acquisto = haIntenzione(norm, INTENZIONE_ACQUISTO);
    var esplicitoAmazon = norm.indexOf(" amazon ") !== -1;

    /* 7) Articoli da magazzino non coperti dagli strumenti:
       voce curata vince anche senza la parola Amazon, se c'e'
       intenzione di acquisto/ricerca. */
    var qCurata = cercaAmazonVoci(norm);
    if (qCurata && (acquisto || esplicitoAmazon)) return rispostaAmazon(qCurata);

    /* 3) Strumenti consigliati: con intenzione di acquisto,
       o con abbinamento forte (nome/categoria precisi). */
    var strumenti = cercaStrumenti(norm);
    if (strumenti.length) {
      var maxP = punteggio(strumenti[0], norm);
      if (acquisto || maxP >= 3) return rispostaStrumenti(strumenti);
    }

    /* 7b) Amazon nominato esplicitamente con un verbo di
       ricerca/acquisto: ricerca generica, ma SOLO se non c'e'
       gia' una risposta vera del sito (es. «CarCode lavora con
       gli ordini da Amazon?» resta una domanda sul programma). */
    if (esplicitoAmazon) {
      var qGen = queryDaTesto(norm);
      var verboRicerca = norm.indexOf(" cerc") !== -1 || norm.indexOf(" compr") !== -1 || norm.indexOf(" voglio ") !== -1 || norm.indexOf(" vorrei ") !== -1 || norm.indexOf(" trovare ") !== -1 || norm.indexOf(" mostrami ") !== -1;
      if (qGen && (verboRicerca || !cerca(BASE, norm))) return rispostaAmazon(qGen);
    }

    /* 4) Video: richiesta esplicita di vedere un video. */
    if (norm.indexOf(" video ") !== -1 || norm.indexOf(" youtube ") !== -1 || norm.indexOf(" filmato ") !== -1) {
      var v = cercaVideo(norm) || VIDEO.demo;
      return rispostaVideo(v);
    }

    var voce = cerca(BASE, norm);
    if (voce) {
      var r = { testo: voce.risposta, links: voce.links || [], azioni: [], dopo: voce.dopo || [] };
      /* 1) Navigazione guidata: pulsante «Te la mostro». */
      if (voce.pagina) r.azioni.push({ testo: "Te la mostro", tipo: "vai", href: voce.pagina });
      /* 4) Video giusto per l'argomento, come proposta. */
      if (voce.video && VIDEO[voce.video]) {
        var vv = VIDEO[voce.video];
        r.testo += " C'è anche il video «" + vv.titolo + "»: vuoi vederlo?";
        r.azioni.push({ testo: "Guarda il video", tipo: vv.interno ? "vai" : "esterno", href: vv.url });
      }
      return r;
    }
    var conv = cerca(CONVERSAZIONE, norm);
    if (conv) return { testo: conv.risposta, links: [], azioni: [], dopo: ["Quanto costa la licenza?", "Cosa fa CarCode?"] };
    return { testo: CONTATTO_TESTO, links: CONTATTO_LINKS, azioni: [], dopo: [] };
  }

  /* ---------- Percorso guidato (funzione 2) ----------
     Logica pura, testabile: stato {passo, risposte} oppure null.
     Tre domande: cosa vende, ordini al giorno, computer/telefoni.
     Alla fine: riepilogo + consiglio + azioni (modulo / copia).
     Il modulo Google NON viene precompilato da Carol: il
     riepilogo e' pronto da copiare e incollare nel campo
     Messaggio (limite dichiarato nel resoconto). */
  var FLUSSO_TRIGGER = ["aiutami a scegliere", "aiuto a scegliere", "quale fa per me", "cosa mi serve", "non so cosa scegliere", "non so quale", "consigliami tu", "mi aiuti a scegliere", "aiutami tu", "scegliere carcode", "quale scelgo per"];
  function eAvvioFlusso(domanda) {
    var norm = " " + normalizza(domanda) + " ";
    for (var i = 0; i < FLUSSO_TRIGGER.length; i++) {
      if (norm.indexOf(FLUSSO_TRIGGER[i]) !== -1) return true;
    }
    return false;
  }
  function flussoInizio() {
    return {
      stato: { passo: 0, risposte: {} },
      testo: "Volentieri: ti faccio tre domande veloci per consigliarti l'assetto giusto. Prima domanda: cosa vende la tua azienda?",
      chips: ["Abbigliamento e scarpe", "Elettronica", "Casa e cucina", "Altro", "Annulla"],
      azioni: []
    };
  }
  function flussoRispondi(stato, testoUtente) {
    var t = String(testoUtente || "").replace(/\s+/g, " ").trim();
    var norm = " " + normalizza(t) + " ";
    if (!t || norm.indexOf(" annulla ") !== -1 || norm.indexOf(" basta ") !== -1 || norm.indexOf(" stop ") !== -1 || norm.indexOf(" lascia ") !== -1) {
      return { stato: null, finito: "annullato", testo: "Va bene, fermo il percorso. Se vuoi, chiedimi pure altro su CarCode.", chips: [], azioni: [], dopo: ["Quanto costa la licenza?", "Cosa fa CarCode?"] };
    }
    var r = stato.risposte;
    if (stato.passo === 0) {
      r.settore = t;
      return {
        stato: { passo: 1, risposte: r },
        testo: "Seconda domanda: quanti ordini preparate al giorno, più o meno?",
        chips: ["Fino a 20", "Da 20 a 100", "Più di 100", "Annulla"],
        azioni: []
      };
    }
    if (stato.passo === 1) {
      r.ordini = t;
      return {
        stato: { passo: 2, risposte: r },
        testo: "Ultima domanda: quanti computer e telefoni usereste per preparare gli ordini?",
        chips: ["1 computer e 1 telefono", "2 computer e 2-3 telefoni", "Diversi computer e telefoni", "Annulla"],
        azioni: []
      };
    }
    r.dispositivi = t;
    var normDisp = normalizza(t);
    var tantiDispositivi = normDisp.indexOf("diversi") !== -1 || normDisp.indexOf("tanti") !== -1 || normDisp.indexOf("molti") !== -1;
    var tantiOrdini = normalizza(r.ordini).indexOf("piu di 100") !== -1 || parseInt(r.ordini, 10) > 100;
    var riepilogo = "Settore: " + r.settore + ". Ordini al giorno: " + r.ordini + ". Computer e telefoni: " + r.dispositivi + ". (Riepilogo preparato da Carol sul sito carcode.it)";
    var testo = "Ecco il riepilogo per la tua azienda:\n• Settore: " + r.settore + "\n• Ordini al giorno: " + r.ordini + "\n• Computer e telefoni: " + r.dispositivi +
      "\n\nIl consiglio: per chi inizia, la linea di punta è Hybrid; Classic resta disponibile e la licenza aziendale è comune e gratuita. La licenza include 2 computer Windows, 3 telefoni Scanner e 1 postazione Pack.";
    if (tantiDispositivi) testo += " Mi hai detto che usereste diversi dispositivi: i limiti si possono ampliare, basta scriverlo nel messaggio della richiesta.";
    if (tantiOrdini) testo += " Con i vostri volumi, la stazione Pack di chiusura vi fa particolarmente comodo.";
    testo += "\n\nTi ho preparato il riepilogo pronto da copiare: aprendo il modulo di richiesta, incollalo nel campo «Messaggio» — così la richiesta arriva già completa.";
    return {
      stato: null,
      finito: "fatto",
      testo: testo,
      chips: [],
      azioni: [
        { testo: "Apri il modulo di richiesta", tipo: "esterno", href: MODULO_URL },
        { testo: "Copia il riepilogo", tipo: "copia", copia: riepilogo }
      ],
      dopo: ["Come si inizia?", "Quanto costa la licenza?"]
    };
  }

  /* Presentazione proattiva (funzione 6): mappa pagina →
     invito specifico, dai contenuti veri delle pagine.
     domanda = la domanda che Carol si fa rispondere da sola
     quando il visitatore accetta l'invito. */
  var PAGINE_INVITO = {
    "index.html": { invito: "Vuoi che ti racconti in due parole cosa fa CarCode?", domanda: "Cosa fa CarCode?" },
    "": { invito: "Vuoi che ti racconti in due parole cosa fa CarCode?", domanda: "Cosa fa CarCode?" },
    "scanner.html": { invito: "Vuoi che ti spieghi come funziona l'app Scanner?", domanda: "Come funziona lo Scanner?" },
    "scanner-hybrid.html": { invito: "Vuoi che ti spieghi come funziona l'app Scanner?", domanda: "Come funziona lo Scanner?" },
    "pack.html": { invito: "Vuoi che ti spieghi la stazione Pack, quella che chiude i pacchi?", domanda: "Come funziona il Pack?" },
    "pack-hybrid.html": { invito: "Vuoi che ti spieghi la stazione Pack, quella che chiude i pacchi?", domanda: "Come funziona il Pack?" },
    "strumenti-consigliati.html": { invito: "Cerchi uno strumento per il magazzino? Ti aiuto a scegliere quello giusto.", domanda: "Stampante per etichette" },
    "c-ai.html": { invito: "Vuoi sapere cosa sa fare Carol dentro CarCode?", domanda: "Chi è Carol?" },
    "hybrid.html": { invito: "Vuoi che ti spieghi la differenza tra Classic e Hybrid?", domanda: "Che differenza c'è tra Classic e Hybrid?" },
    "windows-hybrid.html": { invito: "Vuoi che ti spieghi la differenza tra Classic e Hybrid?", domanda: "Che differenza c'è tra Classic e Hybrid?" },
    "windows-hybrid-installazione.html": { invito: "Vuoi che ti spieghi come si installa CarCode su Windows?", domanda: "Come si installa CarCode su un computer Windows?" },
    "windows.html": { invito: "Vuoi che ti spieghi come si installa CarCode su Windows?", domanda: "Come si installa CarCode su un computer Windows?" },
    "funzionalita.html": { invito: "Vuoi che ti racconti cosa fa CarCode?", domanda: "Cosa fa CarCode?" },
    "come-funziona.html": { invito: "Vuoi che ti spieghi come funziona CarCode, passo passo?", domanda: "Come funziona CarCode?" },
    "come-si-inizia.html": { invito: "Vuoi una mano a capire come si inizia?", domanda: "Come si inizia?" },
    "domande-frequenti.html": { invito: "Hai una domanda su CarCode? Chiedi a me: rispondo con le informazioni vere del sito.", domanda: "Quanto costa la licenza?" },
    "richiedi-attivazione.html": { invito: "Vuoi che ti aiuti a preparare la richiesta? Ti faccio tre domande veloci.", flusso: true }
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      rispondi: carolRispondi,
      BASE: BASE, STRUMENTI: STRUMENTI, VIDEO: VIDEO,
      amazonUrl: amazonUrl, amazonDp: amazonDp,
      eAvvioFlusso: eAvvioFlusso, flussoInizio: flussoInizio, flussoRispondi: flussoRispondi,
      PAGINE_INVITO: PAGINE_INVITO
    };
    return;
  }
  if (typeof document === "undefined") return;
  if (document.getElementById("carol-widget")) return;

  var CSS = [
    "#carol-widget{position:fixed;right:16px;bottom:16px;z-index:9999;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}",
    "#carol-bottone{display:inline-flex;align-items:center;gap:9px;background:var(--panel,#14243a);color:var(--gold,#f2c47e);border:1px solid var(--gold,#f2c47e);border-radius:999px;padding:12px 18px;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.45)}",
    "#carol-bottone:hover{background:#1b3050}",
    "#carol-bottone:focus-visible,#carol-invia:focus-visible,#carol-chiudi:focus-visible,#carol-input:focus-visible,.carol-azione:focus-visible,#carol-invito-chiudi:focus-visible{outline:3px solid var(--gold,#f2c47e);outline-offset:2px}",
    "#carol-pannello{display:none;flex-direction:column;width:min(370px,calc(100vw - 24px));height:min(540px,72vh);margin-bottom:12px;background:var(--bg,#0b1423);border:1px solid var(--line,#30435e);border-radius:14px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.55)}",
    "#carol-pannello.aperto{display:flex}",
    "#carol-testa{display:flex;align-items:center;gap:10px;background:var(--panel,#14243a);border-bottom:1px solid var(--line,#30435e);padding:12px 14px}",
    "#carol-testa .nome{color:var(--gold,#f2c47e);font-size:17px;font-weight:750;line-height:1.2}",
    "#carol-testa .sotto{color:var(--muted,#b8c9de);font-size:12.5px;line-height:1.3}",
    "#carol-chiudi{margin-left:auto;background:none;border:none;color:var(--muted,#b8c9de);font-size:22px;line-height:1;cursor:pointer;padding:4px 6px}",
    "#carol-chiudi:hover{color:#fff}",
    "#carol-messaggi{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}",
    ".carol-msg{max-width:88%;padding:10px 12px;border-radius:12px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}",
    ".carol-msg.carol{background:var(--panel,#14243a);border:1px solid var(--line,#30435e);color:var(--text,#f1f5fb);align-self:flex-start;border-bottom-left-radius:4px}",
    ".carol-msg.utente{background:#2866bd;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}",
    ".carol-msg a{color:#93c3ff;font-weight:600}",
    ".carol-links{margin-top:7px;display:flex;flex-wrap:wrap;gap:6px}",
    ".carol-links a{border:1px solid var(--gold,#f2c47e);color:var(--gold,#f2c47e)!important;border-radius:999px;padding:3px 10px;font-size:12.5px;text-decoration:none}",
    ".carol-azioni{margin-top:8px;display:flex;flex-wrap:wrap;gap:6px}",
    ".carol-azione{background:var(--gold,#f2c47e);color:#14243a;border:1px solid var(--gold,#f2c47e);border-radius:999px;padding:6px 13px;font-size:13px;font-weight:700;cursor:pointer}",
    ".carol-azione:hover{filter:brightness(1.08)}",
    ".carol-azione.secondaria{background:none;color:var(--gold,#f2c47e)}",
    "#carol-suggerimenti{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}",
    ".carol-chip{background:none;border:1px solid var(--line,#30435e);color:var(--muted,#b8c9de);border-radius:999px;padding:5px 11px;font-size:12.5px;cursor:pointer}",
    ".carol-chip:hover{color:#fff;border-color:var(--gold,#f2c47e)}",
    ".carol-chip.scelta{border-color:var(--gold,#f2c47e);color:var(--gold,#f2c47e);font-weight:700}",
    "#carol-form{display:flex;gap:8px;padding:12px 14px;border-top:1px solid var(--line,#30435e);background:var(--panel,#14243a)}",
    "#carol-input{flex:1;background:var(--bg,#0b1423);border:1px solid var(--line,#30435e);border-radius:9px;color:var(--text,#f1f5fb);padding:10px 12px;font-size:14.5px;min-width:0}",
    "#carol-invia{background:#2866bd;border:1px solid #467ed1;color:#fff;border-radius:9px;padding:10px 16px;font-weight:700;cursor:pointer}",
    "#carol-invia:hover{background:#3477d0}",
    "#carol-invito{display:none;align-items:flex-start;gap:9px;background:var(--panel,#14243a);border:1px solid var(--gold,#f2c47e);border-radius:14px;border-bottom-right-radius:4px;padding:11px 12px;margin-bottom:10px;max-width:min(320px,calc(100vw - 24px));box-shadow:0 12px 30px rgba(0,0,0,.5);cursor:pointer}",
    "#carol-invito.visibile{display:flex}",
    "#carol-invito .testo{color:var(--text,#f1f5fb);font-size:14px;line-height:1.4}",
    "#carol-invito-chiudi{background:none;border:none;color:var(--muted,#b8c9de);font-size:17px;line-height:1;cursor:pointer;padding:0 2px;margin-left:auto}",
    "#carol-invito-chiudi:hover{color:#fff}",
    ".carol-icona{display:inline-flex;flex:none;line-height:0}",
    ".carol-icona svg{display:block;width:100%;height:100%}",
    "#carol-bottone .carol-icona{width:28px;height:28px;transition:transform .3s ease}",
    ".carol-occhi{transform-origin:center;transform-box:fill-box;animation:carolOcchi 5s infinite}",
    "@keyframes carolOcchi{0%,91%,95%,100%{transform:scaleY(1)}93%{transform:scaleY(.13)}}",
    ".carol-avatar.pensando .carol-occhi{animation:carolPensa 1.1s ease-in-out infinite}",
    "@keyframes carolPensa{0%,100%{opacity:1}50%{opacity:.35}}",
    "#carol-bottone .carol-icona.anim-salto{animation:carolSalto .8s ease}",
    "#carol-bottone .carol-icona.anim-giro{animation:carolGiro .9s ease}",
    "#carol-bottone .carol-icona.anim-su{animation:carolSalSu 1s ease}",
    "#carol-bottone .carol-icona.anim-giu{animation:carolGiu 1s ease}",
    "@keyframes carolSalto{0%,100%{transform:translateY(0)}35%{transform:translateY(-9px)}70%{transform:translateY(0)}85%{transform:translateY(-3px)}}",
    "@keyframes carolGiro{0%,100%{transform:rotate(0deg)}30%{transform:rotate(-7deg)}65%{transform:rotate(7deg)}}",
    "@keyframes carolSalSu{0%,100%{transform:translateY(0)}40%,70%{transform:translateY(-4px) scale(1.03)}}",
    "@keyframes carolGiu{0%,100%{transform:translateY(0)}40%,70%{transform:translateY(4px) scale(.98)}}",
    ".carol-riga{display:flex;gap:7px;align-items:flex-end;align-self:flex-start;max-width:94%}",
    ".carol-riga .carol-msg{max-width:100%}",
    ".carol-avatar{width:24px;height:24px;margin-bottom:2px}",
    "#carol-testa .carol-avatar{width:32px;height:32px;margin-bottom:0}",
    "#carol-invito .carol-avatar{width:26px;height:26px;margin-bottom:0}",
    ".carol-typing{display:flex;gap:5px;align-items:center;background:var(--panel,#14243a);border:1px solid var(--line,#30435e);border-radius:12px;border-bottom-left-radius:4px;padding:13px 12px}",
    ".carol-typing i{width:7px;height:7px;border-radius:50%;background:var(--gold,#f2c47e);display:block;animation:carolPuntini 1.1s infinite ease-in-out}",
    ".carol-typing i:nth-child(2){animation-delay:.15s}",
    ".carol-typing i:nth-child(3){animation-delay:.3s}",
    "@keyframes carolPuntini{0%,60%,100%{opacity:.25;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}",
    "@media (prefers-reduced-motion: reduce){.carol-occhi,.carol-typing i,#carol-bottone .carol-icona{animation:none!important}}",
    "@media (prefers-reduced-motion: no-preference){#carol-pannello.aperto{animation:carolSu .18s ease-out}@keyframes carolSu{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}}"
  ].join("\n");

  /* Icona vera di Carol dal programma (C-AI_Icona_Ufficiale /
     C-AI_Riposo, app/html/ui-gpt/cai/): quadrato blu notte #101D36,
     arco «C» bianco #E8F4FF, occhi azzurri #387BFF. Gli occhi sono
     nel gruppo .carol-occhi: sbattimento identico al programma. */
  var ICONA = '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Carol"><rect x="10" y="10" width="140" height="140" rx="33" fill="#101D36"/><path d="M120 53 C116 45 110 41 100 41 H62 C48 41 40 49 40 63 V97 C40 111 48 119 62 119 H100 C110 119 116 115 120 107" fill="none" stroke="#E8F4FF" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><g class="carol-occhi"><rect x="64" y="67" width="11" height="25" rx="5.5" fill="#387BFF"/><rect x="92" y="67" width="11" height="25" rx="5.5" fill="#387BFF"/></g></svg>';

  function avvia() {
    if (document.getElementById("carol-widget")) return;
    var stile = document.createElement("style");
    stile.textContent = CSS;
    document.head.appendChild(stile);

    var root = document.createElement("div");
    root.id = "carol-widget";
    root.innerHTML =
      '<div id="carol-pannello" role="dialog" aria-label="Chat con Carol">' +
        '<div id="carol-testa">' +
          '<span class="carol-avatar carol-icona" aria-hidden="true">' + ICONA + '</span>' +
          '<div><div class="nome">Carol</div><div class="sotto">Assistente del sito CarCode — risponde solo con informazioni vere del sito</div></div>' +
          '<button id="carol-chiudi" type="button" aria-label="Chiudi la chat con Carol">&times;</button>' +
        '</div>' +
        '<div id="carol-messaggi" aria-live="polite"></div>' +
        '<div id="carol-suggerimenti"></div>' +
        '<form id="carol-form">' +
          '<input id="carol-input" type="text" autocomplete="off" placeholder="Scrivi una domanda su CarCode…" aria-label="Scrivi una domanda su CarCode">' +
          '<button id="carol-invia" type="submit">Invia</button>' +
        '</form>' +
      '</div>' +
      '<div id="carol-invito" role="button" tabindex="0" aria-label="Carol ti propone un aiuto su questa pagina">' +
        '<span class="carol-avatar carol-icona" aria-hidden="true">' + ICONA + '</span>' +
        '<span class="testo"></span>' +
        '<button id="carol-invito-chiudi" type="button" aria-label="Non mostrare il suggerimento di Carol">&times;</button>' +
      '</div>' +
      '<button id="carol-bottone" type="button" aria-haspopup="dialog" aria-expanded="false">' +
        '<span class="carol-icona" id="carol-icona-bottone" aria-hidden="true">' + ICONA + '</span>' +
        '<span>Chiedi a Carol</span>' +
      '</button>';
    document.body.appendChild(root);

    var pannello = document.getElementById("carol-pannello");
    var bottone = document.getElementById("carol-bottone");
    var chiudi = document.getElementById("carol-chiudi");
    var messaggi = document.getElementById("carol-messaggi");
    var suggerimenti = document.getElementById("carol-suggerimenti");
    var form = document.getElementById("carol-form");
    var input = document.getElementById("carol-input");
    var invito = document.getElementById("carol-invito");
    var invitoChiudi = document.getElementById("carol-invito-chiudi");
    var salutato = false;
    var apertoMai = false;
    var flussoStato = null;

    function eseguiAzione(az, btn) {
      if (az.tipo === "vai") {
        window.location.href = az.href;
      } else if (az.tipo === "esterno") {
        window.open(az.href, "_blank", "noopener");
      } else if (az.tipo === "copia") {
        var fatto = function () {
          if (btn) {
            var prima = btn.textContent;
            btn.textContent = "Copiato";
            setTimeout(function () { btn.textContent = prima; }, 1600);
          }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(az.copia).then(fatto, function () { copiaRipiego(az.copia); fatto(); });
        } else {
          copiaRipiego(az.copia);
          fatto();
        }
      }
    }
    function copiaRipiego(testo) {
      var ta = document.createElement("textarea");
      ta.value = testo;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) { /* il testo resta selezionabile a mano */ }
      document.body.removeChild(ta);
    }

    function aggiungi(testo, chi, links, azioni) {
      var d = document.createElement("div");
      d.className = "carol-msg " + chi;
      d.textContent = testo;
      if (links && links.length) {
        var box = document.createElement("div");
        box.className = "carol-links";
        for (var i = 0; i < links.length; i++) {
          var a = document.createElement("a");
          a.href = links[i].href;
          a.textContent = links[i].testo;
          box.appendChild(a);
        }
        d.appendChild(box);
      }
      if (azioni && azioni.length) {
        var azBox = document.createElement("div");
        azBox.className = "carol-azioni";
        for (var j = 0; j < azioni.length; j++) {
          (function (az) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "carol-azione" + (az.tipo === "copia" ? " secondaria" : "");
            b.textContent = az.testo;
            b.addEventListener("click", function () { eseguiAzione(az, b); });
            azBox.appendChild(b);
          })(azioni[j]);
        }
        d.appendChild(azBox);
      }
      if (chi === "carol") {
        var riga = document.createElement("div");
        riga.className = "carol-riga";
        var av = document.createElement("span");
        av.className = "carol-avatar carol-icona";
        av.setAttribute("aria-hidden", "true");
        av.innerHTML = ICONA;
        riga.appendChild(av);
        riga.appendChild(d);
        messaggi.appendChild(riga);
      } else {
        messaggi.appendChild(d);
      }
      messaggi.scrollTop = messaggi.scrollHeight;
    }

    /* Chip sotto la chat: domande successive dinamiche (funzione
       5) o passi del percorso (funzione 2). Le chip INIZIALI
       restano solo prima del primo messaggio (comportamento
       voluto da Carlo); quelle dinamiche nascono dalla risposta
       appena data e spariscono al messaggio successivo. */
    function mostraChips(voci) {
      suggerimenti.innerHTML = "";
      if (!voci || !voci.length) { suggerimenti.style.display = "none"; return; }
      suggerimenti.style.display = "flex";
      for (var i = 0; i < voci.length; i++) {
        (function (voce) {
          var c = document.createElement("button");
          c.type = "button";
          c.className = "carol-chip" + (voce.classe ? " " + voce.classe : "");
          c.textContent = voce.testo;
          c.addEventListener("click", function () { chiedi(voce.testo); });
          suggerimenti.appendChild(c);
        })(voci[i]);
      }
    }
    function nascondiChips() {
      suggerimenti.innerHTML = "";
      suggerimenti.style.display = "none";
    }

    /* Presenta una risposta di Carol con i tre puntini
       («sta pensando») e poi le sue chip successive. */
    function presenta(r) {
      var riga = document.createElement("div");
      riga.className = "carol-riga";
      var av = document.createElement("span");
      av.className = "carol-avatar carol-icona pensando";
      av.setAttribute("aria-hidden", "true");
      av.innerHTML = ICONA;
      var bol = document.createElement("div");
      bol.className = "carol-typing";
      bol.setAttribute("role", "status");
      bol.setAttribute("aria-label", "Carol sta scrivendo");
      bol.innerHTML = "<i></i><i></i><i></i>";
      riga.appendChild(av);
      riga.appendChild(bol);
      messaggi.appendChild(riga);
      messaggi.scrollTop = messaggi.scrollHeight;
      var attesa = Math.min(1600, Math.max(900, 800 + r.testo.length * 3 + Math.random() * 250));
      setTimeout(function () {
        if (riga.parentNode) riga.parentNode.removeChild(riga);
        aggiungi(r.testo, "carol", r.links, r.azioni);
        if (r._chips) mostraChips(r._chips);
        else if (r.dopo && r.dopo.length) {
          var voci = [];
          for (var i = 0; i < r.dopo.length; i++) voci.push({ testo: r.dopo[i] });
          mostraChips(voci);
        } else {
          nascondiChips();
        }
      }, attesa);
    }

    function chipsFlusso(r) {
      var voci = [];
      for (var i = 0; i < (r.chips || []).length; i++) {
        voci.push({ testo: r.chips[i], classe: r.chips[i] === "Annulla" ? "" : "scelta" });
      }
      return voci;
    }

    function chiedi(testo) {
      var q = String(testo || "").replace(/\s+/g, " ").trim();
      if (!q) return;
      nascondiChips();
      aggiungi(q, "utente", null, null);
      var r;
      if (flussoStato) {
        r = flussoRispondi(flussoStato, q);
        flussoStato = r.stato;
        r._chips = chipsFlusso(r);
        if (!flussoStato && !r._chips.length && r.dopo) {
          var voci = [];
          for (var i = 0; i < r.dopo.length; i++) voci.push({ testo: r.dopo[i] });
          r._chips = voci;
        }
      } else if (eAvvioFlusso(q)) {
        r = flussoInizio();
        flussoStato = r.stato;
        r._chips = chipsFlusso(r);
      } else {
        r = carolRispondi(q);
      }
      presenta(r);
    }

    function apri() {
      pannello.classList.add("aperto");
      bottone.setAttribute("aria-expanded", "true");
      apertoMai = true;
      nascondiInvito();
      if (!salutato) {
        salutato = true;
        aggiungi("Ciao, sono Carol. Chiedimi pure di CarCode: cosa fa, quanto costa la licenza, come si inizia. Rispondo solo con le informazioni vere di questo sito.", "carol", null, null);
        mostraChips([
          { testo: "Quanto costa la licenza?" },
          { testo: "Cosa fa CarCode?" },
          { testo: "Come si inizia?" },
          { testo: "Come funzionano le etichette?" },
          { testo: "Serve un palmare speciale?" },
          { testo: "Aiutami a scegliere", classe: "scelta" }
        ]);
      }
      input.focus();
    }

    function chiudiChat() {
      pannello.classList.remove("aperto");
      bottone.setAttribute("aria-expanded", "false");
      bottone.focus();
    }

    bottone.addEventListener("click", function () {
      if (pannello.classList.contains("aperto")) chiudiChat(); else apri();
    });
    chiudi.addEventListener("click", chiudiChat);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && pannello.classList.contains("aperto")) chiudiChat();
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      chiedi(input.value);
      input.value = "";
      input.focus();
    });

    /* ---------- Presentazione proattiva (funzione 6) ----------
       Dopo ~25 s sulla pagina, UNA sola volta per pagina (mai
       se il pannello e' gia' stato aperto), Carol si affaccia
       con un invito specifico per la pagina. Si chiude da sola
       dopo ~14 s se ignorata; la X la scarta. */
    var nomePagina = (window.location.pathname.split("/").pop() || "");
    var voceInvito = PAGINE_INVITO[nomePagina];
    var invitoTimer = null, invitoNascondiTimer = null;
    function nascondiInvito() {
      invito.classList.remove("visibile");
      if (invitoNascondiTimer) { clearTimeout(invitoNascondiTimer); invitoNascondiTimer = null; }
    }
    if (voceInvito) {
      var chiaveInvito = "carolInvito:" + window.location.pathname;
      var giaVisto = false;
      try { giaVisto = !!window.sessionStorage.getItem(chiaveInvito); } catch (e) { giaVisto = false; }
      if (!giaVisto) {
        invitoTimer = setTimeout(function () {
          if (apertoMai || pannello.classList.contains("aperto") || document.hidden) return;
          try { window.sessionStorage.setItem(chiaveInvito, "1"); } catch (e) { /* pazienza: vale per questa pagina */ }
          invito.querySelector(".testo").textContent = voceInvito.invito;
          invito.classList.add("visibile");
          invitoNascondiTimer = setTimeout(nascondiInvito, 14000);
        }, 25000);
      }
    }
    invitoChiudi.addEventListener("click", function (e) {
      e.stopPropagation();
      nascondiInvito();
    });
    function accettaInvito() {
      if (!invito.classList.contains("visibile")) return;
      nascondiInvito();
      apri();
      if (voceInvito.flusso) {
        var r = flussoInizio();
        flussoStato = r.stato;
        r._chips = chipsFlusso(r);
        presenta(r);
      } else if (voceInvito.domanda) {
        presenta(carolRispondi(voceInvito.domanda));
      }
    }
    invito.addEventListener("click", accettaInvito);
    invito.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); accettaInvito(); }
    });

    /* Saltelli di Carol come nel programma (bridge.js, muoviCai):
       ogni 7–16 secondi l'icona del bottone fa un movimento a
       sorpresa tra salto, giro, su e giu'. Pausa mentre il
       pannello e' aperto (uso attivo: non deve distrarre) e
       quando la pagina e' nascosta; mai con reduced-motion. */
    var iconaBottone = document.getElementById("carol-icona-bottone");
    var animazioni = ["anim-salto", "anim-giro", "anim-su", "anim-giu"];
    if (iconaBottone && window.matchMedia && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var muoviCarol = function () {
        if (!document.hidden && !pannello.classList.contains("aperto") && iconaBottone.isConnected) {
          var classe = animazioni[Math.floor(Math.random() * animazioni.length)];
          for (var j = 0; j < animazioni.length; j++) iconaBottone.classList.remove(animazioni[j]);
          void iconaBottone.offsetWidth;
          iconaBottone.classList.add(classe);
          setTimeout(function () { iconaBottone.classList.remove(classe); }, 1100);
        }
        setTimeout(muoviCarol, 7000 + Math.random() * 9000);
      };
      setTimeout(muoviCarol, 5000 + Math.random() * 6000);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", avvia);
  } else {
    avvia();
  }
})();
