---
title: 3.4 Strutture Iterative
description: Iterazione definita e indefinita, cicli while e for, generatore range, contatori, accumulatori, istruzioni break e continue, prevenzione dei loop infiniti e trace table.
---

### Introduzione

Gli esseri umani si stancano e sbagliano facilmente nei compiti ripetitivi; i computer, al contrario, eccellono nel ripetere le stesse istruzioni milioni di volte al secondo senza errori. Dopo aver visto i cicli graficamente in Flowgorithm (`2.3`), scopriamo oggi come tradurre l'**Iterazione (Cicli o *Loop*)** in Python usando i due costrutti fondamentali: **`while`** e **`for`** (con **`range()`**), insieme a contatori, accumulatori, tabelle di tracciamento e alle istruzioni **`break`** e **`continue`**.

---

### Sviluppo dell'Argomento

#### 1. Cicli Definiti (`for`) vs Indefiniti (`while`)
Prima di scrivere un ciclo, chiediti sempre una cosa: *so già in anticipo quante ripetizioni servono?*
*   **Iterazione Definita (`for` + `range()`):** Il numero di giri è noto in partenza (es. *"leggi i voti dei 25 studenti della classe"*).
*   **Iterazione Indefinita (`while`):** Non sai quanti giri serviranno, perché il ciclo continua finché resta vera una condizione (es. *"continua a chiedere la password finché non è corretta"*).

#### 2. Il Ciclo `while` e il Pericolo del Loop Infinito
Il ciclo `while` (*"finché"*) controlla una condizione booleana prima di ogni giro: finché vale `True` esegue il blocco indentato; appena diventa `False` esce dal ciclo.

Ogni ciclo `while` sicuro ha **tre elementi obbligatori**:
1.  **Inizializzazione** della variabile di controllo prima del ciclo.
2.  **Condizione di permanenza** dopo la parola `while` seguita da `:`.
3.  **Aggiornamento** dentro il ciclo per avvicinarsi alla fine.

```python
contatore = 1                 # 1. Inizializzazione
while contatore <= 5:         # 2. Condizione
    print("Giro:", contatore)
    contatore += 1            # 3. Aggiornamento (equivale a contatore = contatore + 1)
print("Ciclo concluso!")
```

*   **Loop Infinito:** Se dimentichi l'aggiornamento (`contatore += 1`), la condizione rimane sempre `True` e il programma gira per sempre! Per fermarlo da terminale premi **`Ctrl + C`**.
*   **Valore Sentinella:** Spesso il `while` legge dati finché l'utente inserisce un segnale di stop convenzionale (es. `0`):
    ```python
    totale = 0.0
    prezzo = float(input("Prezzo articolo (0 per finire): "))
    while prezzo != 0.0:
        totale += prezzo
        prezzo = float(input("Prossimo prezzo (0 per finire): "))
    print(f"Totale scontrino: {totale:.2f} €")
    ```

#### 3. Il Ciclo `for` e la Funzione `range()`
In Python il ciclo `for` scorre uno alla volta gli elementi di una sequenza. Per contare un numero preciso di volte si abbina a **`range()`**, che ha tre forme:
1.  **`range(stop)`:** da `0` a `stop - 1` → `range(4)` genera `0, 1, 2, 3` (4 giri).
2.  **`range(start, stop)`:** da `start` a `stop - 1` → `range(3, 8)` genera `3, 4, 5, 6, 7`.
3.  **`range(start, stop, step)`:** con passo personalizzato (anche negativo!).
    *   `range(10, 30, 5)` → `10, 15, 20, 25`.
    *   `range(5, 0, -1)` → `5, 4, 3, 2, 1` (conto alla rovescia!).

```python
for secondo in range(5, 0, -1):
    print(secondo, "...")
print("Decollo!")
```
Escludere l'estremo finale `stop` fa sì che `range(N)` produca esattamente `N` numeri (`0 .. N-1`), allineandosi perfettamente agli indici di liste e stringhe.

#### 4. Contatori, Accumulatori e *Trace Table*
Dentro i cicli le variabili assumono spesso due ruoli classici (sempre **inizializzati a `0`** prima del ciclo!):
*   **Contatore:** Conta quante volte succede un evento, aumentando di un passo fisso (di solito `+1`: `conta += 1`).
*   **Accumulatore:** Somma progressivamente valori diversi (`totale += valore`).

Per verificare un ciclo senza errori si usa la **Tabella di Tracciamento (*Trace Table*)**, annotando i valori a ogni giro. Esempio per `totale = 0` e `for i in range(1, 4): totale += i * 2`:

