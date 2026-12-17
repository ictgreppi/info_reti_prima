---
title: 3.5 Strutture Dati Monodimensionali (Le Liste)
description: Dagli array statici alle liste dinamiche in Python, indicizzazione diretta e negativa, slicing, mutabilità, metodi principali e scansione con cicli for ed enumerate.
---

### Introduzione

Nel Modulo `2.5` abbiamo visto i vettori di Flowgorithm, che ci hanno liberato dall'incubo di dichiarare decine di variabili separate (`voto1`, `voto2`, `voto3`...). I vettori di Flowgorithm avevano però un limite rigido: la **dimensione fissa** decisa prima di partire.

Nella realtà gli elenchi crescono e si svuotano in continuazione: pensate al carrello di un negozio online o a un registro di voti che si aggiorna durante l'anno. Python risolve questo problema con la sua struttura dati più usata: la **Lista (`list`)**, una collezione **dinamica, ordinata e mutabile**. Scopriremo come crearla, navigarla con indici positivi e negativi, estrarre sotto-elenchi con lo **slicing** e manipolarla con i suoi metodi principali.

---

### Sviluppo dell'Argomento

#### 1. Creare una Lista Dinamica
Una lista si scrive racchiudendo gli elementi tra **parentesi quadre `[]`**, separati da virgole. Non serve dichiararne in anticipo la dimensione: cresce e si restringe da sola! Può persino contenere tipi misti, anche se di solito conviene tenere elementi omogenei (tutti voti, tutti nomi, ecc.).

```python
registro_voti = []                            # Lista vuota
temperature = [18.5, 21.0, 19.8, 22.4, 17.9]  # Lista di float
dati_misti = ["Mario Rossi", 15, True]        # Eterogenea (consentita)
```

#### 2. Indici Positivi, Indici Negativi e `len()`
Ogni elemento ha una posizione numerica chiamata **Indice**, che parte sempre da **`0`** fino a **`len(lista) - 1`**:

```python
colori = ["rosso", "verde", "blu", "giallo"]
print(len(colori))  # 4 (numero di elementi)
print(colori[0])    # "rosso" (primo elemento)
print(colori[3])    # "giallo" (ultimo elemento)
```

Python offre anche gli **indici negativi**, utilissimi per leggere dalla fine verso l'inizio senza calcolare `len()`:
*   `colori[-1]` → `"giallo"` (ultimo elemento)
*   `colori[-2]` → `"blu"` (penultimo elemento)

*Attenzione:* chiedere un indice inesistente (es. `colori[4]` su una lista di 4 elementi) genera l'errore bloccante **`IndexError: list index out of range`**.

#### 3. Lo Slicing (`lista[inizio:fine:passo]`)
Lo **Slicing** ("affettamento") estrae una nuova sotto-lista senza scrivere cicli `for`. Proprio come `range()`, l'indice `inizio` è **compreso** mentre `fine` è **escluso**:

```python
numeri = [10, 20, 30, 40, 50, 60, 70, 80]

print(numeri[2:5])   # [30, 40, 50] (indici 2, 3, 4)
print(numeri[:3])    # [10, 20, 30] (dall'inizio fino a 3 escluso)
print(numeri[5:])    # [60, 70, 80] (dall'indice 5 fino alla fine)
print(numeri[::2])   # [10, 30, 50, 70] (uno ogni due)
print(numeri[::-1])  # [80, 70, 60, 50, 40, 30, 20, 10] (lista invertita!)
```
Lo slicing non modifica mai la lista originale: restituisce una nuova copia della porzione estratta.

#### 4. Mutabilità e Metodi Essenziali
A differenza delle stringhe, le liste sono **mutabili**: puoi cambiare direttamente un valore (`numeri[0] = 99`) o usare i metodi della lista con il punto `.`:

