---
title: 3.6 Tuple, Dizionari e cenni agli Insiemi
description: Collezioni immutabili (tuple e unpacking), mappatura chiave-valore con i dizionari (dict e .get()) e uso intuitivo degli insiemi (set) per rimuovere duplicati.
---

### Introduzione

Nel Modulo `3.5` abbiamo imparato a gestire elenchi dinamici con le **liste** (`[]`). Ma non tutti i dati del mondo reale sono semplici elenchi numerati da `0` a `N-1`:
1.  A volte abbiamo dati che **non devono mai essere modificati per errore** (come le coordinate GPS di una scuola o un colore RGB fisso): qui servono le **Tuple (`tuple`)**.
2.  Altre volte vogliamo cercare un dato per **etichetta parlante** invece che per numero di posizione (es. chiedere *"qual è il voto di Informatica?"* invece di ricordare che stava in `dati[2]`): qui servono i **Dizionari (`dict`)**, la struttura più utile di Python.
3.  Infine, vedremo in breve gli **Insiemi (`set`)**, perfetti per eliminare i duplicati in una sola riga.

---

### Sviluppo dell'Argomento

#### 1. Le Tuple (`tuple`): Elenchi Bloccati e Sicuri
Una **tupla** è una sequenza ordinata racchiusa tra **parentesi tonde `()`** che ha una regola fondamentale: **è immutabile**. Una volta creata, non puoi né cambiare un elemento, né aggiungerne o toglierne.

```python
colore_rosso = (255, 0, 0)         # Tupla RGB fissa
coordinate_scuola = (45.70, 9.31)  # Latitudine e Longitudine
# colore_rosso[0] = 100            # ERRORE: TypeError! La tupla è protetta
```

**Perché usarla al posto di una lista?**
*   **Sicurezza:** Protegge dati fissi da modifiche accidentali in programmi lunghi.
*   **Leggerezza:** Occupa meno memoria ed è leggermente più rapida da gestire.

##### *Unpacking* e Scambio Rapido di Variabili
Una comodità amatissima in Python è lo **spacchettamento (*unpacking*)**: estrarre i valori di una tupla dentro più variabili in una sola riga:

```python
studente = ("Sara", "Bianchi", "1A")
nome, cognome, classe = studente
print(f"{nome} {cognome} frequenta la {classe}")

# Scambio istantaneo di due variabili senza variabile 'temp'!
a = 10
b = 20
a, b = b, a
print(a, b)  # Stampa: 20 10
```

*Attenzione alla tupla di 1 solo elemento:* va sempre messa una virgola finale `(42,)`, altrimenti `(42)` viene interpretato come un normale numero tra parentesi!

#### 2. I Dizionari (`dict`): Cercare per Etichetta (Chiave → Valore)
Un **dizionario** associa a ogni dato (**Valore**) un'etichetta parlante (**Chiave**), proprio come in un vocabolario di italiano ogni parola rimanda alla sua definizione. Si scrive tra **parentesi graffe `{}`** con coppie `chiave: valore`:

```python
scheda_studente = {
    "nome": "Luca",
    "classe": "1B",
    "media_voti": 7.8,
    "promosso": True
}
```

**Regole delle chiavi:**
*   Ogni chiave è **univoca**: se assegni un nuovo valore a una chiave già esistente, quello vecchio viene sovrascritto.
*   Le chiavi devono essere **immutabili** (di solito stringhe o numeri; mai una lista!).

##### Leggere, Modificare e Usare `.get()` in Sicurezza
```python
# Lettura diretta
print(scheda_studente["nome"])        # Output: Luca

# Aggiunta di una nuova coppia e modifica di una esistente
scheda_studente["hobby"] = "Calcio"
scheda_studente["media_voti"] = 8.2

# Rimozione con estrazione del valore
vecchio_hobby = scheda_studente.pop("hobby")
```

Se cerchi con le quadre una chiave che non esiste (`scheda_studente["email"]`), il programma va in crash con **`KeyError`**. Per evitarlo usa sempre **`.get(chiave, default)`**:
```python
email = scheda_studente.get("email", "Non indicata")
print("Email:", email)   # Non va in errore: stampa "Non indicata"
```

##### Scorrere un Dizionario con `.items()`
```python
pagella = {"Informatica": 8, "Matematica": 7, "Inglese": 9}

for materia, voto in pagella.items():
    print(f"{materia}: {voto}")
```

#### 3. Cenni agli Insiemi (`set`): Zero Duplicati e Elementi Comuni
Un **insieme** (`set`) è una raccolta **non ordinata** (senza indici) che **non ammette duplicati**. Si usa soprattutto per due compiti pratici velocissimi:

