---
title: "Lab 3.2 - Palestra Python (Esercizi Graduati)"
description: "18 esercizi pratici graduati su quattro livelli da svolgere in laboratorio Python: input e casting, selezioni, cicli, liste, dizionari, funzioni ed eccezioni."
---

### Introduzione

Dopo aver studiato i concetti teorici dell'Unità 3 ed esplorato gli esempi già svolti in [**Lab 3.1 - Raccolta Script Python**](/info_reti_prima/lezioni/laboratorio/04-lab-python-script/), è il momento di mettersi alla prova scrivendo i propri script in autonomia.

Qui sotto trovate **18 tracce graduate in 4 livelli crescenti**, ciascuna progettata per essere svolta in laboratorio con VS Code o IDLE. Prima di scrivere codice, ricordate sempre di identificare **Input**, **Elaborazione** e **Output**, e di testare il programma anche sui **casi limite** (*edge cases*).

---

### Livello 1: Input, Casting e Operatori (Moduli 3.1 - 3.2)

1. **Convertitore di Valuta:** Chiedi all'utente un importo in Euro (`float`) e convertilo in Dollari (tasso `1.08`) e Sterline (tasso `0.85`), stampando i risultati con due cifre decimali tramite f-string (`:.2f`).
2. **Calcolo Peso Immagine RGB:** Riprendendo la lezione `1.7`, chiedi larghezza e altezza in pixel (`int`) di una foto non compressa a 24 bit (`3 Byte` per pixel) e stampa il peso totale in **Byte**, **KB** (dividendo per `1000`) e **MB** (`1_000_000`).
3. **Tempo di Download:** Riprendendo la lezione `4.1`, leggi la dimensione di un file in `MB` e la velocità della linea in `Mbps`. Converti la banda in `MB/s` (dividendo per `8`) e calcola quanti secondi occorrono teoricamente al minimo per scaricarlo.
4. **Scomposizione del Resto:** Chiedi un importo intero in Euro (es. `137`) e calcola il numero minimo di banconote da `50 €`, `20 €`, `10 €`, `5 €` e monete da `1 €` usando `//` e `%`.

---

### Livello 2: Decisioni e Logica Booleana (Modulo 3.3)

5. **Validatore di Ottetto IPv4:** Chiedi un numero intero e verifica con un confronto concatenato (`0 <= n <= 255`) se può essere un ottetto valido di un indirizzo IPv4 (`4.3`).
6. **Sconto Spedizione E-Commerce:** Leggi l'importo del carrello e se l'utente ha l'abbonamento Prime (`"s"`/`"n"`). La spedizione è gratuita se il carrello supera `35 €` **OR** se l'utente è Prime; altrimenti costa `4.99 €`. Stampa il totale finale.
7. **Classificatore di Triangoli Protetto:** Leggi 3 lati reali positivi. Verifica prima che rispettino la disuguaglianza triangolare (ciascun lato minore della somma degli altri due), poi comunica se il triangolo è *equilatero*, *isoscele* o *scaleno*.
8. **Controllo Password Base:** Leggi una stringa `pwd` e verifica se ha almeno `12` caratteri (`len(pwd) >= 12`), segnalando se è *"Troppo corta"* o *"Lunghezza adeguata"*.

---

### Livello 3: Cicli `while` e `for` (Modulo 3.4)

9. **Indovina il Numero:** Usando `import random` e `segreto = random.randint(1, 50)`, chiedi all'utente di indovinare il numero con un ciclo `while`, dando suggerimenti (*"Troppo alto!"* / *"Troppo basso!"*) e contando i tentativi.
10. **Tabella delle Conversioni Binario-Decimale:** Con un ciclo `for` da `0` a `15`, stampa una tabella ordinata con numero decimale, binario (`bin(n)`) ed esadecimale (`hex(n)`).
11. **Media Protetta con Sentinella:** Acquisisci voti compresi tra `1` e `10` finché l'utente non inserisce `0`. Ignora eventuali voti fuori intervallo senza contarli; al termine stampa la media solo se è stato inserito almeno un voto valido (evitando `ZeroDivisionError`).
12. **Conteggio Vocali:** Leggi una frase da tastiera e conta quante vocali (`a, e, i, o, u`, sia maiuscole sia minuscole) contiene scorrendola carattere per carattere con un ciclo `for`.

<details>
  <summary><strong>Suggerimento per il Livello 3 (Esercizi 10 e 12)</strong></summary>
  <p>Nell'esercizio 12 puoi trasformare la frase in minuscolo con <code>frase.lower()</code> e verificare <code>if c in "aeiou":</code> dentro il ciclo <code>for c in frase.lower():</code>.</p>
</details>

---

### Livello 4: Collezioni, Funzioni ed Eccezioni (Moduli 3.5 - 3.8)

13. **Bonifica Lista Duplicati:** Data una lista di indirizzi IP letti da un log `["192.168.1.5", "10.0.0.1", "192.168.1.5", "8.8.8.8", "10.0.0.1"]`, usa un `set` per ottenere gli IP unici e stampa quanti duplicati sono stati rimossi.
14. **Frequenza delle Parole (Dizionario):** Data una frase divisa in parole con `frase.lower().split()`, costruisci un dizionario che associa a ogni parola il numero di volte in cui compare (usando `.get(parola, 0) + 1`).
15. **Funzione `cifra_cesare(testo, chiave)`:** Traduci in Python il Cifrario di Cesare studiato nella lezione `4.6`: scrivi una funzione che riceve una stringa maiuscola e uno scorrimento intero `chiave` e restituisce la stringa cifrata (usando `ord()` e `chr()`).
16. **Funzione Statistica con Ritorno Multiplo:** Scrivi una funzione `statistiche(lista_numeri)` che restituisce in un colpo solo `(minimo, massimo, media)` tramite tupla e stampali nel programma principale con il *tuple unpacking*.
17. **Mini-Rubrica DNS:** Crea un dizionario che associa 5 nomi di dominio (es. `"google.com": "142.250.180.14"`) ai rispettivi IP. Permetti all'utente in ciclo `while` di cercare un dominio (usando `.get()`), aggiungerne uno nuovo o uscire digitando `"esci"`.
18. **Calcolatrice con `try / except`:** Migliora la calcolatrice della `3.3` racchiudendo input e divisione in un blocco `try / except` che gestisca separatamente `ValueError` (testo al posto di un numero) e `ZeroDivisionError`, senza mai andare in crash!

<details>
  <summary><strong>Suggerimento per il Livello 4 (Cifrario di Cesare — Esercizio 15)</strong></summary>
  <p>Per ogni lettera <code>c</code> compresa tra <code>'A'</code> e <code>'Z'</code>, la posizione da 0 a 25 è <code>ord(c) - ord('A')</code>; applicando lo scorrimento con il modulo 26 si ottiene <code>chr((ord(c) - 65 + chiave) % 26 + 65)</code>.</p>
</details>
