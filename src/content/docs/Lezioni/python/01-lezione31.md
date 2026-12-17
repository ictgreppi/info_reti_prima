---
title: 3.1 L'Ambiente di Sviluppo e il Modello Esecutivo di Python
description: Architettura a due stadi di Python (bytecode e Python Virtual Machine), modalità interattiva (REPL) vs script, strumenti dell'IDE e differenza tra SyntaxError e RuntimeError.
---

### Introduzione

Nel Modulo 1 abbiamo esplorato come funziona il computer "sotto il cofano", e nel Modulo 2 abbiamo imparato a progettare algoritmi con i diagrammi di flusso di Flowgorithm. Ora compiamo il salto verso la **programmazione testuale reale** in **Python**.

Prima di scrivere il nostro primo programma, rispondiamo a una domanda chiave da informatici: **che cosa succede davvero quando premiamo "Esegui" su uno script Python?** Scopriremo il modello esecutivo a due stadi di Python, la differenza tra la **shell interattiva (REPL)** e gli **script salvati su file**, come si usa un **IDE** come Visual Studio Code e come distinguere subito gli errori di sintassi dagli errori durante l'esecuzione.

---

### Sviluppo dell'Argomento

#### 1. Come Esegue il Codice Python: il Modello a Due Stadi
Nella lezione `1.9` abbiamo confrontato i linguaggi **compilati** (come il C, velocissimi ma legati al sistema operativo) con quelli **interpretati** (più lenti ma portabili). Python combina i pregi di entrambi con un **modello ibrido a due stadi**:

```text
[ File Sorgente .py ]
         │
         ▼  (Fase 1: Compilazione interna)
[ Bytecode Python (.pyc) ]
         │
         ▼  (Fase 2: Esecuzione)
[ Python Virtual Machine (PVM) ]
         │
         ▼
[ Sistema Operativo e CPU ]
```

1.  **Stadio 1 — Traduzione in Bytecode:** Quando avvii uno script `.py`, Python controlla la grammatica (sintassi) e traduce il codice in un formato intermedio compatto chiamato **Bytecode**. Per i moduli riutilizzati più volte, questo bytecode viene salvato nella cartella nascosta `__pycache__` (file `.pyc`) per velocizzare gli avvii successivi.
2.  **Stadio 2 — Python Virtual Machine (PVM):** La **PVM** (nella versione ufficiale **CPython**) legge il bytecode ed esegue le istruzioni una dopo l'altra dialogando con il Sistema Operativo.

Il grande vantaggio è la **portabilità**: lo stesso file `.py` funziona identico su Windows, macOS e Linux, purché sul computer sia installato Python.

#### 2. Due Modi di Lavorare: REPL vs Script
Python offre due ambienti operativi complementari:

*   **Modalità Interattiva (REPL — *Read, Eval, Print, Loop*):** Aprendo il terminale e digitando `python` compare il prompt `>>>`. Ogni comando digitato viene letto, eseguito e stampato subito. È una "lavagna" comodissima per fare test al volo, ma **non salva nulla su disco**: appena chiudi la finestra, tutto sparisce dalla RAM.
*   **Modalità Script (file `.py`):** Per scrivere programmi veri si salvano le istruzioni in un file di testo puro con estensione `.py` (es. `benvenuto.py`) e lo si lancia dal terminale con:
    ```bash
    python benvenuto.py
    ```
    Il file rimane salvato sul disco ed è rieseguibile tutte le volte che vuoi.

