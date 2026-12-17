---
title: "1.12 Il Mondo del Software: Categorie, Diritto d'Autore e Licenze"
description: "Classificazione del software (di base, applicativo, di sviluppo), codice sorgente vs eseguibile, diritto d'autore, software proprietario, freeware, Open Source e licenze Creative Commons."
---

### Introduzione

Nelle lezioni `1.10` e `1.11` abbiamo tracciato la distinzione tra **Hardware** (il corpo fisico) e **Software** (la mente logica) e abbiamo conosciuto il Sistema Operativo. Quando però utilizziamo un computer o uno smartphone, entriamo in contatto ogni giorno con decine di programmi diversissimi tra loro: sistemi operativi, browser, videogiochi, ambienti di programmazione, app gratuite, abbonamenti e risorse scaricate da Internet.

Per un futuro tecnico informatico, conoscere il mondo del software significa capire due aspetti fondamentali: **come si classificano i software** in base al loro ruolo nella macchina, e **quali diritti e doveri legali** (le **Licenze**) regolano l'uso, la copia e la modifica del codice e dei contenuti digitali. Scopriremo in particolare perché **"gratuito"** e **"Open Source"** non significano affatto la stessa cosa.

---

### Sviluppo dell'Argomento

#### 1. Classificazione del Software
Tutto il software che gira su un computer si divide in tre grandi famiglie funzionali:

1.  **Software di Base (o di Sistema):** È lo strato indispensabile per far funzionare la macchina e renderla utilizzabile. Comprende:
    *   il **Sistema Operativo** (Windows, Linux, macOS, Android, iOS);
    *   il **Firmware** (BIOS/UEFI sulla scheda madre);
    *   i **Driver** (piccoli traduttori che spiegano al Kernel come dialogare con una specifica stampante, scheda video o scheda di rete);
    *   le **Utility di sistema** (antivirus, gestori di dischi, strumenti di diagnostica).
2.  **Software Applicativo:** È l'insieme dei programmi pensati per risolvere problemi concreti dell'utente finale: suite da ufficio (videoscrittura, fogli di calcolo, presentazioni), browser web, editor grafici e audio, videogiochi, gestionali aziendali e app di messaggistica.
3.  **Software di Sviluppo (Strumenti per Programmatori):** È la categoria "ponte" usata dagli informatici per creare nuovi programmi: editor di codice, **IDE** (come Visual Studio Code), **compilatori**, **interpreti** (come Python) e strumenti di debugging.

#### 2. Codice Sorgente vs Codice Eseguibile
Per capire come funzionano le licenze software, bisogna prima ricordare una distinzione tecnica chiave (introdotta nella lezione `1.9`):
*   **Codice Sorgente (*Source Code*):** È il testo leggibile scritto dal programmatore (es. file `.py`, `.c`, `.java`). È la "ricetta" completa del programma: chi possiede il sorgente può capire esattamente cosa fa il software, verificare che non contenga errori o funzioni nascoste e modificarlo.
*   **Codice Eseguibile (Binario):** È la versione tradotta in codice macchina (`0` e `1`, es. file `.exe`) pronta per la CPU. Chi riceve solo l'eseguibile può usare il programma ("mangiare la torta"), ma non può leggerne né modificarne facilmente la ricetta!

#### 3. Diritto d'Autore e Modelli di Licenza Software
Un programma informatico è un'opera dell'ingegno protetta dal **Diritto d'Autore (*Copyright*)** esattamente come un libro o una canzone. Quando installiamo un software non lo "compriamo" davvero come se fosse una bicicletta: acquistiamo (o riceviamo gratuitamente) una **Licenza d'uso**, cioè un contratto che stabilisce cosa siamo autorizzati a fare.

