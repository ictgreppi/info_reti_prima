---
title: 3.2 Tipi di Dato Fondamentali, Variabili e Tipizzazione Dinamica
description: Variabili come etichette in Python, tipizzazione dinamica e forte, i quattro tipi primitivi (int, float, str, bool), operatori aritmetici e conversione esplicita (casting).
---

### Introduzione

In Flowgorithm, prima di usare una variabile, dovevamo sempre dichiararne in anticipo il tipo (Intero, Reale, Stringa o Booleano): una regola rigida chiamata **tipizzazione statica** (tipica di linguaggi come C e Java).

Python sceglie un approccio molto più agile, chiamato **tipizzazione dinamica**: non serve dichiarare il tipo in anticipo, perché lo capisce da solo dal valore che assegniamo. In questa lezione vedremo come funzionano le variabili in Python, conosceremo i **quattro tipi di dato fondamentali**, useremo gli **operatori aritmetici** e capiremo perché il **casting** è indispensabile quando leggiamo dati con `input()`.

---

### Sviluppo dell'Argomento

#### 1. Variabili come Etichette, Tipizzazione Dinamica e Forte
In Python puoi immaginare una **variabile** come un'**etichetta adesiva** attaccata a un valore salvato in memoria tramite l'operatore di assegnazione `=`:

```python
punteggio = 100
```

Questo meccanismo garantisce due proprietà importanti:
*   **Tipizzazione Dinamica:** Non serve dichiarare il tipo prima dell'uso. La stessa etichetta può persino essere spostata su un dato di tipo diverso durante il programma (verificabile con `type()`):
    ```python
    valore = 10          # int (numero intero)
    print(type(valore))  # <class 'int'>

    valore = "Dieci"     # ora punta a una str (stringa di testo)
    print(type(valore))  # <class 'str'>
    ```
    Quando un vecchio valore (`10`) non ha più nessuna etichetta collegata, Python libera automaticamente la memoria occupata.
*   **Tipizzazione Forte:** Python non mescola tipi incompatibili "a caso". Se provi a sommare una parola e un numero, si ferma subito segnalando un **`TypeError`**:
    ```python
    risultato = "Voto: " + 8   # TypeError! Non si può sommare str + int
    ```

#### 2. I Quattro Tipi di Dato Fondamentali

##### A. Numeri Interi (`int`)
Rappresentano numeri interi positivi, negativi o nulli senza virgola (`-15`, `0`, `2026`). A differenza dei linguaggi tradizionali legati a registri fissi a 32 o 64 bit (dove il limite massimo è `2⁶³ − 1` e oltre si genera *overflow*), in Python gli interi hanno **precisione arbitraria**: possono crescere finché c'è RAM disponibile!
```python
popolazione = 8_000_000_000
numero_enorme = 2 ** 100   # Calcolato esattamente senza overflow
```

##### B. Numeri Decimali / Virgola Mobile (`float`)
Rappresentano numeri con la parte decimale. Il separatore è sempre il **punto `.`** (mai la virgola!): `3.14`, `-0.5`, oppure in notazione scientifica `1.5e6` (`1.5 × 10⁶`).

*Attenzione a una curiosità celebre:* provando a eseguire `print(0.1 + 0.2)` in Python si ottiene `0.30000000000000004`! Non è un errore di Python: esattamente come `1/3` in base 10 è un numero periodico infinito (`0,3333...`) che su carta siamo costretti ad arrotondare, frazioni semplicissime come `0.1` e `0.2` diventano periodiche infinite in **base 2 (binario)**. Dovendole salvare in uno spazio finito di bit, il computer applica una minuscola approssimazione (che si gestisce facilmente arrotondando in stampa, ad esempio con `round()` o `:.2f`).

##### C. Stringhe di Testo (`str`)
Sono sequenze ordinate di caratteri codificati in **Unicode (UTF-8)**, racchiuse tra apici singoli `'...'` o doppi `"..."`.
*   Supportano caratteri speciali come `\n` (a capo) e `\t` (tabulazione), e stringhe su più righe con `"""..."""`.
*   Sono **immutabili**: per modificare una stringa se ne crea una nuova.

##### D. Valori Booleani (`bool`)
Rappresentano i due valori logici dell'algebra di Boole: **`True`** (Vero, vale `1`) e **`False`** (Falso, vale `0`), sempre con l'iniziale **maiuscola**. Sono il risultato di ogni confronto (`>`, `==`, `<`) e guidano le decisioni `if`.

#### 3. Operatori Aritmetici e Precedenze

| Operatore | Significato | Esempio | Risultato | Note pratiche |
| :--- | :--- | :--- | :--- | :--- |
| `+` | Addizione | `14 + 6` | `20` | Tra stringhe le unisce (*concatenazione*). |
| `-` | Sottrazione | `20 - 7` | `13` | Anche segno meno unario (`-x`). |
| `*` | Moltiplicazione | `4 * 3` | `12` | Con stringhe le ripete (`"Hi" * 3` → `"HiHiHi"`). |
| `/` | Divisione reale | `10 / 4` | `2.5` | Restituisce **sempre** un `float` (anche `8 / 2` → `4.0`). |
| `//` | Divisione intera | `10 // 4` | `2` | Restituisce solo il quoziente intero. |
| `%` | Modulo (Resto) | `10 % 4` | `2` | Resto della divisione (utilissimo per pari/dispari!). |
| `**` | Potenza | `2 ** 8` | `256` | Elevamento a potenza nativo. |