#### 3. Dagli Editor di Testo all'IDE (VS Code)
Un file Python è puro testo: non va **mai** scritto in Word o LibreOffice Writer (che aggiungono formattazioni invisibili incompatibili con l'interprete). Si usa un **IDE** (*Integrated Development Environment*), come **Visual Studio Code (VS Code)** o il più semplice **IDLE** incluso in Python.

Un IDE riunisce in un'unica finestra quattro aiuti essenziali:
1.  **Evidenziazione della sintassi (*Syntax Highlighting*):** Colora parole chiave, testi, numeri e commenti per leggere subito il codice.
2.  **Autocompletamento:** Suggerisce i nomi di funzioni e variabili riducendo gli errori di battitura.
3.  **Terminale integrato:** Permette di avviare gli script e leggere l'output senza cambiare finestra.
4.  **Debugger:** Permette di fermare il programma su una riga (*breakpoint*) e controllarne lo stato passo passo.

#### 4. Primi Esempi Pratici

##### Esempio 1: Test rapido nel REPL
```text
>>> 25 + 75
100
>>> base = 10
>>> altezza = 5
>>> area = (base * altezza) / 2
>>> area
25.0
>>> exit()
```
Nel REPL basta scrivere il nome di una variabile (`area`) per vederne il valore senza usare `print()`.

##### Esempio 2: Primo Script Salvato (`benvenuto.py`)
```python
# Primo programma in Python
nome = input("Come ti chiami? ")
messaggio = "Benvenuto nel corso di Python, " + nome + "!"

print("----------------------------------------")
print(messaggio)
print("Il tuo ambiente di sviluppo è pronto!")
print("----------------------------------------")
```
Lanciando `python benvenuto.py` dal terminale, il programma attende il nome digitato dall'utente e stampa il saluto personalizzato.

#### 5. Errori Prima e Durante l'Avvio: `SyntaxError` vs `RuntimeError`
Gli errori segnalati da Python appartengono a due momenti ben distinti:

*   **`SyntaxError` (Errore di sintassi — Fase 1):** Hai violato una regola grammaticale di Python (es. dimenticare i due punti `:` dopo `if`). **Il programma non parte nemmeno**: neppure una `print()` messa nella prima riga viene eseguita.
    ```python
    print("Inizio")
    if 5 > 2       # Manca ':' -> SyntaxError prima dell'avvio!
        print("OK")
    ```
*   **Errore a Runtime / Eccezione (Fase 2):** La grammatica è corretta, il programma parte ed esegue le prime righe, ma si blocca quando incontra un'operazione impossibile (es. `10 / 0` → `ZeroDivisionError`).
    ```python
    print("Inizio")     # Viene stampato!
    x = 10 / 0          # Si blocca qui: ZeroDivisionError
    print("Fine")       # Non viene mai raggiunto
    ```

---

:::tip[Idea chiave]
Python usa un modello **a due stadi**: controlla la sintassi traducendo il file `.py` in **bytecode** portabile e lo esegue tramite la **Python Virtual Machine (PVM)**.
:::

:::caution[Errore tipico in verifica]
Un **`SyntaxError`** ferma il programma *prima ancora che inizi* (nessuna riga viene eseguita); un errore **a runtime** (come `ZeroDivisionError`) appare invece solo quando l'esecuzione raggiunge la riga difettosa.
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Che cosa contiene un file <code>.pyc</code> dentro la cartella <code>__pycache__</code>?</summary>
  <p>Il <strong>bytecode compilato</strong> di un modulo Python, salvato per accelerare le esecuzioni successive senza rianalizzare ogni volta la sintassi.</p>
</details>

<details>
  <summary><strong>2. Vero o Falso:</strong> Nella shell interattiva (REPL) il codice scritto viene salvato automaticamente su disco.</summary>
  <p><strong>Falso.</strong> Il REPL serve per test immediati in RAM; per conservare il programma occorre scrivere uno <strong>script</strong> (file <code>.py</code>).</p>
</details>

<details>
  <summary><strong>3. Domanda rapida:</strong> Se nella riga 2 c'è un <code>SyntaxError</code>, la riga 1 <code>print("Ciao")</code> viene eseguita?</summary>
  <p><strong>No.</strong> La traduzione in bytecode fallisce prima ancora che la PVM inizi l'esecuzione.</p>
</details>

---

### Sintesi

*   **Modello a Due Stadi:** Python compila il sorgente `.py` in **bytecode** (`.pyc`) e lo esegue sulla **PVM**, unendo portabilità tra sistemi operativi e rapidità di sviluppo.
*   **REPL vs Script:** Il REPL (`>>>`) è ideale per prove rapide non salvate; lo script `.py` serve per creare programmi completi e riutilizzabili.
*   **IDE:** Ambienti come **VS Code** integrano editor con evidenziazione della sintassi, autocompletamento, terminale e debugger.
*   **SyntaxError vs Runtime:** Gli errori di sintassi impediscono l'avvio del programma; gli errori a runtime lo interrompono mentre è già in esecuzione.

---

### Glossario

*   **Bytecode:** Codice intermedio compatto generato internamente da Python a partire dal file `.py`, pronto per essere eseguito dalla PVM.
*   **PVM (*Python Virtual Machine*):** Motore software che esegue il bytecode Python traducendolo in operazioni per il Sistema Operativo e la CPU.
*   **REPL (*Read-Eval-Print Loop*):** Shell interattiva (`>>>`) che legge, esegue e stampa un comando alla volta senza salvarlo su disco.
*   **Script:** File di testo puro con estensione `.py` contenente un programma completo salvato su disco.
*   **IDE (*Integrated Development Environment*):** Ambiente integrato (es. VS Code) che riunisce editor di codice, terminale e debugger.
*   **SyntaxError:** Errore grammaticale che impedisce a Python di avviare il programma.
*   **Errore a Runtime (Eccezione):** Errore che si verifica durante l'esecuzione di un programma sintatticamente corretto (es. divisione per zero).
