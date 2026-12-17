---
title: "1.1 Le Radici dell'Informatica: Dall'Abaco ad Ada Lovelace, Turing e Von Neumann"
description: "Dall'Abaco e la Pascalina al Turco Meccanico, da Babbage e Ada Lovelace alla Macchina di Turing fino all'Architettura di Von Neumann."
---

### Introduzione

Che cosa significa davvero la parola **Informatica**? Coniata negli anni '60 in Francia (*Informatique*, da Philippe Dreyfus), nasce dall'unione di **INFORmazione** e **autoMATICA**: è la scienza che studia come **trattare e gestire le informazioni in modo automatico**.

La mente umana è geniale e creativa, ma si stanca in fretta nei calcoli ripetitivi. In questa lezione ripercorreremo il viaggio storico che dall'Abaco porta alla **Macchina Analitica** di Babbage e **Ada Lovelace**, all'intuizione di **Alan Turing** e al modello reale dei computer moderni: l'**Architettura di Von Neumann**.

---

### Sviluppo dell'Argomento

#### 1. Dall'Abaco al Turco Meccanico (I Precursori)
*   **L'Abaco (2000 a.C.):** Primo supporto manuale al calcolo. Le palline su fili servono a ricordare i riporti, ma il calcolo resta nella mente umana: non c'è ancora automazione.
    <figure>
      <img src="/info_reti_prima/immagini/abaco_romano.jpg" alt="Abaco romano antico" width="50%" />
      <figcaption><em>Figura 1: Un antico abaco romano</em></figcaption>
    </figure>
*   **La Pascalina (1642):** Inventata a 19 anni da Blaise Pascal, fu la prima calcolatrice meccanica con **riporto automatico** basato su ruote dentate (eseguiva però solo addizioni e sottrazioni).
    <figure>
      <img src="/info_reti_prima/immagini/pascalina.jpg" alt="Pascalina" width="50%" />
      <figcaption><em>Figura 2: La Pascalina</em></figcaption>
    </figure>
*   **Il Turco Meccanico (1769):** Presentato da Wolfgang von Kempelen come un automa capace di giocare a scacchi, era in realtà un celebre trucco: dentro la scrivania era nascosto un maestro di scacchi in carne e ossa.
    <figure>
      <img src="/info_reti_prima/immagini/automa_turco.jpg" alt="Automa turco" width="50%" />
      <figcaption><em>Figura 3: Il Turco Meccanico</em></figcaption>
    </figure>

#### 2. Babbage e Ada Lovelace: l'Idea del Computer Programmabile (1843)
Il primo salto da semplice calcolatrice a **macchina programmabile** nacque nell'Ottocento con **Charles Babbage**, che progettò la **Macchina Analitica** (*Analytical Engine*): un calcolatore meccanico dotato di memoria, unità di calcolo e **schede perforate** per cambiare istruzioni (mai costruita per intero per i limiti meccanici dell'epoca).

La matematica inglese **Ada Lovelace** (1815–1852) ne comprese il potenziale rivoluzionario: nel 1843 scrisse il **primo algoritmo della storia destinato a una macchina** e intuì che un computer avrebbe elaborato non solo numeri, ma qualsiasi simbolo (musica, testo, immagini). È riconosciuta come la **prima programmatrice della storia**.

#### 3. La Sfida di Hilbert e la Macchina di Turing (1936)
Negli anni '20 il matematico **David Hilbert** chiese se esistesse un metodo meccanico automatico capace di decidere se qualsiasi affermazione matematica fosse vera o falsa (*Entscheidungsproblem*).

Nel 1936 **Alan Turing** dimostrò che non esiste un metodo simile per *tutti* i problemi, ma per provarlo ideò il modello matematico del computer: la **Macchina di Turing**, composta da:
*   un **nastro infinito** diviso in caselle (la memoria);
*   una **testina** che legge, scrive e si sposta (il processore);
*   una **tabella di regole** e uno stato interno (il programma).

<figure>
  <img src="/info_reti_prima/immagini/turing.jpg" alt="Macchina di Turing" width="50%" />
  <figcaption><em>Figura 4: Una moderna interpretazione della Macchina di Turing</em></figcaption>
</figure>

Turing fece il passo decisivo con la **Macchina di Turing Universale**: scrivendo le *regole direttamente sul nastro* insieme ai dati, una sola macchina può eseguire qualsiasi algoritmo. Turing aveva separato per sempre l'**Hardware** (macchina fisica) dal **Software** (istruzioni intercambiabili).

