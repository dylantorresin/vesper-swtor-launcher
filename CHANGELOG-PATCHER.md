# Changelog Pubblico — Vesper Launcher (`Windows x64`)

Storico pubblico delle versioni dell'applicazione desktop **Vesper Launcher** su GitHub Releases e Microsoft Store, dalla più recente alla prima.

> Fonte canonica delle note pubbliche del launcher (sincronizzata come `CHANGELOG-PATCHER.md` su **[dylantorresin/vesper-lotro-launcher](https://github.com/dylantorresin/vesper-lotro-launcher/releases/latest)**).  
> Per le revisioni dei testi in gioco vedi **[Changelog Traduzione (`CHANGELOG-TRADUZIONE.md`)](CHANGELOG-TRADUZIONE.md)**.

---

## Versioni rilasciate

### `v2.3.1` *(1° gennaio 2027 — in rilascio su Microsoft Store; distribuzione esclusiva MSIX)*
- **Home rinnovata & contatore community live (100% anonimo)**: rimossi i pulsanti ridondanti sulle card della Home per dare più respiro alle copertine (basta un clic sulla card per aprire LOTRO o SWTOR) e aggiunti i contatori aggregati live **Installazioni uniche** e **Pacchetti scaricati** (`Testi`, `Mappe`, `Schermate`, `Video`), senza raccolta di IP o dati personali e disattivabili in qualsiasi momento da *Impostazioni → Configurazione avanzata*.
- **Restyling «Statistiche per nerd»**: nuove schede più leggibili e simpatiche per LOTRO e SWTOR con frasi a rotazione, **Parole tradotte** (milioni di parole con paragoni a tema) e stato dei pacchetti community.
- **Memoria posizione multi-monitor**: il launcher ricorda l'ultimo monitor, la posizione e lo stato massimizzato della finestra alla riapertura (con ritorno automatico sul display principale se lo schermo secondario viene scollegato).
- **Splash screen più godibile (`4 s`) & supporto su Discord**: durata dello splash *Hero Cruise* portata a `4,0 s` per leggere con calma le frasi d'avvio, e pulsante **`Segnala Problema`** collegato direttamente al server **Discord Community**.
- **Area Traduttori (Glossario & QA)**: gli amministratori possono modificare, spostare di sezione (incluse *Nomi propri invariati* e *Traduzioni vietate*) ed eliminare direttamente le voci del Glossario; ripuliti i badge delle campagne di controllo qualità in **`QA Vesper`**.

### `v2.3.0` *(29 dicembre 2026 — live su Microsoft Store; distribuzione esclusiva MSIX)*
- **Nuova schermata di avvio animata «Hero Cruise»**: finestra floating dedicata con Vesper nello spazio davanti alla Luna, tipografia `Exo 2`, 4 frasi divertenti casuali ad ogni avvio sincronizzate con il caricamento reale dell'app e pieno supporto *Movimento ridotto*.
- **Fix installazione Mappe LOTRO su archivi frammentati**: risolto l'errore `Payload troncato ... letti 496 byte` durante l'applicazione o il backup delle mappe regionali sui client LOTRO aggiornati nel tempo con file `.dat` frammentati.
- **Aggiornamento `Riconoscimenti`**: aggiornata la dicitura del team nella finestra `Riconoscimenti` (`Owner, Sviluppatore & Traduzione · Vesper Projects™`).

### `v2.2.3` *(26 dicembre 2026 — live su Microsoft Store; distribuzione esclusiva MSIX)*
- **Fix rilevamento launcher EA/Broadsword di SWTOR**: risolto il problema che impediva la comparsa dell'avviso e dei 3 passi dedicati su alcune installazioni standalone EA/Broadsword (dovuto alla DLL condivisa `steam_api64.dll` presente anche nel client EA).
- **Istruzioni più chiare, aggiornamenti traduzione e cambio genere M/F**: specificato chiaramente che il Passo 1 si fa una volta sola (o quando esce una nuova revisione della traduzione, cambi genere **Maschile / Femminile** o modifichi i moduli opzionali), mentre i Passi 2 e 3 vanno ripetuti a ogni partita (~1 secondo, zero riscaricamenti); aggiunti avvisi dedicati per cambio genere e contenuti opzionali.
- **Visibilità e selettore manuale**: aggiunta la modalità rilevata in *Statistiche per nerd* e il selettore manuale `Auto / Steam / EA / Broadsword (Standalone)` in *Opzioni avanzate*.

### `v2.2.2` *(26 dicembre 2026 — live su Microsoft Store; distribuzione esclusiva MSIX)*
- **Modalità dedicata per il launcher standalone EA/Broadsword di SWTOR (`SSN`/`BitRaider`)**: rilevamento automatico delle installazioni non-Steam con **guida pop-up dedicata** e flusso in 3 passi (*Prepara i file italiani* → *Apri launcher SWTOR in inglese* → *Attiva Italiano ora* a pulsante **PLAY** acceso), evitando il download di ~3 GB al login.
- **Scelta rapida primo avvio & auto-ripristino facoltativo**: sulle installazioni standalone EA/Broadsword nuove partono selezionati solo i testi di gioco; puoi chiudere Vesper subito dopo aver premuto **PLAY**, oppure lasciarlo ridotto a icona per rimettere automaticamente i file inglesi alla chiusura di SWTOR.
- **Note di rilascio più leggibili**: elenco puntato compatto in primo piano con tendina richiudibile *Mostra dettagli completi* per gli aggiornamenti tecnici estesi (LOTRO e SWTOR).

### `v2.2.1` *(24 dicembre 2026 — live su Microsoft Store; distribuzione esclusiva MSIX)*
- **Fix aggiornamento SWTOR dopo patch Steam**: risolto un problema che poteva disallineare il backup inglese locale (`en_original.tor.bak`) dopo un update ufficiale di *Star Wars: The Old Republic* seguito da un ripristino inglese; ora il backup si riallinea automaticamente e, in caso di file corrotti o fuori sincrono, appare un avviso chiaro con i passi da seguire su Steam/EA.
- **Log diagnostico locale (100% offline)**: aggiunto un registro locale rotativo (max 2 MB, zero invio automatico di dati e credenziali oscurate) con i nuovi pulsanti **`Apri cartella log`** / **`Esporta log…`** in *Impostazioni* e **`Esporta log`** nel footer per allegarlo facilmente alle segnalazioni.
- **Cursori tematici migliorati e 4 armi iconiche LOTRO**: corretto il bug che faceva sparire o non applicava il cursore personalizzato in alcune schermate (ora persistente ovunque, inclusa l'Area Traduttori, con anteprima icone e cambio automatico per gioco) e introdotte 4 nuove icone ben distinte per LOTRO (*Spada di Aragorn*, *Lama di Legolas*, *Ascia di Gimli* e *Bastone di Gandalf*).
- **Rinomina `Crediti` → `Riconoscimenti`**: aggiornata la voce nel footer e il titolo della finestra informativa per evitare confusione con la valuta di gioco di SWTOR.

### `v2.2.0` *(23 dicembre 2026 — live su Microsoft Store; distribuzione esclusiva MSIX)*
- **Area Traduttori più rapida e Glossario affidabile**: abilitati pooling delle connessioni e compressione gzip, render progressivo all'apertura dell'Hub e risolto il blocco di caricamento infinito del Glossario (ora con cache per gioco e tasto *Riprova*).
- **Rilevamento automatico potenziato & selezione cartella guidata**: scansione di tutti i dischi fissi/rimovibili montati e delle chiavi EA App/Broadsword/Steam; il selettore manuale ora accetta direttamente la cartella principale del gioco (con istruzioni chiare se sbagli cartella).
- **Ottimizzazione spazio su disco**: eliminazione automatica degli archivi di download dei video (~1 GB) dopo l'installazione verificata su LOTRO e SWTOR, più opzione dedicata nelle Impostazioni per saltare il backup dei video originali EN su SWTOR (risparmiando un altro ~1 GB; ripristinabili da Steam/EA).
- **Rilevamento automatico patch Steam/launcher & riapplicazione forzata**: `Controlla aggiornamenti`, cambio scheda `Giocatore` e ritorno sulla finestra verificano sempre lo stato reale dei file su disco (rilevando anche eventuali sovrascritture dei video intro di SWTOR) con avviso **`Riallinea Traduzione Italiana`** e pulsante **`Forza riapplicazione (OTA)`** in *Opzioni avanzate*.
- **Gerarchia `Owner`/`Admin` & rilascio OTA autonomo**: nuovi permessi granulari per la gestione utenti, flusso guidato in 2 passi (*Crea e verifica* → *Pubblica online*) con barra di avanzamento in tempo reale e conferma esplicita.
- **Miglioramenti UI/UX, avviso iniziale e cursori tematici**: aggiunto avviso iniziale informativo con *"Non visualizzare più"*, aggiornati i **Crediti** (*Responsabile Traduzione & Revisione*), note di rilascio in elenco puntato, pulsante `✓ Traduzione aggiornata`, guida comandi chat `/` anche per SWTOR, banner operazioni contestuale, menu a tendina sempre in primo piano, Impostazioni riordinate e **cursori SVG originali opzionali** (spade laser su SWTOR e spade su LOTRO, disabilitati di default).

### `v2.1.0` *(22 dicembre 2026 — aggiornamento su Microsoft Store; distribuzione esclusiva MSIX)*
- **Accesso libero a tutte le aree**: ora puoi aprire sia **Giocatore** sia **Area Traduttori** per *LOTRO* e *SWTOR* anche su un PC dove il gioco non è installato. Le card mantengono lo stato *Non installato* e i tasti per individuare manualmente o rieseguire la scansione della cartella, mentre i pulsanti di installazione restano protetti finché non selezioni il percorso di gioco.
- **Nuova ricerca a 3 modalità nell'Area Traduttori**: il vecchio filtro *Esatta (Aa)* è stato sostituito dal selettore **`Contiene` · `Esatta (Aa) ovunque` · `Solo esatta (Aa)`**, attivo sia in ricerca sia nell'esportazione JSON (in parità tra LOTRO e SWTOR), per trovare parole esatte anche dentro frasi lunghe senza falsi positivi.
- **Esportazione JSON del solo contesto**: nuovo pulsante **`Esporta contesto JSON`** nel pannello Contesto (e nel menu **`JSON ▾`**) per scaricare un singolo dialogo o file nell'ordine esatto di lettura e reimportarlo come bozze con controllo duplicati e conflitti.
- **Area Traduttori drasticamente più veloce (LOTRO + SWTOR)**: eliminati i caricamenti doppi all'avvio del launcher e potenziati i server **Vesper Translate Hub** (categorie grandi fino a `10×` più rapide e maggiore fluidità in multi-login).
- **Nuova finestra `Crediti` nel footer**: sezione dedicata al team (**Vesper Projects™** e collaborazione **Language Pack Italia**) con spazio predisposto per *Parlano di Noi*.
- **Schermata di caricamento SWTOR `v2` (OTA)**: nuova versione di *Maestri della Forza* con loghi **SWTOR Italia**, **Vesper Projects™** e **Language Pack Italia** subito scaricabile via aggiornamento moduli.

### `v2.0.7` *(21 dicembre 2026 — aggiornamento su Microsoft Store; distribuzione esclusiva MSIX)*
- **Nuovo modulo opzionale *Schermata di caricamento* per *Star Wars: The Old Republic* (`8.0`)**: aggiunta nella scheda **SWTOR → Traduzione Italiana** la scelta dedicata per installare o rimuovere la schermata iniziale localizzata **«Maestri della Forza»** con logo **SWTOR Italia** (`swtor/retailclient/LoadingScreens/LoadingScreen.jpg`, ~552 KB su `assets-v1`).
- **Backup EN automatico & rilevamento sovrascritture**: `Vesper Launcher` salva automaticamente l'originale inglese, rileva via SHA-256 se Steam o una patch di Broadsword sovrascrivono `LoadingScreen.jpg` proponendo il riallineamento in 1 clic, e ripristina la schermata originale insieme ai file del gioco.

### `v2.0.6` *(20 dicembre 2026 — aggiornamento su Microsoft Store; distribuzione esclusiva MSIX)*
- **Nuovo selettore *Genere personaggio* (`Maschile / Femminile`) per *Star Wars: The Old Republic***: aggiunta la scelta esplicita **Maschile / Femminile** nella scheda **SWTOR → Traduzione Italiana** (con popup di conferma prima di installare o aggiornare), così dialoghi e scelte in gioco risultano davvero accordati al genere del tuo PG usando lo stesso unico pacchetto OTA **`texts-8.0-r5+`**.
- **Cambio `Maschile ↔ Femminile` in 1 clic**: passare da un genere all'altro aggiorna automaticamente il gioco dal backup locale senza dover prima ripristinare i file inglesi.

### `v2.0.5` *(20 dicembre 2026 — aggiornamento su Microsoft Store; distribuzione esclusiva MSIX)*
- **Supporto nativo dual-slot M/F (`0x46`/`0x51`) per *Star Wars: The Old Republic* (`texts-8.0-r5`+)**: da **`v2.0.5`**, un unico pacchetto traduzione SWTOR include sia il canale maschile sia il canale femminile nativo del gioco — `Vesper Launcher` inserisce e aggiorna automaticamente gli slot femminili `0x46`/`0x51` e li rimuove in modo pulito durante il ripristino inglese.
- **Collegamento ufficiale `swtoritalia.it`**: aggiunti il pulsante **`swtoritalia.it`** sulla card Home di SWTOR e il link nel footer delle viste SWTOR.
- **Intervalli di lunghezza nel filtro Hub SWTOR**: aggiunti i range reali di caratteri (`1–15`, `16–60`, `61–199`, `200–599`, `600+ car.`) nel menu a tendina SWTOR.

### `v2.0.4` *(20 dicembre 2026 — aggiornamento su Microsoft Store; distribuzione esclusiva MSIX)*
- **Vesper Translate Hub — ricerca `Solo IT`, import JSON e file grandi**: nuovo menu **`EN + IT` / `Solo IT` / `Solo EN`** nella ricerca e nell'esportazione JSON (portata fino a `25.000` righe), nuovo pulsante **`Importa JSON`** per revisori con anteprima e conferma delle bozze, e caricamento centrato del contesto anche sui file più grandi (`.stb` oltre `2.000` righe).
- **Glossario e stabilità sessioni migliorati**: pieno supporto alla freccia `->` nelle note contestuali LOTRO, consultazione in sola lettura dei termini vietati SWTOR con avviso Title Case, preservazione delle credenziali salvate (**Ricordami**) alla scadenza automatica della sessione, validazione live della variante femminile (`text_it_f`) e protezione da errori HTML temporanei o test bozze a `0` righe.
- **Editor SWTOR e barra Hub più puliti**: nuovi indicatori per gli a-capo invisibili (`↵`) con contatore live IT/EN, codici di errore/avviso del validatore tradotti in italiano chiaro, fasce lunghezza dedicate a SWTOR (`Cortissimo`–`Lungo`) e barra traduttori snellita con i nuovi menu a tendina **`Altro ▾`** e **`JSON ▾`**.

### `v2.0.3` *(15 dicembre 2026 — distribuzione esclusiva MSIX)*
- **Modulo opzionale *Video intro di classe* (`8/8`) per *Star Wars: The Old Republic* (`8.0+`)**: introdotto nella scheda **`SWTOR · Giocatore`** il supporto completo per installare o rimuovere in qualsiasi momento i filmati introduttivi delle 8 classi in italiano (`Movies/en-us/`), con backup automatico degli originali inglesi, verifica SHA-256 integrale e ripristino bit-a-bit in 1 clic insieme ai file inglesi del gioco.
- **Pronto per SWTOR Update `8.0`**: aggiornamento trasparente dei testi e gestione idempotente dei moduli già scaricati senza ri-scaricare i filmati ad ogni revisione testi.
- **Distribuzione esclusiva Microsoft Store MSIX**: confermato il canale unico ufficiale tramite Microsoft Store ([Microsoft Store](https://apps.microsoft.com/detail/9PFPC326XMBF)) senza installer `.exe` separati né avvisi Windows SmartScreen.

### `v2.0.2` *(15 dicembre 2026 — distribuzione esclusiva MSIX)*
- **Distribuzione esclusiva tramite Microsoft Store (`Vesper Launcher`)**: da `v2.0.2` l'applicazione desktop viene distribuita **unicamente** come pacchetto ufficiale Microsoft Store MSIX ([Microsoft Store](https://apps.microsoft.com/detail/9PFPC326XMBF)) — niente più installer `.exe` da scaricare manualmente e zero avvisi Windows SmartScreen. Chi utilizza una vecchia installazione `.exe` (`v1.x`) può passare in qualsiasi momento a **Vesper Launcher** su Store mantenendo intatti backup e impostazioni locali.
- **Compatibilità piena *Star Wars: The Old Republic* (archivio append-only + backup originale)**: riscritto il motore di patching `.tor` in modalità append-only (l'archivio BioWare originale resta intatto bit-a-bit evitando qualsiasi codice `loc:` in gioco) con salvataggio automatico del backup binario originale per un ripristino inglese **esatto al 100%** in un clic. Chi aveva installato con `v2.0.0`/`v2.0.1` viene guidato automaticamente a una verifica una-tantum dei file su Steam/launcher EA prima di applicare la traduzione pulita.
- **Interfaccia multi-gioco più pulita e coerente**: barra superiore semplificata nella schermata **Giochi**, badge colorato **`LOTRO` / `SWTOR`** sempre visibile nell'area giocatore e su **Vesper Translate Hub**, collegamenti *Discord Community* e *lotroitalia.it* dedicati all'area **LOTRO**, scheda **SWTOR** allineata a quella di **LOTRO** e selettore *Dimensione testo* spostato ordinatamente nelle **Impostazioni (`⚙`)**.

### `v2.0.1` *(14 dicembre 2026)*
- **Fix critico testi SWTOR (`loc:...` risolto)**: corretta la compressione Zstandard dell'archivio `.tor` in modo da includere sempre la dimensione esatta nel frame header richiesta dal client di *Star Wars: The Old Republic* (elimina i codici `loc:` in schermata selezione personaggio, menu e dialoghi).
- **Riparazione automatica in 1 clic per chi aveva già installato con `v2.0.0`**: riaprendo **Vesper Launcher `v2.0.1`** e premendo **Aggiorna / Applica Traduzione** su SWTOR, l'archivio viene rilevato e riparato automaticamente senza dover passare da Steam.
- **Interfaccia responsiva & accesso rapido in 1 clic**: nella schermata iniziale **Giochi** ora puoi cliccare direttamente su tutta la card di LOTRO o SWTOR per aprirlo subito (senza dover centrare il tasto `Apri`); corretto inoltre il layout a finestra intera e al ridimensionamento verticale rispettando la barra delle applicazioni di Windows.

### `v2.0.0` *(14 dicembre 2026 — build di test su main)*
- **Vesper Launcher Multi-Gioco (LOTRO + SWTOR)**: l'app desktop diventa ufficialmente **Vesper Launcher** con una nuova schermata iniziale per scegliere tra *The Lord of the Rings Online* (**LOTRO**) e *Star Wars: The Old Republic* (**SWTOR**, edizioni Steam ed EA/Broadsword, applicazione da pacchetto locale o OTA, Update Guard automatico, rollback inglese in 1 clic e Vesper Translate Hub SWTOR).
- **Supporto volontario trasparente su Microsoft Store & Desktop**: reintrodotto il tasto **Supporta** con icona PayPal anche su Microsoft Store tramite schermata informativa dedicata (donazione 100% volontaria senza sblocchi digitali, chiarimento esplicito che Microsoft non è promotore né sponsor) e unificata l'icona desktop **Vesper Launcher** tra installer `.exe` e Microsoft Store.

### `v1.7.2` *(8 dicembre 2026 — ultima build con installer `.exe` legacy)*
- **Controllo permessi Windows & riavvio come Amministratore**: prima di installare, **Vesper** rileva se la cartella di LOTRO è protetta (es. `Program Files` con il launcher ufficiale), mostra indicazioni chiare al posto di `Accesso negato (os error 5)` e offre il pulsante **Riavvia come Amministratore** in 1 clic nella versione diretta `.exe` (su **Vesper Launcher** da Microsoft Store guida al tasto destro dal menu Start).
- **Sblocco automatico `Sola lettura` e retry antivirus**: rimuove automaticamente l'eventuale flag *Sola lettura* su `client_local_English.dat` prima di applicare o ripristinare i testi ed effettua brevi tentativi automatici durante il salvataggio finale se Windows Defender o l'antivirus sta scansionando il file temporaneo.

### `v1.7.1` *(2 dicembre 2026)*
- **Logo canonico Vesper (`Vesper Projects™`) & Microsoft Store**: aggiornata l'icona di **Vesper** in tutta l'app e nel pacchetto Microsoft Store (**`Vesper Launcher`**, approvato e disponibile su Store), aggiunto nel footer il pulsante diretto **Sito lotroitalia.it** su entrambi i canali e completata la protezione lato backend sulla build Store.
- **Area Traduttori (`Vesper Translate Hub`)**:
  - Risolto il problema grafico nel pannello **Dove appare (N)** per cui le liste molto lunghe (`100`–`1.848` punti) schiacciavano le righe invece di scorrere regolarmente.
  - Aggiunto il flag **Corrispondenza esatta (Aa)** nella barra di ricerca per trovare solo frasi identiche (rispettando maiuscole/minuscole) e il pulsante **Scarica JSON** per esportare le frasi filtrate (es. *Da tradurre*) in ordine di contesto con riferimento inglese e francese.
  - Aggiunto un avviso di conferma prima dell'invio quando una bozza **Solo questo punto** interessa una frase ripetuta più volte nel gioco, con possibilità di applicarla subito a **tutti i punti** con un clic.

### `v1.7.0` *(29 novembre 2026)*
- **Riconciliazione rapida dopo gli aggiornamenti di LOTRO**: quando Standing Stone Games pubblica un hotfix o una patch parziale, il patcher individua i soli file toccati (`SubFileWipeDetector`) e riallinea in pochi secondi sia il backup inglese sia la traduzione italiana senza riscrivere l'intero archivio.
- **Rilevamento automatico potenziato + blocco doppia finestra**: individua automaticamente installazioni LOTRO da Registry Windows e librerie Steam su qualsiasi disco (`libraryfolders.vdf`), impedendo inoltre di avviare due copie parallele del patcher sullo stesso archivio.
- **Protezione strutturale e rollback esatto**: l'Update Guard esteso alla struttura degli argomenti (`SourceDigest`) protegge il client da discrepanze dopo le patch ufficiali e garantisce un ripristino bit-a-bit ancora più solido.
- **Interfaccia `Giocatore` rinnovata e Impostazioni in un clic**: layout responsivo a tutta finestra, nuovi sfondi atmosferici dedicati per **Giocatore** e **Traduttori** e impostazioni accessibili dall'icona **`⚙`** in alto a destra con pulsante diretto **`Apri cartella`** per backup locali e log.
- **Area Traduttori**: aggiunto il riferimento ufficiale francese (SSG) in lettura nell'editor e nel dettaglio bozze per supportare l'allineamento grammaticale.

### `v1.6.4` *(29 novembre 2026)*
- **Schermate di caricamento pienamente compatibili con Steam e Windows UAC (`11/11 · 100%`)**: le schermate in italiano vengono ora installate nella cartella dedicata `raw/it/logo/` senza protezione *Sola lettura*, lasciando intatta `raw/en/logo/`. Elimina la chiusura/riapertura automatica del launcher, i popup Amministratore e la perdita dello stato «In gioco» su Steam, senza dover aggiungere parametri manuali.
- **Migrazione automatica in 1 clic**: chi arrivava dalla `v1.6.0`–`v1.6.3` trova il badge *Aggiornamento richiesto* e migra in un clic ripristinando e sbloccando automaticamente i file originali inglesi.
- **Video introduttivo collegato in italiano**: quando il modulo *Video in italiano* è attivo, anche il filmato introduttivo all'avvio del gioco punta direttamente alla versione italiana (sincronizzazione istantanea per chi ha già i video installati, senza riscaricare `1,2 GB`).

### `v1.6.3` *(27 novembre 2026)*
- **Scheda `Giocatore` rinnovata**:
  - Nuova guida integrata e ricercabile dei **comandi chat `/`** in inglese (con spiegazione in italiano), utili per interfaccia, plugin, gruppi e utilità senza dover tradurre i comandi in gioco.
  - Nuovo riquadro di emergenza **«Il client non si avvia o vuoi tornare in inglese?»** attorno al pulsante `Ripristina file inglesi originali` e sezione tecnica rinominata in **`Statistiche per nerd`**.
- **Area Traduttori (`Vesper Translate Hub`)**:
  - **Accesso rapido «Ricordami su questo PC»** su Windows con cifratura locale **Windows DPAPI** legata al proprio account Windows (rimozione automatica su `Esci`).
  - **Gestione punti multipli migliorata**: cliccando un punto in **`Dove appare (N)`** l'anteprima mostra traduzione e riga vicina, resta nella lista punti e aggiorna **`Solo qui (Posto X di N)`** vs **`Tutti i N punti`**, con pulsante dedicato **`Apri file intero`**.
  - **Scheda `Bozze` a 3 colonne** *(Elenco | Dettaglio & Modifica | Contesto del file)* con note autore/revisore sempre visibili, modifica/cancellazione bozze e pulizia rifiutate (**`Svuota rifiutate`**).
  - **`Attività` a card filtrabili**, **`Testa bozze in gioco`** con scelta rapida **`Solo le mie` / `Tutte`**, **`Aggiorna database`** e finestra **`Glossario V3`** adattiva anche su schermi grandi.

### `v1.6.2` *(27 novembre 2026)*
- **Area Traduttori più sicura sui testi ripetuti (`Solo qui` / `Ovunque nel gioco`)**: quando selezioni una frase che appare in più punti del gioco, di default modifichi solo quel punto (**Solo qui**); scegliendo **Ovunque nel gioco (N)** vedi subito nella nuova scheda **Dove appare (N)** l'elenco di tutti i punti interessati prima di inviare. Sui testi che compaiono in 1 solo punto l'opzione viene nascosta per semplificare l'editor.
- **Scheda dedicata `Bozze` + pulsante `Approva tutte`**: la coda bozze si apre ora in una scheda separata molto più ampia (con badge contatore live), invece che compressa in basso, e i revisori possono approvare in blocco tutte le bozze in attesa con il pulsante **Approva tutte**.
- **Intestazione più ordinata e leggibile**: menu principale (**Giocatore / Traduttori / Impostazioni**) centrato nella barra in alto, navigazione Hub affiancata al tuo profilo e filtri di stato centrati per avere più spazio per tradurre.
- **Notifiche integrate nell'intestazione**: gli avvisi e le conferme ora compaiono direttamente nella barra superiore senza coprire i pulsanti in basso a destra.

### `v1.6.1` *(26 novembre 2026)*
- **Video in italiano compatibili con Steam e launcher ufficiale (`55/85 · 64,7%`)**: i filmati in italiano vengono ora installati nella loro cartella dedicata così il launcher ufficiale di LOTRO non riscarica quelli inglesi e non compaiono errori all'avvio.
- **Pulizia automatica dalla `v1.6.0`**: se avevi provato i video con la versione precedente, il patcher sblocca in automatico i vecchi file e riattiva i video italiani al primo clic su **Aggiorna Traduzione Italiana**.
- **Controlli più chiari**: migliorata la verifica automatica delle schermate di caricamento e aggiunto un avviso chiaro se per sbaglio si seleziona un archivio `.tar.zst` dentro *Installa da file locale...* (utile solo per pacchetti testi `.db` / `.db.zst`).

### `v1.6.0` *(26 novembre 2026)*
- **Schermate di caricamento in italiano (100%)**: tradotte tutte le schermate di caricamento e avvio del gioco, incluse quelle che invitano nuovi giocatori sul canale Discord **LOTRO Italia**!
- **Mappe delle regioni e video localizzati selezionabili in 1 clic**: nella scheda **2. Traduzione Italiana** ora trovi 4 scelte chiare (**Testi di gioco 100%**, **Schermate di caricamento 100%**, **Mappe in italiano 16,5% (36/218)** e **Video in italiano 64,7% (55/85)**, facoltativo) con la percentuale reale di copertura tradotta e installazione selettiva.
- **Nessuna fatica all'avvio di LOTRO**: le schermate e i video in italiano vengono protetti automaticamente in sola lettura, così il launcher ufficiale di LOTRO non te li sovrascrive quando avvii il gioco normalmente.
- **Tutto reversibile al 100%**: il pulsante **Ripristina Inglese Originale** riporta in un clic sia i testi, sia le mappe, le schermate e i video allo stato originale inglese.

### `v1.5.1` *(26 novembre 2026)*
- **Area Traduttori molto più veloce**: ricerca frasi, cambio pagina, filtri e statistiche ora rispondono quasi istantaneamente grazie all'ottimizzazione del server e al riuso delle connessioni sicure.
- **Filtri unificati e più puliti**: rimossi i menu a tendina duplicati nella colonna di ricerca; tutti gli stati (**Tutte**, **Da tradurre**, **Da rivedere (AI)**, **Revisionate**, **Novità** e **Override contestuali**) sono ora in un'unica barra rapida in alto, con il pulsante **Bozze in attesa ↓** che ti porta subito alla coda bozze.
- **`Da rivedere` solo per l'AI e accessi diretti agli override**: il filtro **Da rivedere (AI)** mostra esclusivamente le traduzioni automatiche da controllare, e cliccando un risultato in **Override contestuali** si apre subito il punto esatto del file in modalità *"Solo questo punto"*.
- **Interfaccia e schermata intera rifinite**: intestazione Hub più ordinata, tasti e menu allineati con la stessa altezza, barre di scorrimento scure integrate e layout a 3 colonne ancora più leggibile a schermo intero.
- **Adattamento automatico allo schermo**: all'avvio la finestra si dimensiona da sola in base al monitor (massimizzata sui portatili più compatti, proporzionata su schermi grandi/4K) con la nuova opzione predefinita **Testo: Auto** per mantenere tutto sempre leggibile.

### `v1.5.0` *(25 novembre 2026)*
- **Glossario V3 a portata di clic per i traduttori**: nell'Area Traduttori c'è il nuovo pulsante **Glossario V3** per consultare tutti i termini ufficiali (canone Alliata) con ricerca e filtro per sezione.
- **Proponi termini nuovi o correzioni**: ogni traduttore può suggerire una parola nuova o una modifica a una voce esistente, con una nota per spiegare la scelta. Un revisore controlla la proposta e la approva o la rifiuta, così il glossario resta sempre coerente.
- **Area Traduttori più semplice e chiara**: gli errori del controllo automatico ora sono spiegati in italiano (es. "Parentesi quadre diverse dall'inglese"), la pagina non perde più il punto in cui stavi scrivendo, i codici tecnici sono nascosti in "Dettagli tecnici" e il controllo parte da solo prima di inviare una bozza.
- **Coda bozze migliorata**: filtro "Solo le mie", pulsante "Carica altre" e conferma prima di rifiutare senza una nota.
- **Sessione scaduta gestita bene**: se l'accesso scade, l'app te lo dice con un solo messaggio e ti riporta al login.
- **Per lo staff**: nuova scheda **Attività** con lo storico delle revisioni e, per gli amministratori, il pannello **Amministrazione** per gestire gli utenti e preparare i nuovi pacchetti della traduzione.

### `v1.4.1` *(24 novembre 2026)*
- **Chi ha tradotto ogni frase, finalmente visibile**: nell'Area Traduttori ogni stringa mostra la sua vera provenienza al posto della generica etichetta "AI": **`Freemont`** (viola), **`AI`** (solo traduzioni automatiche Gemini), **`QA Vesper`**, oppure il **profilo del traduttore Hub** con chi l'ha approvata (es. `✍ mario · ✓ dylan`). Le frasi già controllate riportano **`✓ revisionata`**; passando il mouse sul badge compare la spiegazione completa.

### `v1.4.0` *(24 novembre 2026)*
- **21 categorie di gioco in Area Traduttori (`Vesper Translate Hub`)**: nuovo filtro dedicato per esplorare e revisionare subito per ambito reale (`Missioni`, `Dialoghi`, `Abilità`, `Tratti`, `Oggetti`, `Artigianato`, `Imprese`, `PNG`, `Nemici`, `Titoli`, ecc.) con contatori file e badge chiari sia nei risultati sia nel *Contesto File*.
- **Rilevamento rapido nuove patch & testi da tradurre**: selettore automatico delle patch disponibili, filtri dedicati **`Da tradurre`** (`pending` + fallite) e **`Novità patch`** (**`NUOVA`** / **`MODIFICATA`** rispetto alla patch precedente) e pulsanti statistici cliccabili in 1 clic.
- **Guida Rapida Traduttori integrata in-app**: nuovo pulsante **`Guida Traduttori`** nella scheda `Traduttori` (accessibile solo dopo il login) con flusso operativo, regole tag 1:1, genere M/F e riferimento rapido *Canone Alliata/Principe & Glossario V3*.
- **Ricerca Hub più veloce**: ottimizzazione lato server delle query per categoria di gioco.

### `v1.3.1` *(22 novembre 2026)*
- **Schermo intero ottimizzato per monitor grandi e ultrawide (es. 34")**: l'Area Traduttori ora sfrutta tutta la larghezza della finestra con pannelli più ampi (fino a 3 colonne affiancate per ricerca, editor e contesto file).
- **Testo ingrandibile a scelta**: aggiunto in alto a destra il selettore **`Testo: Normale / Grande / Molto grande`** con dimensionamento più leggibile automatico sugli schermi ad alta risoluzione.
- **Compatibilità e stabilità Hub**: migliorata la lettura e la resilienza di caricamento delle frasi dal server traduttori.

### `v1.3.0` *(22 novembre 2026)*
- **Avanzamento in tempo reale (`0% → 100%`) e barra di progresso**: durante l'installazione, l'aggiornamento e il ripristino in inglese originale ora vedi esattamente a che punto si trova l'operazione passo dopo passo, inclusa la creazione del backup iniziale e il salvataggio del file di gioco.
- **Riepilogo chiaro dei contenuti tradotti**: nella schermata **Giocatore** trovi la checklist di stato con ciò che è installato o da aggiornare (*Testi di gioco* attivi; moduli opzionali *Mappe in italiano* e *Video in italiano* predisposti in arrivo).

### `v1.2.0` *(22 novembre 2026)*
- **Area Traduttori a Contesto (`Vesper Translate Hub`) potenziata**:
  - **Vista contesto file (`0x...`)**: selezionando una stringa vengono mostrati tutti i testi fratelli dello stesso file (es. intera missione, PNG o finestra dell'interfaccia) con passaggio rapido tra globale e modifica puntuale (`file_id:fragment_id`).
  - **Ricerca avanzata & paginazione**: aggiunti filtri per **Categoria**, **Stato**, codice file (`0x...`) e navigazione tra le pagine dei risultati.
  - **Revisione più chiara**: confronto diretto *Prima (TM attuale) → Dopo (Bozza proposta)*, statistiche leggibili a schede, nota del revisore e opzione controllata per i ritorni a capo UI (`\n`).
- Include tutti i miglioramenti della `v1.1.0` per i giocatori (aggiornamento 1 clic, stato *"Hai già l'ultima versione disponibile"* e avviso nuove versioni).

### `v1.1.0` *(22 novembre 2026)*
- **Stato aggiornamenti traduzione chiaro**: controllo automatico silenzioso all'avvio; quando hai già installato l'ultima traduzione disponibile mostra **"Hai già l'ultima versione disponibile"** e disabilita il pulsante di aggiornamento ridondante, mentre evidenzia subito quando esce una nuova revisione.
- **Avviso nuova versione del Patcher**: quando viene pubblicata una nuova versione di *Vesper LotRO Patcher* su GitHub Releases, mostra un banner dedicato in cima all'app con il pulsante **Scarica la nuova versione**.
- **Interfaccia più pulita e avanzamento download**: rimossi i pulsanti doppi di *Discord* e *PayPal* dalla barra superiore (mantenendoli nella barra inferiore), aggiunto avanzamento percentuale/MB durante lo scaricamento della traduzione e durata operazione arrotondata in modo leggibile.

### `v1.0.0` *(22 novembre 2026)*
- Prima release pubblica dell'installer Windows (`x64`).
- Rilevamento automatico della cartella di LOTRO, download e applicazione della traduzione in 1 clic, backup locale per tornare in inglese originale in qualsiasi momento e protezione automatica per i file tradotti manualmente senza backup inglese.