1.  **Eliminare i duplicati da una lista:**
    ```python
    iscritti = ["Marco", "Sara", "Marco", "Luca", "Sara"]
    unici = set(iscritti)
    print(unici)   # {'Marco', 'Sara', 'Luca'}
    ```
2.  **Trovare elementi in comune o diversi tra due gruppi** (come gli insiemi di matematica):
    ```python
    calcio = {"Marco", "Luca", "Sara"}
    basket = {"Luca", "Sara", "Giulia"}

    print(calcio & basket)  # Intersezione (entrambi): {'Luca', 'Sara'}
    print(calcio | basket)  # Unione (almeno uno): {'Marco', 'Luca', 'Sara', 'Giulia'}
    print(calcio - basket)  # Differenza (solo calcio): {'Marco'}
    ```

#### 4. Tabella Riassuntiva delle Strutture Dati Python

| Struttura | Sintassi | Ordinata? | Mutabile? | Duplicati? | Quando usarla |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Lista (`list`)** | `[a, b]` | Sì | **Sì** | Sì | Elenchi che crescono e si modificano nel tempo. |
| **Tupla (`tuple`)** | `(a, b)` | Sì | **No** | Sì | Dati fissi e protetti (coordinate, RGB, record). |
| **Dizionario (`dict`)** | `{k: v}` | Sì | **Sì** | Chiavi uniche | Schede con etichette parlanti (pagelle, profili, rubriche). |
| **Insieme (`set`)** | `{a, b}` | No | **Sì** | **No** | Rimuovere duplicati e confrontare gruppi. |

---

:::tip[Idea chiave]
Scegli la struttura giusta per il problema: **Lista** per elenchi modificabili, **Tupla** per dati fissi da proteggere, **Dizionario** per associare chiavi parlanti a valori, **Set** per eliminare i duplicati.
:::

:::tip[Script completi di laboratorio]
Gli script completi su tuple, set e dizionari (`logistica_spedizioni.py`, `controllo_accessi.py`, `registro_dizionari.py`) sono disponibili nel sottomodulo [**Lab 3.1 - Script Python (Modulo 3.6)**](/info_reti_prima/lezioni/python/lab/01-lab-python-script/#modulo-36--tuple-set-e-dizionari).
:::

:::caution[Errore tipico in verifica]
Due trappole classiche di sintassi: `{}` crea un **dizionario vuoto** (per un insieme vuoto serve `set()`), e `(42)` è un normale numero intero (per una tupla di un solo elemento serve la virgola finale `(42,)`!).
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Come puoi rimuovere in una sola riga tutti i duplicati presenti nella lista <code>voti = [6, 7, 6, 8, 7]</code>?</summary>
  <p>Convertendo la lista in un insieme con <code>set(voti)</code> (che restituisce <code>{6, 7, 8}</code>).</p>
</details>

<details>
  <summary><strong>2. Vero o Falso:</strong> Una lista può essere usata come chiave di un dizionario Python.</summary>
  <p><strong>Falso.</strong> Le chiavi di un dizionario devono essere <strong>immutabili</strong> (es. stringhe, numeri o tuple), mentre una lista è mutabile.</p>
</details>

<details>
  <summary><strong>3. Domanda rapida:</strong> Come si evita un <code>KeyError</code> cercando una chiave potenzialmente assente in un dizionario?</summary>
  <p>Usando il metodo <code>dizionario.get(chiave, valore_default)</code> invece delle parentesi quadre <code>dizionario[chiave]</code>.</p>
</details>

---

### Sintesi

*   **Tuple (`tuple`):** Sequenze ordinate e **immutabili** `()`; proteggono i dati fissi e permettono l'*unpacking* (anche per scambiare due variabili con `a, b = b, a`).
*   **Dizionari (`dict`):** Raccolte di coppie `chiave: valore` con chiavi uniche e immutabili; si leggono in sicurezza con `.get()` e si scorrono con `.items()`.
*   **Insiemi (`set`):** Collezioni senza duplicati né indici, comode per ripulire una lista e calcolare intersezioni (`&`), unioni (`|`) e differenze (`-`).

---

### Glossario

*   **Tupla (`tuple`):** Collezione ordinata e immutabile racchiusa tra parentesi tonde `()`.
*   **Immutabilità:** Proprietà di un dato che non può essere modificato dopo la sua creazione.
*   **Tuple Unpacking:** Assegnazione multipla che estrae in una sola riga gli elementi di una tupla in variabili distinte.
*   **Dizionario (`dict`):** Struttura dati basata su coppie `chiave: valore`, in cui ogni valore si recupera tramite la sua chiave univoca.
*   **`KeyError`:** Errore generato quando si tenta di leggere con `[]` una chiave non presente nel dizionario.
*   **Insieme (`set`):** Collezione non ordinata di elementi unici, utile per eliminare duplicati e confrontare gruppi.