#### 4. L'Architettura di Von Neumann (1945)
I primissimi calcolatori elettronici (come l'ENIAC) andavano riprogrammati a mano staccando e riattaccando cavi. Nel 1945 **John von Neumann** tradusse l'idea di Turing in un progetto elettronico concreto: il **Modello a Programma Memorizzato**, in cui **dati e istruzioni convivono nella stessa memoria centrale (RAM)**.

Possiamo visualizzare i **quattro blocchi** dell'Architettura di Von Neumann con la metafora di uno **chef in cucina**:
1.  **Memoria Centrale (RAM):** Il piano di lavoro che ospita insieme gli ingredienti (dati) e la ricetta (istruzioni).
2.  **CPU (Processore):** Il cuoco, composto da:
    *   **CU (*Control Unit*):** Legge le istruzioni dalla RAM e dirige il lavoro;
    *   **ALU (*Arithmetic Logic Unit*):** Esegue materialmente somme, calcoli e confronti logici;
    *   **Registri:** Piccolissime tasche ultra-veloci dentro la CPU per i dati del momento.
3.  **Input / Output (I/O):** Le porte verso l'esterno (tastiera/mouse in ingresso; monitor/stampante in uscita).
4.  **Bus di Sistema (i "camerieri" su pista di rame):** Tre autostrade specializzate:
    *   **Bus dei Dati (*bidirezionale*):** Trasporta dati e istruzioni tra CPU, RAM e I/O;
    *   **Bus degli Indirizzi (*unidirezionale*, dalla CPU):** Indica l'indirizzo esatto della cella di memoria da leggere o scrivere;
    *   **Bus di Controllo:** Trasporta gli ordini ("leggi", "scrivi") e sincronizza il traffico.

<figure>
  <img src="/info_reti_prima/immagini/neumann.jpg" alt="Architettura di Von Neumann" width="50%" />
  <figcaption><em>Figura 5: Architettura di Von Neumann</em></figcaption>
</figure>

:::tip[Idea chiave]
Alan Turing separò teoricamente l'**Hardware** dal **Software** con la Macchina Universale; John von Neumann tradusse quell'idea in un progetto reale mettendo **dati e istruzioni nella stessa memoria centrale (RAM)**.
:::

:::caution[Errore tipico in verifica]
Non confondere le direzioni dei Bus: il **Bus dei Dati** è *bidirezionale* (CPU ↔ RAM), mentre il **Bus degli Indirizzi** è *unidirezionale* (parte sempre dalla CPU verso la RAM o le periferiche).
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Perché Ada Lovelace è considerata la prima programmatrice della storia, mentre la Pascalina non era ancora un computer programmabile?</summary>
  <p>La Pascalina eseguiva solo addizioni e sottrazioni fisse; nel 1843 <strong>Ada Lovelace</strong> scrisse invece il primo algoritmo per la <em>Macchina Analitica</em> di Babbage, intuendo che una macchina programmabile può elaborare qualsiasi simbolo, non solo numeri.</p>
</details>

<details>
  <summary><strong>2. Domanda rapida:</strong> Quale parte della CPU esegue materialmente una somma o un confronto logico?</summary>
  <p>L'<strong>ALU</strong> (<em>Arithmetic Logic Unit</em>), coordinata dalla <strong>CU</strong> (<em>Control Unit</em>).</p>
</details>

<details>
  <summary><strong>3. Domanda rapida:</strong> Qual è il principio rivoluzionario del modello a programma memorizzato di Von Neumann?</summary>
  <p>Dati e istruzioni risiedono entrambi nella stessa memoria elettronica (RAM), permettendo di cambiare programma senza riprogrammare fisicamente cavi o interruttori.</p>
</details>

---

### Sintesi

*   **Precursori:** Dall'Abaco alla Pascalina fino al Turco Meccanico, l'uomo ha cercato di delegare i calcoli ripetitivi alle macchine.
*   **Babbage e Ada Lovelace (1843):** Progettarono il primo calcolatore programmabile a schede perforate (*Macchina Analitica*) e il primo algoritmo della storia.
*   **Alan Turing (1936):** Con la Macchina Universale dimostrò che un solo hardware può eseguire qualsiasi programma scritto in memoria, separando Hardware e Software.
*   **Architettura di Von Neumann (1945):** Introduce il programma memorizzato e divide il computer in **CPU (CU, ALU, Registri)**, **RAM**, **I/O** e **Bus** (Dati, Indirizzi, Controllo).

---

### Glossario

*   **Informatica:** Scienza del trattamento automatico dell'informazione tramite elaboratori.
*   **Pascalina:** Prima calcolatrice meccanica con riporto automatico (Blaise Pascal, 1642).
*   **Macchina Analitica:** Progetto di Charles Babbage di calcolatore meccanico programmabile su cui Ada Lovelace scrisse il primo algoritmo (1843).
*   **Macchina di Turing:** Modello matematico del calcolatore basato su nastro, testina e tabella di regole (1936).
*   **Architettura di Von Neumann:** Modello costruttivo a programma memorizzato (dati e istruzioni nella stessa RAM) formato da CPU, RAM, I/O e Bus.
*   **CPU (CU, ALU, Registri):** Processore che coordina (`CU`), calcola (`ALU`) e trattiene temporaneamente i dati (`Registri`).
*   **Bus di Sistema:** Piste elettroniche che collegano CPU, RAM e I/O (Bus Dati bidirezionale, Bus Indirizzi unidirezionale, Bus di Controllo).
