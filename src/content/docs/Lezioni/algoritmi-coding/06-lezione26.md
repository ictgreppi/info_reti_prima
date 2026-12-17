---
title: 2.6 Sottoprogrammi e Modularità
description: Scomposizione dei problemi in moduli, differenza tra procedure e funzioni, parametri formali e attuali, variabili locali e uso corretto in Flowgorithm.
---

### Introduzione

Finora abbiamo costruito tutti i nostri algoritmi dentro un unico diagramma di flusso: il blocco principale chiamato `Main`. Questo approccio "tutto in un solo blocco" funziona bene per esercizi brevi, ma diventa subito ingestibile quando un programma cresce.

Immaginate di dover costruire un videogioco o un'app scolastica con migliaia di istruzioni tutte in fila: trovare un errore sarebbe un incubo, e se servisse ripetere lo stesso calcolo (per esempio la media di una serie di voti o la stampa di un menu) in cinque punti diversi, dovremmo copiare e incollare gli stessi blocchi cinque volte.

In informatica questo problema si risolve con la **Modularità**: esattamente come un'automobile non è fusa in un unico blocco di metallo ma nasce unendo componenti specializzati (motore, freni, luci, cambio), un buon programma si divide in piccoli moduli indipendenti e riutilizzabili chiamati **Sottoprogrammi** (**Procedure** e **Funzioni**). In questa lezione vedremo come progettarli e come usarli correttamente in **Flowgorithm**.

---

### Sviluppo dell'Argomento

#### 1. *Divide et Impera* e Scomposizione Top-Down
La strategia alla base della programmazione modulare si chiama **Divide et Impera** (*"dividi e conquista"*): invece di affrontare un problema grande tutto in una volta, lo spezziamo in sotto-problemi più piccoli, chiari e risolvibili uno alla volta.

