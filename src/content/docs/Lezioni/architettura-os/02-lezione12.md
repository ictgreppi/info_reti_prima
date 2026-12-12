---
title: "1.2 Dai Mainframe allo Smartphone: Le 5 Generazioni di Computer e i Pionieri"
description: "Dal 1945 a oggi: le 5 generazioni di calcolatori, il microprocessore di Federico Faggin, la Legge di Moore, l'Olivetti Programma 101 e la nascita di PC, GUI e smartphone."
---

### Introduzione

Nella lezione `1.1` abbiamo seguito le radici dell'informatica dall'Abaco ad Ada Lovelace, fino al 1945, anno in cui Alan Turing e John von Neumann definirono le basi teoriche e architetturali del computer moderno. All'epoca, però, un elaboratore elettronico come l'ENIAC occupava un'intera palestra, pesava trenta tonnellate e poteva essere usato soltanto da pochissimi centri di ricerca statali o militari.

Come siamo arrivati, in meno di ottant'anni, da giganti pieni di valvole incandescenti allo smartphone che teniamo in tasca — milioni di volte più potente del computer che portò l'uomo sulla Luna? In questa lezione proseguiamo il filo cronologico della **storia moderna dell'informatica**, conoscendo le **cinque generazioni di computer** e i grandi pionieri (inclusi due protagonisti italiani decisivi) che hanno trasformato un'apparecchiatura da laboratorio in uno strumento quotidiano universale.

---

### Sviluppo dell'Argomento

#### 1. Le Cinque Generazioni di Calcolatori
Gli storici dell'informatica dividono l'evoluzione dell'hardware moderno in **cinque generazioni**, scandite ogni volta da una svolta tecnologica nella miniaturizzazione:

| Generazione | Periodo Indicativo | Tecnologia Chiave | Caratteristiche ed Esempi |
| :--- | :--- | :--- | :--- |
| **1ª Generazione** | 1940 – 1955 | **Valvole termoioniche** | Enormi, caldissimi, fragili, programmati in codice macchina (`ENIAC`, `EDVAC`). |
| **2ª Generazione** | 1956 – 1963 | **Transistor** | Più piccoli, veloci e affidabili; nascono i primi linguaggi ad alto livello (`FORTRAN`, `COBOL`). |
| **3ª Generazione** | 1964 – 1970 | **Circuiti Integrati (Microchip)** | Migliaia di transistor incisi su una singola piastrina di silicio; nascono i sistemi operativi moderni e i *Mainframe* aziendali (`IBM System/360`). |
| **4ª Generazione** | 1971 – oggi | **Microprocessore (VLSI)** | Un'intera CPU su un unico chip (`Intel 4004`). Nascono il **Personal Computer**, gli smartphone e Internet. |
| **5ª Generazione** | In corso | **Parallelismo, Cloud e IA** | Chip multi-core e GPU dedicate, calcolo distribuito nel Cloud, reti neurali e prime sperimentazioni di calcolo quantistico. |

<figure class="schema-svg">
  <svg viewBox="0 0 760 150" width="720" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linea del tempo delle cinque generazioni di computer">
  <line x1="50" y1="62" x2="710" y2="62" stroke="#38bdf8" stroke-width="4"/>
  <circle cx="80" cy="62" r="16" fill="#ef4444" stroke="#ffffff" stroke-width="2.5"/>
  <text x="80" y="67" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#ffffff">1ª</text>
  <text x="80" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="800" fill="#f87171">Valvole</text>
  <text x="80" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#94a3b8">1940–1955</text>
  <circle cx="230" cy="62" r="16" fill="#f59e0b" stroke="#ffffff" stroke-width="2.5"/>
  <text x="230" y="67" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#ffffff">2ª</text>
  <text x="230" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="800" fill="#fbbf24">Transistor</text>
  <text x="230" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#94a3b8">1956–1963</text>
  <circle cx="380" cy="62" r="16" fill="#22c55e" stroke="#ffffff" stroke-width="2.5"/>
  <text x="380" y="67" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#ffffff">3ª</text>
  <text x="380" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="800" fill="#4ade80">Microchip (IC)</text>
  <text x="380" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#94a3b8">1964–1970</text>
  <circle cx="530" cy="62" r="16" fill="#3b82f6" stroke="#ffffff" stroke-width="2.5"/>
  <text x="530" y="67" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#ffffff">4ª</text>
  <text x="530" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="800" fill="#60a5fa">Microprocessore</text>
  <text x="530" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#94a3b8">1971 → PC</text>
  <circle cx="680" cy="62" r="16" fill="#8b5cf6" stroke="#ffffff" stroke-width="2.5"/>
  <text x="680" y="67" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#ffffff">5ª</text>
  <text x="680" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="800" fill="#c084fc">Cloud &amp; IA</text>
  <text x="680" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#94a3b8">Oggi</text>
  </svg>
  <figcaption>Evoluzione delle cinque generazioni di computer: dalla miniaturizzazione fisica alla potenza distribuita e intelligente.</figcaption>
