/* Carol sul sito — chat visitatori di carcode.it (2026-12-27).
   Motore a regole 100% statico nel browser: risponde SOLO con i
   fatti veri qui sotto (stessa base di cai_sito.py / carol_sito_base.json).
   Nessun servizio esterno, nessun costo, nessun dato raccolto.
   Fuori base: rimando onesto a Contatti / Richiedi licenza.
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

  /* SOLO fatti veri del prodotto e del sito. Niente numeri di
     versione. Licenza nella forma pubblica: «gratuita». */
  var BASE = [
    {
      chiavi: ["quanto costa", "costo", "prezzo", "licenza", "gratis", "gratuito", "gratuita", "abbonamento", "pagare", "costa"],
      risposta: "La licenza aziendale di CarCode è gratuita: niente abbonamenti mensili e niente funzioni a pagamento. Per iniziare basta compilare il modulo nella pagina «Richiedi licenza».",
      links: [{ testo: "Richiedi licenza", href: "richiedi-attivazione.html" }]
    },
    {
      chiavi: ["cosa fa", "cos'e", "a cosa serve", "programma", "software", "gestionale", "carcode"],
      risposta: "CarCode aiuta chi vende online a preparare gli ordini: dal PDF con gli ordini alla spedizione, passando per il prelievo in magazzino con i palmari. È composto da CarCode per Windows, dall'app Scanner e dall'app Pack per i telefoni Android.",
      links: [{ testo: "Tutte le funzionalità", href: "funzionalita.html" }]
    },
    {
      chiavi: ["scanner professionale", "palmare professionale", "apparecchiatura", "attrezzatura", "hardware", "devo comprare", "cosa devo comprare", "serve comprare"],
      risposta: "Nessuna apparecchiatura da comprare: CarCode gira su ciò che un magazzino ha già — un normale PC Windows e normali telefoni Android. Niente scanner professionali da acquistare e niente postazioni dedicate."
    },
    {
      chiavi: ["scanner", "palmare", "palmari", "telefono", "android"],
      risposta: "Per il prelievo in magazzino si usa l'app Scanner su un normale telefono Android: gli ordini arrivano dal computer e l'operatore conferma taglia e colore di ogni articolo. La chiusura dei pacchi si fa con l'app Pack, sempre su Android.",
      links: [{ testo: "Come funziona", href: "come-funziona.html" }]
    },
    {
      chiavi: ["pack", "chiusura", "pacchi", "stazione"],
      risposta: "L'app Pack è la stazione di chiusura: lì l'ordine si chiude davvero, dopo il ricontrollo degli articoli prelevati con lo Scanner."
    },
    {
      chiavi: ["windows", "computer", "pc", "installare", "installazione", "requisiti", "scaricare", "download"],
      risposta: "CarCode per Windows si installa con un solo file e un doppio clic, su un normale PC Windows: niente passaggi tecnici e niente finestre nere. Dalla pagina Hybrid del sito scarichi l'installazione.",
      links: [{ testo: "Pagina Hybrid", href: "hybrid.html" }]
    },
    {
      chiavi: ["etichette", "spedizione", "corriere", "spedire"],
      risposta: "CarCode prepara le spedizioni e abbina ogni etichetta del corriere al suo pacco, per nome e indirizzo: gli abbinamenti sicuri li fa da solo, quelli dubbi li sceglie l'operatore."
    },
    {
      chiavi: ["magazzino", "giacenze", "scorte", "inventario"],
      risposta: "Il Magazzino di CarCode tiene articoli, varianti (taglie e colori), quantità e depositi, sincronizzato sul foglio aziendale: ogni azienda vede solo i suoi dati."
    },
    {
      chiavi: ["carol", "c-ai", "assistente", "intelligenza"],
      risposta: "Dentro CarCode c'è Carol, l'assistente che risponde su ordini, magazzino e spedizioni usando solo i dati veri dell'azienda, e impara le parole e le abitudini di chi la usa. Lavora in locale, sul computer dell'azienda. Sono io: questa è la mia versione per i visitatori del sito.",
      links: [{ testo: "La pagina di Carol (C-AI)", href: "c-ai.html" }]
    },
    {
      chiavi: ["come si inizia", "iniziare", "prova", "provare", "attivazione", "richiedi", "iniziamo", "partire"],
      risposta: "Per iniziare: dalla pagina «Richiedi licenza» del sito compili il modulo, ricevi il codice di attivazione e installi il programma con un doppio clic. La licenza è gratuita.",
      links: [
        { testo: "Come si inizia", href: "come-si-inizia.html" },
        { testo: "Richiedi licenza", href: "richiedi-attivazione.html" }
      ]
    },
    {
      chiavi: ["dati", "privacy", "sicurezza", "google", "foglio", "cloud"],
      risposta: "Ogni azienda entra con il suo account Google e i suoi dati restano suoi, nel suo archivio: le aziende non vedono mai i dati delle altre.",
      links: [{ testo: "Informativa privacy", href: "privacy.html" }]
    },
    {
      chiavi: ["amazon", "ebay", "marketplace", "shopify", "ordini da"],
      risposta: "CarCode lavora sugli ordini che arrivano dai canali di vendita (fogli PDF e distinte): li elabora, li manda ai palmari per il prelievo e prepara le spedizioni."
    },
    {
      chiavi: ["classic", "hybrid", "differenza", "differenze", "quale scelgo", "due linee"],
      risposta: "CarCode vive in due linee che convivono: Hybrid, la linea di punta, con interfacce leggere e veloci pensate per adattarsi a ogni computer; e Classic, il programma classico originale, affidabile e in produzione nelle aziende. La licenza aziendale è comune.",
      links: [
        { testo: "Scopri Hybrid", href: "hybrid.html" },
        { testo: "Il ramo Classic", href: "applicazioni.html" }
      ]
    },
    {
      chiavi: ["contatti", "contattare", "email", "aiuto", "supporto", "assistenza", "telefono di"],
      risposta: "Per contattarci: pagina Contatti del sito, oppure email a carcodesync@gmail.com.",
      links: [{ testo: "Pagina Contatti", href: "contatti.html" }]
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

  /* Risposta di Carol: SOLO dalla base. Ritorna
     {testo, links} — links puo' essere vuoto. */
  function carolRispondi(domanda) {
    var norm = " " + normalizza(domanda) + " ";
    var voce = cerca(BASE, norm) || cerca(CONVERSAZIONE, norm);
    if (!voce) return { testo: CONTATTO_TESTO, links: CONTATTO_LINKS };
    return { testo: voce.risposta, links: voce.links || [] };
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { rispondi: carolRispondi, BASE: BASE };
    return;
  }
  if (typeof document === "undefined") return;
  if (document.getElementById("carol-widget")) return;

  var CSS = [
    "#carol-widget{position:fixed;right:16px;bottom:16px;z-index:9999;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}",
    "#carol-bottone{display:inline-flex;align-items:center;gap:9px;background:var(--panel,#14243a);color:var(--gold,#f2c47e);border:1px solid var(--gold,#f2c47e);border-radius:999px;padding:12px 18px;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.45)}",
    "#carol-bottone:hover{background:#1b3050}",
    "#carol-bottone:focus-visible,#carol-invia:focus-visible,#carol-chiudi:focus-visible,#carol-input:focus-visible{outline:3px solid var(--gold,#f2c47e);outline-offset:2px}",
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
    "#carol-suggerimenti{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}",
    ".carol-chip{background:none;border:1px solid var(--line,#30435e);color:var(--muted,#b8c9de);border-radius:999px;padding:5px 11px;font-size:12.5px;cursor:pointer}",
    ".carol-chip:hover{color:#fff;border-color:var(--gold,#f2c47e)}",
    "#carol-form{display:flex;gap:8px;padding:12px 14px;border-top:1px solid var(--line,#30435e);background:var(--panel,#14243a)}",
    "#carol-input{flex:1;background:var(--bg,#0b1423);border:1px solid var(--line,#30435e);border-radius:9px;color:var(--text,#f1f5fb);padding:10px 12px;font-size:14.5px;min-width:0}",
    "#carol-invia{background:#2866bd;border:1px solid #467ed1;color:#fff;border-radius:9px;padding:10px 16px;font-weight:700;cursor:pointer}",
    "#carol-invia:hover{background:#3477d0}",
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
    var salutato = false;

    function aggiungi(testo, chi, links) {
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
      if (chi === "carol") {
        /* Riga con l'avatar vero di Carol accanto alla bolla. */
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

    function chiedi(testo) {
      var q = String(testo || "").replace(/\s+/g, " ").trim();
      if (!q) return;
      /* I suggerimenti servono solo per partire: al primo
         messaggio (scritto o da chip) la barra sparisce e non
         torna piu' per questa sessione di pagina (Carlo,
         2026-12-27: non devono restare fissi sotto la chat). */
      suggerimenti.style.display = "none";
      aggiungi(q, "utente", null);
      var r = carolRispondi(q);
      /* «Carol sta pensando»: bolla con i tre puntini dorati, come
         l'indicatore .cai-typing del programma; mentre aspetta,
         gli occhi dell'avatar pulsano (stato Elaborazione del
         programma). L'attesa e' breve e proporzionata alla
         risposta; chiudere il pannello non la blocca: il
         timeout sostituisce comunque i puntini con la risposta. */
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
        aggiungi(r.testo, "carol", r.links);
      }, attesa);
    }

    function apri() {
      pannello.classList.add("aperto");
      bottone.setAttribute("aria-expanded", "true");
      if (!salutato) {
        salutato = true;
        aggiungi("Ciao, sono Carol. Chiedimi pure di CarCode: cosa fa, quanto costa la licenza, come si inizia. Rispondo solo con le informazioni vere di questo sito.", "carol", null);
        var domande = ["Quanto costa la licenza?", "Cosa fa CarCode?", "Come si inizia?", "Come funzionano le etichette?", "Serve un palmare speciale?"];
        for (var i = 0; i < domande.length; i++) {
          (function (q) {
            var c = document.createElement("button");
            c.type = "button";
            c.className = "carol-chip";
            c.textContent = q;
            c.addEventListener("click", function () { chiedi(q); });
            suggerimenti.appendChild(c);
          })(domande[i]);
        }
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