**Ordine di precedenza:** 1. Parentesi `()` → 2. Potenze `**` → 3. `*`, `/`, `//`, `%` → 4. `+`, `-`.

#### 4. Input, Output e il Casting Esplicito
Per dialogare con l'utente usiamo `print()` (output a schermo) e `input()` (lettura da tastiera).

**Regola fondamentale:** `input()` restituisce **sempre una stringa (`str`)**, anche quando l'utente digita dei numeri!
```python
a = input("Primo numero: ")    # Utente digita 5 -> "5"
b = input("Secondo numero: ")  # Utente digita 3 -> "3"
print(a + b)                   # Stampa "53" (ha unito due testi!)
```

Per fare i conti veri dobbiamo trasformare esplicitamente il tipo tramite il **Casting**:
```python
a = int(input("Primo numero: "))     # "5" -> 5 (int)
b = float(input("Secondo numero: ")) # "3.5" -> 3.5 (float)
print("Somma:", a + b)               # Stampa 8.5
```
Le quattro funzioni di casting sono `int()`, `float()`, `str()` e `bool()`. Con `bool()`, risultano `False` (*Falsy*) soltanto `0`, `0.0`, la stringa vuota `""` e `None`; tutti gli altri numeri e testi non vuoti risultano `True` (*Truthy*).

---

:::tip[Idea chiave]
In Python le variabili sono **etichette** con tipizzazione **dinamica** (non serve dichiarare il tipo) ma **forte** (non puoi sommare testi e numeri senza convertirli esplicitamente con il **casting**).
:::

:::tip[Script completi di laboratorio]
Per provare in laboratorio gli script estesi (`calcolo_bmi.py`, `tempo_conversione.py` e `ispezione_variabili.py`), consulta la raccolta [**Lab 3.1 - Script Python (Modulo 3.2)**](/info_reti_prima/lezioni/python/lab/01-lab-python-script/#modulo-32--tipi-di-dato-casting-e-operatori).
:::

:::caution[Errore tipico in verifica]
Ricorda sempre che `input()` restituisce **una stringa (`str`)**: scrivere `input() + input()` concatena `"5" + "3" = "53"` invece di sommare `8`! Serve il casting `int()` o `float()`.
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Quanto valgono in Python <code>10 / 4</code>, <code>10 // 4</code> e <code>10 % 4</code>?</summary>
  <p><code>10 / 4 = 2.5</code> (divisione reale <code>float</code>), <code>10 // 4 = 2</code> (quoziente intero), <code>10 % 4 = 2</code> (resto della divisione).</p>
</details>

<details>
  <summary><strong>2. Vero o Falso:</strong> In Python la tipizzazione dinamica significa che si può sommare liberamente una stringa a un intero (<code>"5" + 3</code>).</summary>
  <p><strong>Falso.</strong> Python ha tipizzazione dinamica ma <strong>forte</strong>: vieta conversioni implicite ambigue e solleva un <code>TypeError</code>.</p>
</details>

<details>
  <summary><strong>3. Domanda rapida:</strong> Quali valori risultano <em>Falsy</em> se convertiti con <code>bool()</code>?</summary>
  <p>Lo <code>0</code>, <code>0.0</code>, la stringa vuota <code>""</code> e <code>None</code> (oltre alle collezioni vuote).</p>
</details>

---

### Sintesi

*   **Variabili come Etichette:** In Python una variabile nasce al momento dell'assegnazione (`=`) ed è un'etichetta associata a un dato in memoria.
*   **Tipizzazione Dinamica e Forte:** Il tipo viene riconosciuto automaticamente dal valore, ma operazioni miste non valide (es. `str + int`) generano un `TypeError`.
*   **I Quattro Tipi Base:** `int` (interi senza limite fisso), `float` (decimali con il punto `.` soggetti a piccole approssimazioni binarie), `str` (testo Unicode immutabile) e `bool` (`True`/`False`).
*   **Aritmetica e Casting:** Gli operatori `//`, `%` e `**` potenziano i calcoli; il casting (`int()`, `float()`, `str()`) è indispensabile per convertire l'output testuale di `input()`.

---

### Glossario

*   **Tipizzazione Dinamica:** Proprietà di Python per cui non serve dichiarare il tipo di una variabile in anticipo: viene dedotto automaticamente dal valore assegnato.
*   **Tipizzazione Forte:** Regola che impedisce di mescolare tipi incompatibili in un'operazione senza conversione esplicita.
*   **Precisione Arbitraria:** Capacità degli `int` in Python di espandersi dinamicamente in memoria evitando l'overflow.
*   **Float (Virgola Mobile):** Tipo di dato per i numeri decimali, scritto sempre con il punto `.` come separatore.
*   **Casting:** Conversione esplicita di un dato da un tipo a un altro tramite funzioni come `int()`, `float()`, `str()` e `bool()`.
*   **Operatore Modulo (`%`):** Restituisce il resto della divisione intera tra due numeri.