| Giro | Valore di `i` | Calcolo (`i * 2`) | Nuovo valore di `totale` |
| :---: | :---: | :---: | :---: |
| Prima del ciclo | — | — | `0` |
| Giro 1 | `1` | `2` | `2` |
| Giro 2 | `2` | `4` | `6` |
| Giro 3 | `3` | `6` | `12` |

#### 5. Controllo del Flusso: `break`, `continue` ed `else`
*   **`break`:** Esce **immediatamente** dall'intero ciclo (utile quando trovi ciò che cercavi o vuoi fermarti su un errore).
*   **`continue`:** Salta solo le righe rimanenti del **giro corrente** e passa subito all'iterazione successiva (utile per ignorare dati non validi).
*   **`else` sui cicli (peculiarità di Python):** Il blocco `else:` posto dopo un `for` o un `while` viene eseguito **solo se il ciclo finisce normalmente senza incontrare alcun `break`**.

---

:::tip[Idea chiave]
Usa **`for`** con `range()` quando conosci già il numero di ripetizioni; usa **`while`** quando il ciclo dipende da una condizione (o da un valore sentinella) e verifica sempre che la variabile di controllo venga aggiornata!
:::

:::tip[Script completi di laboratorio]
Gli script completi di questo modulo (`validazione_voto.py`, `potenze_di_due.py`, `verifica_primalita.py`) sono raccolti nel sottomodulo [**Lab 3.1 - Script Python (Modulo 3.4)**](/info_reti_prima/lezioni/python/lab/01-lab-python-script/#modulo-34--strutture-iterative).
:::

:::caution[Errore tipico in verifica]
In `range(start, stop)` il valore **`stop` è sempre escluso**: `range(1, 5)` genera `1, 2, 3, 4` (non include `5`!). Per contare fino a `N` compreso occorre scrivere `range(1, N + 1)`.
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Quali numeri genera <code>range(10, 0, -2)</code>?</summary>
  <p>Genera <code>10, 8, 6, 4, 2</code> (lo <code>0</code> è escluso).</p>
</details>

<details>
  <summary><strong>2. Domanda rapida:</strong> Quando viene eseguito il blocco <code>else</code> associato a un ciclo <code>for</code> o <code>while</code>?</summary>
  <p>Solo se il ciclo termina in modo naturale <strong>senza mai incontrare un'istruzione <code>break</code></strong>.</p>
</details>

<details>
  <summary><strong>3. Vero o Falso:</strong> L'istruzione <code>continue</code> esce definitivamente dal ciclo.</summary>
  <p><strong>Falso.</strong> Quella è <code>break</code>; <code>continue</code> salta solo il resto del giro corrente e passa subito all'iterazione successiva.</p>
</details>

---

### Sintesi

*   **`for` vs `while`:** `for` gestisce iterazioni definite (con `range()`); `while` gestisce iterazioni indefinite legate a condizioni o valori sentinella.
*   **Prevenire i Loop Infiniti:** Ogni `while` deve inizializzare, testare e aggiornare la variabile di controllo (`Ctrl + C` interrompe un ciclo bloccato).
*   **Contatori e Accumulatori:** Vanno inizializzati a `0` prima del ciclo e si aggiornano comodamente con `+=`; la *Trace Table* permette di controllarne l'andamento passo dopo passo.
*   **`break` e `continue`:** `break` interrompe del tutto il ciclo (saltando l'eventuale `else`), `continue` passa subito all'iterazione successiva.

---

### Glossario

*   **Iterazione (Ciclo / Loop):** Struttura di controllo che ripete un blocco di istruzioni più volte.
*   **Ciclo `while`:** Ripete un blocco finché una condizione booleana rimane `True`.
*   **Ciclo `for`:** Scorre uno alla volta gli elementi di una sequenza o gli interi generati da `range()`.
*   **`range(start, stop, step)`:** Genera una sequenza ordinata di numeri interi con `stop` escluso.
*   **Loop Infinito:** Errore in cui la condizione di un ciclo resta sempre vera e il programma non termina mai.
*   **Valore Sentinella:** Valore speciale digitato dall'utente (es. `0`) per segnalare la fine dell'inserimento dati.
*   **Contatore / Accumulatore:** Il contatore incrementa di un passo fisso (`+1`) per contare eventi; l'accumulatore somma valori variabili per ottenere un totale.
*   **Trace Table:** Tabella carta e penna che registra i valori delle variabili a ogni iterazione per verificare la correttezza dell'algoritmo.
