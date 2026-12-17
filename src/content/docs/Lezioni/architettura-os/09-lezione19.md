---
title: 1.9 La Comunicazione Uomo-Macchina e il Codice Macchina
description: Modello di Shannon-Weaver, ambiguità del linguaggio naturale, Codice Macchina, confronto Alto vs Basso livello (Python vs Assembly Z80), Compilatori e Interpreti.
---

### Introduzione

Nella lezione `1.1` abbiamo conosciuto la Macchina di Turing e in `1.8` abbiamo visto la CPU prelevare ed eseguire istruzioni dalla RAM. Sorge ora una domanda fondamentale: **come facciamo noi esseri umani a impartire ordini a un computer?**

Quando parliamo tra persone diamo per scontato il contesto: se dico *"Prendi la sedia"*, capisci subito quale intendo. Un computer invece non ha intuito né senso comune: esegue **alla lettera** ciò che scriviamo. Scopriremo lo schema della comunicazione di **Shannon-Weaver**, il **Codice Macchina**, la differenza tra **linguaggi ad alto e basso livello** e il ruolo di **Compilatori** e **Interpreti**.

---

### Sviluppo dell'Argomento

#### 1. Lo Schema della Comunicazione (Shannon e Weaver)
Negli anni '40 Claude Shannon e Warren Weaver descrissero qualsiasi comunicazione tramite **sei elementi**:
1.  **Mittente:** Chi crea e codifica il messaggio.
2.  **Destinatario:** Chi riceve e decodifica il messaggio.
3.  **Messaggio:** L'informazione trasmessa.
4.  **Canale:** Il mezzo fisico (aria, cavo in rame, fibra ottica, onde radio).
5.  **Codice:** L'insieme di simboli e regole condivise (italiano, Morse, binario).
6.  **Rumore:** Qualsiasi disturbo che altera il segnale lungo il canale (voci in aula, interferenze elettriche).

#### 2. Linguaggio Naturale (Ambiguo) vs Linguaggio Formale
Le lingue umane (**linguaggi naturali**) sono espressive ma piene di **ambiguità**:
*   *"La vecchia porta la sbarra"* — un'anziana che trasporta una sbarra, oppure una vecchia porta che blocca il passaggio?
*   *"Sposta il mouse sul tavolo"* — il puntatore sullo schermo o l'oggetto sulla scrivania?

Un computer non può tirare a indovinare: esige un **linguaggio formale**, fatto di regole rigide e prive di doppi sensi.

#### 3. Il Codice Macchina (la Lingua Madre della CPU)
L'unico linguaggio compreso direttamente dall'hardware è il **Codice Macchina**, composto solo da sequenze di `0` e `1` (come abbiamo visto in `1.3`, due soli livelli di tensione garantiscono la massima immunità al rumore). Ogni istruzione binaria contiene un codice operativo (*OpCode*) e i dati (*Operandi*).

Scrivere programmi interi in puro binario (`10000011 00000011 00000010`) è però lentissimo e pieno di errori per gli esseri umani: per questo sono nati i linguaggi di programmazione a diversi **livelli di astrazione**.

#### 4. Alto Livello vs Basso Livello: Python contro Assembly Z80
Confrontiamo lo stesso identico problema — **trovare il numero massimo in un elenco** — scritto nei due mondi:

*   **Alto Livello (Python):** Vicino al ragionamento umano, parole inglesi leggibili (`for`, `if`), gestione automatica della RAM e **portabile** su qualsiasi computer:
    ```python
    numeri = [5, 12, 3, 8]
    massimo = numeri[0]
    for n in numeri:
        if n > massimo:
            massimo = n
    print(massimo)
    ```
*   **Basso Livello (Assembly Z80):** Sigle mnemoniche vicinissime al Codice Macchina (`LD`, `INC`, `CP`), controllo manuale dei registri della CPU e degli indirizzi RAM, legato a quello specifico chip (progettato da Federico Faggin!):
    ```txt
    ; HL = Indirizzo lista in RAM | B = Numero di elementi
            LD A, (HL)      ; Carica il primo valore nel registro A
            DEC B           ; Decrementa il contatore B
            JR Z, FINE      ; Se era l'unico elemento, salta alla fine
    LOOP:   INC HL          ; Passa all'indirizzo RAM successivo
            LD C, (HL)      ; Carica il numero successivo nel registro C
            CP C            ; Confronta A con C
            JR NC, PROSSIMO ; Se A >= C non aggiornare
            LD A, C         ; Altrimenti salva C come nuovo massimo in A
    PROSSIMO:
            DJNZ LOOP       ; Ripeti finché B non arriva a zero
    FINE:   LD ($C000), A   ; Salva il massimo all'indirizzo fisico 0xC000
            RET
    ```