| Categoria | Metodo / Operazione | Che cosa fa |
| :--- | :--- | :--- |
| **Inserimento** | `.append(x)` | Aggiunge `x` in coda alla lista (il più usato!). |
| | `.insert(i, x)` | Inserisce `x` alla posizione `i` spostando a destra i successivi. |
| **Rimozione** | `.pop(i)` | Rimuove l'elemento all'indice `i` (o l'ultimo se vuoto) e **lo restituisce**. |
| | `.remove(x)` | Cancella la prima occorrenza del valore `x` (errore se non esiste). |
| | `.clear()` | Svuota completamente la lista (`[]`). |
| **Ricerca** | `x in lista` | Restituisce `True` o `False` se `x` è presente (usalo prima di `.remove()`!). |
| | `.count(x)` / `.index(x)` | Conta quante volte appare `x` / trova la sua prima posizione. |
| **Ordine** | `.sort()` / `.reverse()` | Ordina (crescente, o `reverse=True`) / inverte la lista **sul posto**. |

*(Nota: la funzione `sorted(lista)` restituisce invece una nuova lista ordinata lasciando invariata l'originale.)*

#### 5. Tre Modi per Scorrere una Lista con `for`
1.  **Per elemento (solo lettura, il più leggibile):**
    ```python
    for voto in [7.5, 8.0, 6.0, 9.5]:
        print("Voto:", voto)
    ```
2.  **Per indice (`range(len(lista))`, necessario per modificare le celle):**
    ```python
    voti = [5.0, 7.5, 4.5]
    for i in range(len(voti)):
        if voti[i] < 6.0:
            voti[i] = 6.0
    ```
3.  **Con `enumerate()` (quando servono insieme posizione e valore):**
    ```python
    studenti = ["Alice", "Bob", "Carlo"]
    for pos, nome in enumerate(studenti, start=1):
        print(f"Posto {pos}: {nome}")
    ```

---

:::tip[Idea chiave]
La lista (`list`) è la collezione dinamica di base di Python: cresce con `.append()`, si legge da destra con indici negativi (`-1`), si "affetta" con lo **slicing** e si scorre in modo pulito con `for` o `enumerate()`.
:::

:::tip[Script completi di laboratorio]
Gli script completi sulle liste (`registro_dinamico.py`, `separazione_temperature.py`, `sportello_clienti.py`) sono disponibili nel sottomodulo [**Lab 3.1 - Script Python (Modulo 3.5)**](/info_reti_prima/lezioni/python/lab/01-lab-python-script/#modulo-35--liste-monodimensionali).
:::

:::caution[Errore tipico in verifica]
Attenzione alla copia delle liste: scrivere `b = a` **non crea una copia**, ma collega due etichette alla stessa identica lista in RAM! Modificare `b` altererà anche `a`. Per copiare davvero una lista si usa `b = a.copy()` oppure lo slicing `b = a[:]`.
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Data <code>L = [10, 20, 30, 40, 50]</code>, cosa restituiscono <code>L[-1]</code> e <code>L[1:4]</code>?</summary>
  <p><code>L[-1]</code> restituisce <code>50</code> (l'ultimo elemento); <code>L[1:4]</code> restituisce <code>[20, 30, 40]</code> (indice 4 escluso).</p>
</details>

<details>
  <summary><strong>2. Domanda rapida:</strong> Che differenza c'è tra <code>.remove(valore)</code> e <code>.pop(indice)</code>?</summary>
  <p><code>.remove()</code> cerca ed elimina la prima occorrenza di un <strong>valore</strong> senza restituirlo; <code>.pop()</code> elimina l'elemento in una certa <strong>posizione</strong> e ne restituisce il valore.</p>
</details>

<details>
  <summary><strong>3. Domanda rapida:</strong> Quando conviene usare <code>enumerate(lista)</code> invece di <code>for x in lista</code>?</summary>
  <p>Quando durante la scansione servono contemporaneamente sia il <strong>valore</strong> dell'elemento sia il suo <strong>indice</strong> posizionale.</p>
</details>

---

### Sintesi

*   **Lista Dinamica e Mutabile:** A differenza degli array statici, una lista `[]` cambia lunghezza durante l'esecuzione e permette di modificare direttamente gli elementi.
*   **Indici e Slicing:** Gli indici vanno da `0` a `len()-1` (oppure `-1` per l'ultimo); `lista[inizio:fine:passo]` estrae una nuova sotto-lista con `fine` escluso.
*   **Metodi Chiave:** `.append()` aggiunge in coda, `.pop()`/`.remove()` rimuovono, `in` verifica la presenza, `.sort()` ordina sul posto.
*   **Scansione:** Usa `for x in lista` per leggere, `range(len(lista))` per modificare le celle, `enumerate()` per avere insieme indice e valore.

---

### Glossario

*   **Lista (`list`):** Collezione ordinata, mutabile e di lunghezza dinamica racchiusa tra parentesi quadre `[]`.
*   **Mutabilità:** Possibilità di modificare, aggiungere o rimuovere elementi di una struttura dati senza doverla ricreare da zero.
*   **Indicizzazione Negativa:** Accesso agli elementi partendo dalla fine (`-1` è l'ultimo, `-2` il penultimo).
*   **Slicing:** Estrazione di una porzione di lista mediante `lista[inizio:fine:passo]`.
*   **`IndexError`:** Errore a runtime causato dall'accesso a una posizione inesistente nella lista.
*   **`enumerate()`:** Funzione che restituisce a ogni giro di ciclo la coppia `(indice, valore)`.