Questo metodo segue un percorso **Top-Down** (dall'alto verso il basso):
1.  **Visione d'insieme (`Main`):** Il programma principale funge da "regista" e coordina i grandi passaggi (es. 1. Carica i voti; 2. Calcola la media; 3. Stampa la pagella).
2.  **Moduli operativi (Sottoprogrammi):** Ogni singolo sottoprogramma si occupa di un solo compito preciso.

I vantaggi pratici sono immediati:
*   **Riutilizzo (regola DRY — *Don't Repeat Yourself*):** Scrivi un sottoprogramma una sola volta e lo richiami tutte le volte che ti serve.
*   **Ordine e correzione rapida degli errori:** Se la media viene sbagliata, controlli solo il modulo `CalcolaMedia`, senza toccare il resto del diagramma.
*   **Lavoro di squadra:** Compagni diversi possono costruire moduli diversi in parallelo, accordandosi solo sui dati in ingresso e in uscita.

#### 2. Procedure vs Funzioni
Un **sottoprogramma** è un blocco autonomo di istruzioni identificato da un nome univoco. Esistono due tipi di sottoprogrammi:

| Caratteristica | Procedura | Funzione |
| :--- | :--- | :--- |
| **Scopo principale** | Eseguire un'**azione** (es. stampare una cornice, mostrare un menu, azzerare i negativi di un vettore). | Eseguire un **calcolo** e **restituire un risultato** al chiamante. |
| **Valore di ritorno** | **Nessuno** (`None` in Flowgorithm). | **Obbligatorio**: restituisce un singolo valore (`Intero`, `Reale`, `Stringa` o `Booleano`). |
| **Come si richiama** | Come istruzione a sé stante con il blocco **`Chiamata` (`Call`)**. | Dentro un'assegnazione o un output (es. `y = Fattoriale(n)`). |
| **Esempio quotidiano** | Premere "Stampa" sulla stampante: fa un'azione ma non ti restituisce un numero. | La formula matematica `f(x) = x²`: le dai un numero e lei ti restituisce il risultato. |

#### 3. Come Funziona la Chiamata e i Parametri
Quando il `Main` incontra la chiamata a un sottoprogramma:
1.  Il `Main` si mette momentaneamente in pausa.
2.  Il flusso si sposta nel sottoprogramma e ne esegue tutti i blocchi.
3.  Appena il sottoprogramma finisce, il controllo torna esattamente al punto del `Main` in cui era stato chiamato (portando con sé l'eventuale risultato se era una funzione).

Per lavorare su dati sempre diversi, il chiamante trasmette al sottoprogramma dei dati attraverso i **Parametri**:
*   **Parametri Formali:** Sono le "etichette segnaposto" dichiarate nell'intestazione del sottoprogramma quando lo creiamo (es. `base` e `altezza` in `AreaRettangolo(base, altezza)`). Indicano di quali dati e di quale tipo ha bisogno il modulo.
*   **Parametri Attuali (o Effettivi):** Sono i valori concreti o le variabili reali che il `Main` passa nel momento della chiamata (es. `area = AreaRettangolo(12.5, 4.0)`).

**Regola d'oro:** Parametri attuali e formali devono corrispondere per **numero**, **ordine** e **tipo di dato**.

#### 4. Valore vs Riferimento (e Come Funziona Davvero Flowgorithm)
Quando passiamo una variabile a un sottoprogramma, esistono due comportamenti possibili:
*   **Passaggio per Valore (per copia):** Il sottoprogramma riceve una **copia** del dato originale. Se modifica quella copia al proprio interno, la variabile originale nel `Main` resta **intatta e protetta**.
*   **Passaggio per Riferimento (condivisione diretta):** Il sottoprogramma non riceve una copia, ma lavora **direttamente sui dati originali** del `Main`. Ogni modifica fatta dentro il sottoprogramma resta visibile anche dopo il ritorno al `Main`.

**Attenzione a come si comporta Flowgorithm:**
In Flowgorithm non esiste una casella manuale *"Passa per riferimento"* per i singoli numeri o testi. Lo strumento applica una regola automatica molto chiara:
*   I **dati semplici (scalari)** (`Intero`, `Reale`, `Stringa`, `Booleano`) vengono **sempre passati per valore** (per copia). Se vuoi ottenere un nuovo valore numerico nel `Main`, devi usare una **Funzione** con valore di ritorno!
*   Gli **Array (Vettori)** vengono invece **sempre passati per riferimento**: se una procedura modifica le celle di un array ricevuto come parametro, le modifiche diventano permanenti anche nel `Main`.

#### 5. Variabili Locali e Ambito di Visibilità (*Scope*)
Ogni sottoprogramma possiede il proprio spazio privato di variabili, chiamato **Ambito di Visibilità (*Scope*)**:
*   Le **Variabili Locali** dichiarate dentro un sottoprogramma (o dentro il `Main`) nascono quando quel blocco parte e scompaiono appena termina.
*   Il `Main` **non può vedere** le variabili locali di una funzione, e una funzione **non può vedere** quelle del `Main`: l'unico ponte pulito tra loro sono i **parametri** e il **valore di ritorno**.
*   Per questo due sottoprogrammi diversi possono usare entrambi un contatore chiamato `i` senza mai pestarsi i piedi!

#### 6. Creare Sottoprogrammi in Flowgorithm
1.  Clicca sull'icona **Gestore Funzioni** nella barra in alto e seleziona **Aggiungi**.
2.  Imposta il **Nome** del sottoprogramma, aggiungi gli eventuali **Parametri** (indicando se sono scalari o `Array`) e scegli il **Tipo di Ritorno**:
    *   `None` (Nessuno) → ottieni una **Procedura**.
    *   `Intero` / `Reale` / `Stringa` / `Booleano` → ottieni una **Funzione** e specifichi il nome della **Variabile di Ritorno**.
3.  Per richiamare una **Procedura** usa il blocco **`Chiamata` (`Call`)**; per richiamare una **Funzione** scrivila dentro un blocco di **Assegnazione** o **Output** (es. `ris = Fattoriale(n)`).

---

### Esempi Pratici Guidati (Eseguibili in Flowgorithm)

#### Esempio 1: Procedura di Stampa (`StampaLinea`)
*Obiettivo:* Stampare una linea divisoria di asterischi di lunghezza scelta dal chiamante.
*   **Tipo:** Procedura (`Tipo di ritorno: None`) — **Parametro formale:** `lunghezza` (`Intero`, passato per valore) — **Variabile locale:** `i` (`Intero`).
*   **Corpo:** Ciclo `For` con `i` da `1` a `lunghezza` che esegue `Output "*"` *(senza nuova riga)*, seguito al termine del ciclo da un `Output ""` per andare a capo.
*   **Chiamata nel `Main`:**
```text
Call StampaLinea(30)
Output "REGISTRO VOTI CLASSE 1A"
Call StampaLinea(30)
```

#### Esempio 2: Funzione con Valore di Ritorno (`Fattoriale`)
*Obiettivo:* Ricevere un intero positivo `numero` e restituire il suo fattoriale (`1 × 2 × ... × numero`).
*   **Tipo:** Funzione (`Tipo di ritorno: Intero`, **Variabile di ritorno:** `risultato`) — **Parametro formale:** `numero` (`Intero`) — **Variabile locale:** `i` (`Intero`).
*   **Corpo:** `risultato = 1`; ciclo `For` con `i` da `1` a `numero` che esegue `risultato = risultato * i`. Alla fine del diagramma Flowgorithm restituisce automaticamente `risultato`.
*   **Uso nel `Main`:**
```text
Input n
valoreFinale = Fattoriale(n)
Output "Il fattoriale vale: " & valoreFinale
```

#### Esempio 3: Procedura su Array passato per Riferimento (`AzzeraNegativi`)
*Obiettivo:* Ricevere un vettore di temperature `temp` e la sua dimensione `n`, sostituendo tutte le letture negative con `0` in modo permanente nel `Main`.
*   **Perché funziona in Flowgorithm?** Perché gli **Array** sono passati **per riferimento**: la procedura lavora direttamente sulle celle del vettore originale del `Main`.
*   **Tipo:** Procedura (`Tipo di ritorno: None`) — **Parametri formali:** `temp` (`Intero`, spunta **`Array`**) e `n` (`Intero`, passato per valore) — **Variabile locale:** `i` (`Intero`).
*   **Corpo della Procedura:**
```text
For i = 0 To n - 1
    If temp[i] < 0 Then
        temp[i] = 0
    End If
End For
```
*   **Uso nel `Main`:** Se nel `Main` l'array `letture` contiene `[12, -4, 7, -1]`, dopo `Call AzzeraNegativi(letture, 4)` il vettore originale `letture` nel `Main` diventa `[12, 0, 7, 0]`.

---

:::tip[Idea chiave]
La **Procedura** *esegue un'azione* (si richiama con `Call` e non restituisce un valore); la **Funzione** *calcola e restituisce un risultato* da salvare in una variabile o stampare.
:::

:::caution[Errore tipico in verifica]
In **Flowgorithm** le variabili singole (`Intero`, `Reale`, `Stringa`, `Booleano`) passano **sempre per valore** (per copia): modificare un parametro scalare dentro una procedura **non** cambia la variabile nel `Main`! Solo gli **Array** passano per riferimento; per restituire un numero al `Main` usa una **Funzione**.
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Che differenza c'è tra parametri formali e parametri attuali?</summary>
  <p>I <strong>parametri formali</strong> sono i segnaposto dichiarati nella firma del sottoprogramma; i <strong>parametri attuali</strong> sono i valori o le variabili concrete passate dal chiamante al momento della chiamata.</p>
</details>

<details>
  <summary><strong>2. Vero o Falso:</strong> Il <code>Main</code> può leggere direttamente una variabile locale dichiarata dentro una funzione.</summary>
  <p><strong>Falso.</strong> Ogni variabile locale esiste solo dentro l'ambito di visibilità (<em>Scope</em>) del proprio sottoprogramma e scompare appena questo termina.</p>
</details>

<details>
  <summary><strong>3. Domanda rapida:</strong> In Flowgorithm, se vuoi che un sottoprogramma modifichi un vettore del <code>Main</code> oppure calcoli un nuovo numero per il <code>Main</code>, cosa usi nei due casi?</summary>
  <p>Per modificare un vettore basta una <strong>Procedura</strong> che riceve l'<code>Array</code> come parametro (gli array in Flowgorithm passano per riferimento). Per calcolare e restituire un numero al <code>Main</code> serve invece una <strong>Funzione</strong> con valore di ritorno.</p>
</details>

---

### Sintesi

*   **Modularità (*Divide et Impera*):** Suddividere un problema complesso in piccoli moduli autonomi rende i diagrammi leggibili, riutilizzabili (regola DRY) e facili da correggere.
*   **Procedure vs Funzioni:** Le procedure svolgono azioni senza restituire valori (`Call`); le funzioni calcolano e restituiscono un singolo valore tipizzato.
*   **Parametri Formali e Attuali:** I parametri mettono in comunicazione il `Main` con i sottoprogrammi rispettando numero, ordine e tipo dei dati.
*   **Valore vs Riferimento in Flowgorithm:** I tipi semplici passano sempre **per valore** (copia protetta); gli **Array** passano **per riferimento** (modifica diretta sul vettore del chiamante).
*   **Variabili Locali (*Scope*):** Le variabili dichiarate dentro un modulo sono private di quel modulo e non interferiscono con quelle del `Main`.

---

### Glossario

*   **Sottoprogramma:** Blocco autonomo di istruzioni con un nome proprio, richiamabile più volte dal programma principale o da altri sottoprogrammi.
*   **Procedura:** Sottoprogramma che esegue un compito operativo (es. stampare o modificare un array) senza restituire un valore diretto al chiamante.
*   **Funzione:** Sottoprogramma che riceve eventuali parametri, esegue un calcolo e restituisce un unico risultato al chiamante.
*   **Divide et Impera:** Strategia che consiste nello spezzare un problema grande in sotto-problemi più semplici da risolvere separatamente.
*   **Parametro Formale:** Nome segnaposto definito nell'intestazione del sottoprogramma per indicare quale dato si aspetta in ingresso.
*   **Parametro Attuale:** Valore concreto o variabile reale passata al sottoprogramma al momento della chiamata.
*   **Passaggio per Valore:** Modalità in cui il sottoprogramma riceve una copia del dato, lasciando protetto e invariato l'originale nel chiamante.
*   **Passaggio per Riferimento:** Modalità in cui il sottoprogramma lavora direttamente sui dati originali del chiamante (in Flowgorithm si applica automaticamente agli **Array**).
*   **Scope (Ambito di Visibilità):** Zona del programma in cui una variabile esiste ed è utilizzabile; le variabili locali esistono solo dentro il proprio sottoprogramma.
