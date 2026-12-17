# CarCode Sync — revisione sito v2 (locale, non pubblicata)

Revisione professionale corretta secondo l'indicazione vincolante di Carlo: il sito racconta la sua applicazione CarCode reale, non il prototipo generico creato dall'assistente, e non elimina la voce licenze né i contenuti già inseriti. La licenza è necessaria per iniziare.

## Pagine originali preservate

Tutte le pagine della copia originale sono presenti:

- `index.html`
- `applicazioni.html`
- `attivatore.html`
- `come-funziona.html`
- `contatti.html`
- `destinatari.html`
- `funzionalita.html`
- `pack.html`
- `privacy.html` — testo legale originale mantenuto
- `progetto.html`
- `richiedi-attivazione.html` — modulo originale mantenuto
- `scanner.html`
- `termini.html` — testo legale originale mantenuto
- `windows.html`
- `google918cf98d69d8b4aa.html`
- `.nojekyll`
- asset originali: logo, copertina, ecosistema, anteprime Windows/Scanner/Pack/Attivatore, `downloads.js`, `richiesta.js`, stile originale come base

Pagine aggiunte, senza sostituire quelle originali:

- `come-si-inizia.html`
- `stato-progetto.html`
- `demo.html`

Sono stati rimossi dalla revisione gli asset del prototipo generico dell'assistente (`demo-windows.png`, `demo-android.png`, video demo generico e cartella `app/` predisposta), perché potevano confondere CarCode reale con una demo separata.

## Licenze

Le licenze sono in primo piano in navigazione (`Licenze`), hero homepage, sezione licenza originale, Applicazioni, Attivatore, Come si inizia, Stato progetto, Demo e pagine pertinenti:

- licenza necessaria per iniziare;
- primi 3 anni gratuiti dall'attivazione;
- poi 150 € all'anno;
- fino a 2 PC Windows, 3 Scanner Android e 1 postazione Pack inclusi;
- limiti ampliabili dall'amministratore;
- pagina Attivatore e modulo Richiedi attivazione preservati.

## Allineamento all'app CarCode reale

Testi allineati al rapporto `RAPPORTO-CARCODE-WINDOWS.md` basato sul pacchetto 8.5.21 fornito da Carlo e sull'aggiornamento pubblico 8.5.34 analizzato staticamente:

- CarCode+ come centro operativo documentale Windows;
- lotti di PDF ordine testuali, overlay PDF, storico locale 168 ore, niente OCR integrato dichiarato;
- luoghi/serie di prelievo 100/200/300/400, articoli, parole chiave, gruppi, regole programmabili e Prova titolo;
- separazione STANDARD/PRIME, doppi ordini, zone speciali di spedizione/isole;
- archivio SKU/varianti e trasmissione lotto a CarCode Scanner;
- Pack 1.17 come controllo finale pubblicato, in collaudo su postazioni reali;
- lettori Shopify, Amazon, eBay e TikTok Shop in sola lettura e in collaudo, nessun write-back evasione/tracking;
- WooCommerce non implementato;
- Spedisci.online per preventivi e LDV PDF Italia monocollo con conferma addebito, ristampa e recupero tracking, con limiti dichiarati;
- Google Sheets per SKU/varianti, configurazione luoghi/regole e replica tra PC quando configurata, senza promettere sincronizzazione nativa Drive;
- verifica licenza online e dispositivi autorizzati;
- distinzione tra disponibile/in collaudo/in sviluppo, senza date inventate.

Alcune frasi originali sono state integrate con precisazioni di accuratezza (per esempio Google Sheets invece di Drive generico e stato reale dei lettori marketplace), senza cancellare le sezioni o i contenuti di Carlo. I placeholder “Verifica download…” sono stati sostituiti da testi di stato significativi anche se JavaScript o la verifica release non sono disponibili.

## Migliorie

- Hero orientata al risultato, con licenza e CTA visibili subito.
- Sezione sul cuore reale di CarCode+: luoghi, regole, Prova titolo, anomalie e passaggio allo Scanner.
- Demo del flusso con anteprime illustrative originali dell'ecosistema CarCode, etichettate come illustrative.
- Pagine Come si inizia e Stato progetto.
- Navigazione coerente desktop/mobile con voce Licenze.
- Meta description, canonical, Open Graph/Twitter, robots e sitemap aggiornata con tutte le pagine pubbliche.
- Accessibilità: skip link, semantica, focus visibile, alt text, contrasto, reduced motion e layout responsive ereditati/migliorati.

## Verifiche locali eseguite

- Confronto file: nessun file originale mancante nella revisione.
- `privacy.html` e `termini.html`: contenuto `<main>` identico all'originale.
- Link e riferimenti interni HTML/CSS: nessun riferimento rotto rilevato.
- Ricerca termini: nessun riferimento a prototipo generico, PWA demo o placeholder di verifica download nelle pagine HTML.
- Licenze: voce in navigazione e footer Attivatore presenti in tutte le pagine pubbliche; condizioni 3 anni/150 €/limiti presenti nelle pagine pertinenti.
- Screenshot homepage desktop e mobile generati localmente e ispezionati visivamente:
  - `~/workspace/your_files/carcode-home-desktop-v2.png`
  - `~/workspace/your_files/carcode-home-mobile-v2.png`

## ZIP

Archivio completo locale:

- `~/workspace/your_files/carcode-website-aggiornato-v2.zip`

Lo ZIP esclude `.git` e file temporanei, ma include `.nojekyll` e il file di verifica Google.