| Modello di Licenza | Costo | Codice Sorgente | Cosa si Può Fare | Esempi Comuni |
| :--- | :--- | :--- | :--- | :--- |
| **Proprietario (Commerciale)** | A pagamento (o abbonamento) | **Chiuso** (segreto) | Solo usare il programma nei limiti del contratto (**EULA**); vietato copiare, distribuire o modificare. | Microsoft Windows, Adobe Photoshop, molti videogiochi. |
| **Freeware** | **Gratuito** | **Chiuso** (segreto) | Uso gratuito, ma il proprietario mantiene tutti i diritti: non si può vedere né modificare il sorgente. | Discord, WhatsApp, molti lettori PDF gratuiti. |
| **Shareware / Freemium** | Gratuito limitato / prova | **Chiuso** | Prova gratuita a tempo o funzioni base gratuite, con funzioni avanzate a pagamento. | Spotify Free, WinRAR, molti giochi mobile. |
| **Software Libero / Open Source** | Quasi sempre gratuito (ma vendibile!) | **Aperto** (pubblico) | Chiunque può studiare, modificare e redistribuire il codice rispettando i termini della licenza. | **Linux**, **Python**, **VS Code**, **Firefox**, **Audacity**, **LibreOffice**. |

##### Le Quattro Libertà del Software Libero e le Licenze Open Source
Negli anni '80 l'informatico **Richard Stallman** fondò il movimento del **Software Libero (*Free Software*)**, precisando che *free* in inglese significa *"libero come libertà di parola, non gratis come birra gratis"*. Un software è libero se garantisce **4 libertà fondamentali**:
*   **Libertà 0:** eseguire il programma per qualsiasi scopo;
*   **Libertà 1:** studiare come funziona e modificarlo (prerequisito: accesso al **codice sorgente**);
*   **Libertà 2:** redistribuire copie per aiutare altri;
*   **Libertà 3:** migliorare il programma e distribuire i miglioramenti alla comunità.

Le due famiglie di licenze Open Source più diffuse al mondo sono:
*   **Licenze Copyleft (es. GNU GPL):** Se modifichi e redistribuisci il programma, **sei obbligato** a rilasciare anche la tua versione con la stessa licenza libera (garantisce che il codice resti libero per sempre — è la licenza del kernel **Linux**).
*   **Licenze Permissive (es. MIT, Apache):** Permettono di riutilizzare liberamente il codice persino dentro software commerciali chiusi, purché si citi l'autore originale.

*Perché l'Open Source è vitale in informatica?* Oggi oltre il 90% dei server di Internet, dei supercomputer e delle piattaforme di Intelligenza Artificiale (incluso **Python**!) si basa su software Open Source, perché migliaia di sviluppatori nel mondo controllano il codice, correggono bug e migliorano la sicurezza in modo trasparente.

#### 4. Oltre il Codice: Le Licenze Creative Commons (CC)
Quando preparate una presentazione, un sito scolastico o una tesina e cercate foto, disegni o testi su Internet, **tutto ciò che trovate su Google è protetto da Copyright**, anche se non compare il simbolo `©`! Usarlo senza permesso è una violazione del diritto d'autore.

Per condividere legalmente opere culturali e didattiche, esistono le **Licenze Creative Commons (CC)**, costruite combinando quattro semplici clausole:
*   **`BY` (Attribuzione):** Puoi usare l'opera purché **citi l'autore** originale (presente in quasi tutte le licenze CC).
*   **`NC` (Non Commerciale):** Non puoi usarla a scopo di lucro.
*   **`SA` (Condividi allo stesso modo):** Se modifichi l'opera, devi condividerla con la stessa licenza (come su **Wikipedia**, che usa `CC BY-SA`).
*   **`ND` (Non opere derivate):** Puoi condividere l'opera solo così com'è, senza modificarla.

Esiste inoltre **`CC0`** (Pubblico Dominio), con cui l'autore rinuncia a tutti i diritti consentendo qualsiasi utilizzo libero.

:::tip[Idea chiave]
**Freeware** significa soltanto *gratuito* (ma a codice chiuso); **Open Source** significa *codice sorgente aperto* che puoi studiare, verificare e migliorare. La trasparenza del codice è il motivo per cui gran parte di Internet e della ricerca scientifica si affida a tecnologie Open Source.
:::