| Parametro | Alto Livello (es. Python) | Basso Livello (es. Assembly) |
| :--- | :--- | :--- |
| **Leggibilità e sviluppo** | **Alta e rapida** | Bassa e molto lunga |
| **Gestione memoria** | Automatica | Manuale (registri e indirizzi RAM) |
| **Velocità di esecuzione** | Buona (con strato traduttore) | **Massima** (diretta sull'hardware) |
| **Portabilità** | **Alta** (Windows, Linux, macOS) | **Nulla** (legata a una sola CPU) |
| **Uso tipico** | App, Web, IA, analisi dati | Firmware, driver, centraline embedded |

#### 5. I Traduttori: Compilatori vs Interpreti
Poiché la CPU capisce solo il Codice Macchina, ogni sorgente va tradotto da un programma speciale:
*   **Compilatore (es. C, C++):** Traduce **tutto il codice sorgente in una volta sola** producendo un file eseguibile autonomo (es. `.exe`). Come tradurre e stampare un intero libro prima di leggerlo: esecuzione rapidissima!
*   **Interprete (es. Python):** Legge, traduce ed esegue il codice **istruzione per istruzione** in tempo reale, come un interprete simultaneo durante una conferenza: più semplice da testare e portabile.

---

:::tip[Idea chiave]
I linguaggi ad **alto livello** aumentano leggibilità e portabilità allontanandosi dall'hardware; **Compilatori** e **Interpreti** fanno da ponte traducendo il nostro codice nell'unico linguaggio che la CPU capisce davvero: il **Codice Macchina**.
:::

:::caution[Errore tipico in verifica]
Non confondere **Assembly** con **Codice Macchina**: il codice macchina è fatto solo di `0` e `1`, mentre l'Assembly usa sigle mnemoniche leggibili (`LD`, `ADD`, `INC`) che vanno comunque tradotte in binario da un *assemblatore*.
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Nel modello di Shannon-Weaver, cos'è il "Rumore"?</summary>
  <p>Qualsiasi disturbo fisico o interferenza (es. rumore ambientale, sbalzo di tensione, disturbo elettromagnetico) che può degradare o alterare il messaggio lungo il canale.</p>
</details>

<details>
  <summary><strong>2. Vero o Falso:</strong> Un programma scritto in Assembly Z80 funziona senza modifiche su qualsiasi processore moderno.</summary>
  <p><strong>Falso.</strong> I linguaggi a basso livello dipendono strettamente dall'architettura fisica della specifica CPU; la portabilità è un vantaggio tipico dei linguaggi ad alto livello.</p>
</details>

<details>
  <summary><strong>3. Domanda rapida:</strong> Qual è la differenza operativa tra un Compilatore e un Interprete?</summary>
  <p>Il compilatore traduce tutto il sorgente in anticipo producendo un eseguibile autonomo; l'interprete legge ed esegue il programma istruzione per istruzione in tempo reale.</p>
</details>

---

### Sintesi

*   **Shannon-Weaver:** Ogni comunicazione coinvolge Mittente, Destinatario, Messaggio, Canale, Codice e Rumore.
*   **Linguaggi Formali:** A differenza delle lingue umane ambigue, i computer esigono regole rigide e prive di doppi sensi.
*   **Alto vs Basso Livello:** Alto livello (Python) significa leggibilità, memoria automatica e portabilità; basso livello (Assembly) offre controllo diretto sull'hardware ma poca leggibilità e nessuna portabilità.
*   **Compilatore vs Interprete:** Il compilatore genera un eseguibile prima dell'avvio; l'interprete traduce ed esegue in tempo reale.

---

### Glossario

*   **Linguaggio Naturale / Formale:** Il naturale è la lingua umana (espressiva ma ambigua); il formale ha regole sintattiche rigide e univoche.
*   **Codice Macchina:** Unico linguaggio binario (`0` e `1`) compreso ed eseguito direttamente dalla CPU.
*   **Linguaggio ad Alto Livello:** Linguaggio leggibile e portabile (es. Python) che nasconde i dettagli dell'hardware.
*   **Assembly:** Linguaggio a basso livello basato su sigle mnemoniche direttamente legate ai registri di una specifica CPU.
*   **Portabilità:** Capacità di un programma di girare su computer e sistemi operativi diversi senza riscriverlo.
*   **Compilatore / Interprete:** Il compilatore traduce l'intero sorgente in un eseguibile prima dell'avvio; l'interprete traduce ed esegue le istruzioni una alla volta.