## Prima di pubblicare

1. Carlo deve approvare testi, stato funzioni, download e condizioni licenza.
2. Pubblicare solo tramite accesso sicuro al repository GitHub; non inviare password o token in chat.
3. Dopo la pubblicazione controllare GitHub Pages, link interni, download release, modulo attivazione, sitemap e anteprime social.
4. Sostituire in futuro le anteprime illustrative con screenshot reali demo senza dati personali, ordini, SKU, licenze o percorsi locali.
5. Allineare eventuali riferimenti in-app a dominio, privacy, termini e assistenza con le versioni pubblicate.


## Coerenza versioni pubblicate (audit storico 2026-12-14; superato dall’allineamento del 17 dicembre 2026)

- Versioni mostrate sul sito = ultime pubblicate: Windows **8.5.67**, Scanner **3.0.10**, Pack **1.17**. Nessuna versione locale non pubblicata (8.5.66 / 3.0.11 / 1.16) deve comparire nelle pagine finché Carlo non autorizza la pubblicazione.
- Ogni pulsante download ha un fallback statico alla release pubblicata (funziona senza JavaScript e se l'API GitHub non risponde); `assets/downloads.js` aggiorna pulsante/versione solo da una release Latest verificata e conserva il fallback in caso di errore.
- Pack non è più descritto come «in sviluppo / nessun download»: è pubblicato e in collaudo su postazioni reali, senza promettere prova reale completata. Attivatore resta riservato, senza download pubblico.
- Lo ZIP Windows contiene sia aggiornamento cumulativo da 8.5.7 in poi sia installazione pulita: il sito non deve dire che la prima installazione non è disponibile.
- Licenze preservate ovunque: voce in navigazione, 3 anni gratuiti, poi 150 €/anno, limiti dispositivi.

## Allineamento del 17 dicembre 2026

- Windows Classic pubblicato: **8.5.49**, verificato nella release Latest. Le versioni Classic 8.5.62–8.5.67 non sono più disponibili; 8.5.84 Classic è locale. La build distinta `8.5.84-hybrid.5` risulta nel canale Hybrid, reso pubblico il 17 dicembre 2026 su autorizzazione di Carlo.
- Google ospita l’archivio ordini completo dell’azienda, da cui Scanner e Pack ricevono gli ordini anche a Windows spento.
- Scanner Classic conferma tramite server; conferma locale immediata e coda offline appartengono a Scanner Hybrid.
- Guida chiusura in sequenza: solo Pack Hybrid, non Pack Classic 1.17.
- Attivatore unico blu 3.7.9: distinzione dispositivi Classic/Hybrid prevista per la prossima firma unica, non ancora attiva.

## i18n readiness (sito)

- Stato attuale: sito solo italiano (`lang="it"`, `og:locale it_IT`, nessun `hreflang`): corretto finché non esistono traduzioni reali; non aggiungere hreflang a pagine inesistenti.
- Pronto per l'integrazione: testi in HTML statico separati da CSS/JS, un solo foglio di stile, meta/canonical/OG uniformi su tutte le pagine pubbliche.
- Quando si tradurrà: cartelle `/en/ /fr/ /de/ /es/ /pt/` con le stesse pagine, `lang` e `og:locale` per lingua, `hreflang` reciproci + `x-default`, sitemap con alternates, fallback download identici (le release non cambiano per lingua), revisione madrelingua prima della pubblicazione. Cataloghi app già preparati a parte (it/en/fr/de/es/pt) non sono ancora integrati nelle build.


## Struttura a due rami Classic / Hybrid (2026-12-17)

Il sito è organizzato in **due rami permanenti**, che partono dalla home:

- **Home (`index.html`)**: in alto, subito dopo l’intestazione, la scelta tra i due rami (pannelli «CarCode Classic» e «CarCode Hybrid»). Da lì si entra in ciascun ramo.
- **Ramo Classic**: le pagine originali delle app — `applicazioni.html` (panoramica del ramo), `windows.html`, `scanner.html`, `pack.html`. Ogni pagina app porta il badge «Ramo Classic» e il collegamento per passare al ramo Hybrid; la voce «Hybrid» è presente nella navigazione di tutte le pagine.
- **Ramo Hybrid**: `hybrid.html` è la home del ramo. Pagine dedicate: `windows-hybrid.html`, `scanner-hybrid.html`, `pack-hybrid.html`, `supervisor-hybrid.html`. Ogni pagina Hybrid porta il badge «Ramo Hybrid», la navigazione interna del ramo e il collegamento per tornare al ramo Classic.
- **Pagine condivise** (comuni ai due rami, non duplicate): `attivatore.html`, `richiedi-attivazione.html` (Licenze), `privacy.html`, `termini.html`, `contatti.html`, `come-funziona.html`, `come-si-inizia.html`, `destinatari.html`, `funzionalita.html`, `progetto.html`, `guida-installazione-attivazione.html`.

**Regola permanente**: ogni futura modifica al sito deve mantenere entrambi i rami. La parte Hybrid (home del ramo e pagine app) non deve sparire quando le pagine cambiano: se si rigenera o si riscrive una pagina, vanno conservati la scelta dei rami in home, i badge di ramo, le navigazioni dei due rami e i collegamenti incrociati Classic ↔ Hybrid. Le icone Hybrid sono quelle ufficiali con base rossa (mai ridisegnate) e le immagini pubblicate sono solo schermate reali delle app.