:::caution[Errore tipico in verifica]
Attenzione a due falsi miti molto frequenti:
1. *"Tutto ciò che si trova su Google Immagini è gratis e libero"* → **Falso!** Serve verificare che l'immagine abbia una licenza **Creative Commons** o sia di pubblico dominio.
2. *"Un software piratato (craccato) è solo una copia gratuita"* → **Falso!** Oltre a essere illegale, i programmi "craccati" sono uno dei veicoli principali con cui vengono installati **Trojan e Ransomware** nei PC.
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Qual è la differenza fondamentale tra un software <em>Freeware</em> e un software <em>Open Source</em>?</summary>
  <p>Il <strong>Freeware</strong> è gratuito ma mantiene il codice sorgente chiuso e non modificabile; l'<strong>Open Source</strong> rende pubblico il codice sorgente permettendo di studiarlo, modificarlo e redistribuirlo secondo la licenza.</p>
</details>

<details>
  <summary><strong>2. Domanda rapida:</strong> Cosa significa la licenza Creative Commons <code>CC BY-NC-SA</code> su una fotografia?</summary>
  <p>Puoi usarla e modificarla purché <strong>citi l'autore</strong> (<code>BY</code>), <strong>non</strong> la usi a scopo commerciale (<code>NC</code>) e condivida l'eventuale opera derivata con la <strong>stessa licenza</strong> (<code>SA</code>).</p>
</details>

<details>
  <summary><strong>3. Vero o Falso:</strong> I driver di una scheda video fanno parte del Software Applicativo.</summary>
  <p><strong>Falso.</strong> I driver fanno parte del <strong>Software di Base</strong> (di sistema), perché permettono al Kernel di comunicare con l'hardware.</p>
</details>

---

### Sintesi

*   **Tre Categorie di Software:** *Software di Base* (OS, firmware, driver), *Software Applicativo* (programmi per l'utente) e *Software di Sviluppo* (IDE, compilatori, interpreti).
*   **Sorgente vs Eseguibile:** Il codice sorgente è la "ricetta" leggibile dall'uomo; l'eseguibile binario è la traduzione opaca eseguita dalla CPU.
*   **Licenze Software:** Il software è regolato dal diritto d'autore tramite licenze: *Proprietario* (chiuso, EULA), *Freeware* (gratuito ma chiuso), *Shareware/Freemium* e *Software Libero / Open Source* (codice aperto, licenze *copyleft* come GPL o *permissive* come MIT).
*   **Creative Commons:** Standard internazionale (`BY`, `NC`, `SA`, `ND`, `CC0`) per condividere e riutilizzare legalmente immagini, testi e materiali didattici.

---

### Glossario

*   **Software di Base (di Sistema):** Insieme dei programmi essenziali per gestire l'hardware e offrire servizi agli altri software (OS, firmware, driver).
*   **Software Applicativo:** Programma progettato per svolgere attività specifiche richieste dall'utente finale (browser, editor, fogli di calcolo, giochi).
*   **Driver:** Software di sistema specializzato che traduce i comandi del Sistema Operativo in istruzioni comprensibili a una specifica periferica hardware.
*   **Licenza d'Uso (EULA):** Contratto legale tra autore/produttore e utente che definisce diritti, limiti e condizioni di utilizzo di un software.
*   **Freeware:** Software distribuito gratuitamente ma a codice sorgente chiuso e soggetto a restrizioni proprietarie.
*   **Open Source / Software Libero:** Modello di sviluppo e licenza che rende pubblico il codice sorgente, consentendo di studiarlo, modificarlo e redistribuirlo.
*   **Copyleft (es. GPL):** Clausola delle licenze libere che impone di rilasciare eventuali modifiche derivate con la medesima licenza aperta.
*   **Creative Commons (CC):** Sistema modulare di licenze di diritto d'autore pensato per facilitare la condivisione legale di contenuti creativi, testi e immagini.