</figure>

#### 2. Il Miracolo del Silicio: Federico Faggin e la Legge di Moore
Il passaggio più decisivo per la società moderna avvenne nel **1971** nella Silicon Valley, quando un fisico italiano di Vicenza, **Federico Faggin**, guidò la progettazione e la realizzazione fisica del primo microprocessore commerciale della storia: l'**Intel 4004**.
*   Per la prima volta, l'intera CPU (Control Unit, ALU e registri) non richiedeva più interi armadi di schede elettroniche, ma era stata integrata in un singolo chip grande quanto un'unghia contenente `2.300` transistor.
*   Faggin sviluppò la tecnologia *Silicon Gate* che rese possibile costruire microchip affidabili e compatti (e anni dopo progettò anche il celebre processore **Zilog Z80**, che incontreremo parlando di Assembly nella lezione `1.9`, e inventò il touchpad capacitivo!).

Questa corsa vertiginosa era stata prevista nel 1965 da **Gordon Moore** (co-fondatore di Intel) nella celebre **Legge di Moore**:
> *Il numero di transistor integrabili su un microchip a parità di costo raddoppia circa ogni 18–24 mesi.*

Per oltre cinquant'anni questa legge empirica ha spiegato perché i computer sono diventati costantemente più piccoli, più potenti e più economici (passando dai `2.300` transistor del 1971 agli oltre `50–100 miliardi` di transistor nei chip attuali). Oggi ci stiamo avvicinando ai **limiti fisici della materia** (pochi nanometri, grandi quanto una manciata di atomi): per questo i produttori non aumentano più solo la frequenza di clock, ma puntano su architetture **multi-core** e processori specializzati (GPU per grafica e intelligenza artificiale).

#### 3. La Nascita del Personal Computer e della GUI
Fino agli anni '60, i computer erano *Mainframe* condivisi da intere università o banche. L'idea di un **computer personale da scrivania** nacque grazie a una serie di tappe rivoluzionarie:

1.  **Olivetti Programma 101 (1965 — Ivrea, Italia):** Progettata dal team guidato da **Pier Giorgio Perotto**, presentata a New York e acquistata persino dalla NASA per la missione Apollo 11. È considerata la prima calcolatrice programmabile da scrivania della storia (la "Perottina"), dotata di cartoline magnetiche per salvare i programmi: dimostrò al mondo che un elaboratore poteva stare sopra una scrivania ed essere usato da una persona sola.
2.  **La Rivoluzione del Personal Computer (Anni '70–'80):** Grazie ai microprocessori economici, nacquero computer destinati a famiglie, scuole e uffici: dall'**Apple II** (1977, Steve Wozniak e Steve Jobs) al celebre **IBM PC** (1981), che definì uno standard hardware aperto copiato da decine di produttori (i cosiddetti "PC compatibili").
3.  **Lo Xerox PARC e la Nascita della GUI:** Nei laboratori di ricerca **Xerox PARC** (anni '70) nacque il computer sperimentale *Xerox Alto*, che introdusse per la prima volta la **metafora della scrivania**: finestre, icone, menu e il **mouse**. Questa visione fu poi portata al grande pubblico dal **Macintosh** di Apple (1984) e da **Microsoft Windows**, rendendo il computer accessibile a miliardi di persone.
4.  **L'Era Mobile e del Cloud (Dal 2007 a oggi):** L'integrazione di CPU a bassissimo consumo (architettura *ARM*), schermi touchscreen e connessione wireless permanente ha concentrato la potenza di un vecchio supercomputer nello **smartphone**, mentre i calcoli più pesanti vengono oggi delegati a enormi Data Center remoti nel **Cloud**.

:::tip[Idea chiave]
La storia dell'informatica moderna è guidata da due forze parallele: la **miniaturizzazione hardware** (dalla valvola al microprocessore di Federico Faggin, descritta dalla Legge di Moore) e la **democratizzazione dell'uso** (dal mainframe riservato agli scienziati al Personal Computer con GUI, fino allo smartphone).
:::

:::caution[Errore tipico in verifica]
La **Legge di Moore** non è una legge fisica della natura come la gravità, ma un'**osservazione empirica ed economica** che ha guidato l'industria dei microchip per decenni e che oggi incontra limiti fisici reali a scala atomica.
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Perché la Olivetti Programma 101 (1965) è considerata una pietra miliare della storia dell'informatica?</summary>
  <p>Progettata a Ivrea dal team di <strong>Pier Giorgio Perotto</strong> (e usata anche dalla NASA per l'Apollo 11), fu la prima calcolatrice programmabile da scrivania con schede magnetiche: dimostrò che un elaboratore poteva essere usato personalmente da una sola persona.</p>
</details>

<details>
  <summary><strong>2. Domanda rapida:</strong> Quale innovazione introdusse l'Intel 4004 progettato da Federico Faggin nel 1971?</summary>
  <p>Fu il primo <strong>microprocessore</strong> commerciale: integrò un'intera CPU su un unico chip di silicio, aprendo la 4ª generazione e l'era del Personal Computer.</p>
</details>

<details>
  <summary><strong>3. Vero o Falso:</strong> La metafora grafica della scrivania (finestre, icone e mouse) fu inventata originariamente da Windows negli anni '90.</summary>
  <p><strong>Falso.</strong> Nacque nei laboratori <strong>Xerox PARC</strong> negli anni '70 (<em>Xerox Alto</em>) e venne poi diffusa sul mercato di massa da Apple Macintosh (1984) e Windows.</p>
</details>

---

### Sintesi

*   **Le 5 Generazioni:** L'evoluzione hardware dal 1945 a oggi procede per salti tecnologici: valvole → transistor → circuiti integrati (microchip) → microprocessore → calcolo parallelo, Cloud e IA.
*   **Il Microprocessore e la Legge di Moore:** L'Intel 4004 di **Federico Faggin** (1971) aprì la strada alla miniaturizzazione esponenziale descritta da Gordon Moore, oggi affiancata da architetture multi-core e GPU.
*   **Dal Mainframe al PC e allo Smartphone:** Dalla pionieristica **Olivetti Programma 101** ai PC degli anni '80, dalla GUI dello **Xerox PARC** fino ai dispositivi mobili moderni, il computer è diventato uno strumento personale e quotidiano.

---

### Glossario

*   **Circuito Integrato (Microchip):** Singola piastrina di silicio su cui sono incisi contemporaneamente migliaia o miliardi di componenti elettronici interconnessi.
*   **Microprocessore:** Circuito integrato che racchiude un'intera CPU su un solo chip; il primo modello commerciale fu l'Intel 4004 (1971) realizzato da Federico Faggin.
*   **Legge di Moore:** Previsione empirica (1965) secondo cui il numero di transistor su un chip raddoppia circa ogni 18–24 mesi a parità di costo.
*   **Mainframe:** Elaboratore centrale di grandi dimensioni, ad altissima affidabilità, progettato per servire contemporaneamente centinaia o migliaia di utenti in banche, enti e grandi aziende.
*   **Personal Computer (PC):** Computer compatto, economico e destinato all'uso diretto da parte di un singolo individuo.
*   **Olivetti Programma 101:** Prima calcolatrice programmabile da scrivania (1965, ideata da Pier Giorgio Perotto a Ivrea), precursore storico del personal computer.
