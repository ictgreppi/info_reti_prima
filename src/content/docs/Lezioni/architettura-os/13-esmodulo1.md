---
title: 1 Ripasso Generale (Moduli 1.1 - 1.12)
description: "Test di autovalutazione a risposte aperte su storia dell'informatica, architettura, hardware, logica, aritmetica binaria, compressione, CPU, sistema operativo, licenze software, backup e Cloud"
---

### Introduzione

Complimenti! Siete arrivati alla fine del primo grande blocco di questo corso. Avete viaggiato dall'Abaco fino ai microprocessori moderni e allo smartphone, scoprendo hardware, codifica, logica booleana, aritmetica binaria, compressione, ciclo della CPU, sistema operativo, licenze software e Cloud.

Prima di procedere verso nuovi orizzonti, è il momento di consolidare quanto appreso: troverete **50 domande a risposta aperta** ordinate esattamente secondo il percorso dei moduli `1.1 – 1.12`.
Leggete la domanda, provate a formulare la risposta a voce alta o sul quaderno e poi cliccate su **"Mostra la risposta"** per verificare se avete centrato il bersaglio. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Storia dell'Informatica e Architettura di Base (Moduli 1.1 – 1.2)

**1. Da quali parole deriva il termine "Informatica" e qual è il suo significato profondo?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Deriva dall'unione delle parole francesi INFORmazione e autoMATICA. È la scienza che studia come trattare, organizzare e gestire le informazioni in modo logico e automatico, per delegare la fatica mentale a una macchina.</p>
</details>
<br/>

**2. Qual è stata l'intuizione geniale di Alan Turing con la sua "Macchina Universale" (e cosa avevano già anticipato Babbage e Ada Lovelace)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Già nell'Ottocento Babbage e Ada Lovelace avevano ideato la <em>Macchina Analitica</em> programmabile e il primo algoritmo. Turing dimostrò poi matematicamente che non serve costruire una macchina hardware diversa per ogni tipo di calcolo: una singola macchina universale può svolgere qualsiasi compito ricevendo le istruzioni sul nastro (separando definitivamente l'Hardware dal Software).</p>
</details>
<br/>

**3. In cosa consiste il "Modello a Programma Memorizzato" di John von Neumann?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È il principio secondo cui i dati da elaborare e le istruzioni del programma convivono fisicamente all'interno della stessa memoria elettronica, eliminando la necessità di riprogrammare i computer staccando e riattaccando cavi a mano.</p>
</details>
<br/>

**4. Quali sono i quattro blocchi fondamentali dell'Architettura di Von Neumann?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1) Memoria Centrale (RAM); 2) CPU (Processore); 3) Dispositivi di Input/Output; 4) Bus di Sistema (per far comunicare i vari componenti).</p>
</details>
<br/>

**5. Qual è la differenza tra CU e ALU all'interno della CPU?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La CU (Control Unit) è il "direttore d'orchestra": preleva le istruzioni dalla memoria e decide cosa fare. L'ALU (Arithmetic Logic Unit) è il "braccio operativo" che esegue fisicamente i calcoli matematici e le operazioni logiche.</p>
</details>
<br/>

**6. A cosa servono i Bus di sistema e in quali tre categorie si dividono?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I Bus sono i collegamenti fisici (autostrade di rame) su cui viaggiano le informazioni. Si dividono in: Bus dei Dati (trasporta le informazioni), Bus degli Indirizzi (indica le posizioni in memoria) e Bus di Controllo (invia i comandi operativi).</p>
</details>
<br/>

**7. Quali sono le cinque generazioni di computer e quale tecnologia caratterizza ciascuna?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1ª Valvole termoioniche; 2ª Transistor; 3ª Circuiti Integrati (Microchip); 4ª Microprocessore (VLSI, Personal Computer); 5ª Architetture parallele, Cloud Computing e Intelligenza Artificiale.</p>
</details>
<br/>

**8. Perché Federico Faggin e Pier Giorgio Perotto sono figure storiche fondamentali dell'informatica?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Federico Faggin</strong> progettò nel 1971 l'<strong>Intel 4004</strong>, il primo microprocessore commerciale della storia (un'intera CPU su un unico chip). <strong>Pier Giorgio Perotto</strong> guidò il team Olivetti che creò nel 1965 la <strong>Programma 101</strong>, prima calcolatrice programmabile da scrivania.</p>
</details>
<br/>

**9. Che cosa afferma la Legge di Moore e perché oggi incontra dei limiti?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Afferma che il numero di transistor su un microchip raddoppia circa ogni 18–24 mesi a parità di costo. Oggi incontra limiti fisici perché i transistor hanno raggiunto dimensioni di pochi nanometri, vicine alla scala atomica.</p>
</details>
<br/>

#### Sezione 2: Hardware, Binario e Informazione Digitale (Moduli 1.3 – 1.4)

**10. Qual è la differenza fondamentale tra l'Hardware e il Software?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'Hardware è la parte fisica, tangibile e materiale (si può toccare). Il Software è la parte logica, intangibile, fatta di pura matematica e istruzioni (programmi, dati, OS).</p>
</details>
<br/>

**11. Che differenza c'è tra un segnale Analogico e uno Digitale?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il segnale analogico è continuo, fluido e assume infiniti valori nel tempo (come una rampa o un'onda). Il segnale digitale è discreto (a gradini) e assume solo un numero finito di valori definiti (es. 0 e 1).</p>
</details>
<br/>

**12. Cos'è il campionamento di un segnale (es. audio)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È il processo con cui un segnale continuo (la voce) viene "fotografato" un tot di volte al secondo. Ogni fotografia diventa un campione numerico (Sample), trasformando l'onda in una scala a gradini digitale.</p>
</details>
<br/>

**13. Cosa afferma, in parole semplici, il Teorema di Nyquist?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Afferma che per digitalizzare correttamente un segnale analogico senza perdere informazioni (o distorcerlo), bisogna campionarlo a una frequenza che sia almeno il doppio della frequenza massima presente nel segnale originale.</p>
</details>
<br/>

**14. Che cos'è un Pixel?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il Pixel (Picture Element) è il più piccolo quadratino colorato che compone un'immagine digitale Raster. Insieme a migliaia di altri pixel forma una griglia visibile sul monitor.</p>
</details>
<br/>

**15. Come funziona il modello di colore RGB?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il modello RGB (Red, Green, Blue) crea tutti i colori miscelando tre canali di luce: Rosso, Verde e Blu. Variando l'intensità di ciascun canale (solitamente da 0 a 255) si ottengono milioni di sfumature diverse.</p>
</details>
<br/>

**16. Se imposto i valori RGB a (R:0, G:0, B:0) che colore ottengo? E con (R:255, G:255, B:255)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Con tutti i valori a 0 ottengo il Nero (assenza totale di luce). Con tutti i valori al massimo (255) ottengo il Bianco puro (somma di tutta la luce).</p>
</details>
<br/>

#### Sezione 3: Logica Booleana, Aritmetica Binaria e Compressione (Moduli 1.5 – 1.7)

**17. Su quali valori si basa l'Algebra di Boole e perché si adatta perfettamente ai computer?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Si basa solo su due valori: Vero (1) e Falso (0). È perfetta per i computer perché i circuiti elettronici riconoscono facilmente due soli stati fisici: presenza di corrente (1) o assenza di corrente (0).</p>
</details>
<br/>

**18. Qual è la regola fondamentale di una porta logica AND?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La porta AND restituisce Vero (1) SOLO SE tutti i suoi input sono contemporaneamente Veri (1). Altrimenti restituisce Falso (0).</p>
</details>
<br/>

**19. In quale unico caso l'uscita di una porta OR risulta Falsa (0)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La porta OR restituisce Falso (0) SOLO SE tutti i suoi input sono falsi (0). Basta che almeno un input sia Vero (1) per far scattare l'uscita su Vero.</p>
</details>
<br/>

**20. Come si comporta la porta logica NOT?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È un invertitore. Prende un solo input e ne restituisce l'esatto contrario. Se entra 1, esce 0. Se entra 0, esce 1.</p>
</details>
<br/>

**21. Qual è la differenza tra una porta OR e una porta XOR (OR Esclusivo)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La OR classica restituisce 1 anche se entrambi gli input sono 1. La XOR invece è "esclusiva": restituisce 1 solo se gli input sono diversi tra loro (uno a 1 e l'altro a 0). Se sono uguali (entrambi 0 o entrambi 1) restituisce 0.</p>
</details>
<br/>

**22. Come si costruisce la rappresentazione di un numero negativo in Complemento a 2 e perché è preferita a Modulo e Segno?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Si parte dalla rappresentazione binaria del numero positivo su N bit, si invertono tutti i bit (Complemento a 1) e si somma <code>1</code>. È preferita perché elimina il doppio zero e permette alla CPU di eseguire le sottrazioni come semplici addizioni binarie usando lo stesso circuito.</p>
</details>
<br/>

**23. Che cos'è l'Overflow nell'aritmetica del calcolatore?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È l'errore che si verifica quando il risultato di un'operazione supera il valore massimo (o scende sotto il minimo) rappresentabile nel numero fisso di bit disponibili, producendo un risultato completamente errato (es. un numero positivo grande che diventa negativo in CA2).</p>
</details>
<br/>

**24. Che differenza c'è tra un Kilobyte (`KB`) e un Kibibyte (`KiB`)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il Kilobyte (<code>KB</code>) segue i prefissi decimali del Sistema Internazionale e vale esattamente <code>1.000 Byte</code> (10³). Il Kibibyte (<code>KiB</code>) segue lo standard binario IEC e vale <code>1.024 Byte</code> (2¹⁰).</p>
</details>
<br/>

**25. Qual è la differenza fondamentale tra compressione *Lossless* e compressione *Lossy*?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La compressione <strong>Lossless</strong> (es. ZIP, PNG, FLAC) è reversibile al 100% e non perde alcun bit eliminando solo ridondanze matematiche. La compressione <strong>Lossy</strong> (es. JPEG, MP3, MP4) è irreversibile e scarta dettagli poco percepibili da occhio o orecchio umano per ottenere file molto più piccoli.</p>
</details>
<br/>

**26. Come funziona in modo intuitivo l'algoritmo Lossless RLE (*Run-Length Encoding*)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Sostituisce lunghe sequenze consecutive dello stesso simbolo con il numero di ripetizioni seguito dal simbolo stesso (es. <code>AAAAAAAABBBB</code> diventa <code>8A4B</code>), consentendo una ricostruzione identica all'originale.</p>
</details>
<br/>

**27. Perché la diffusione di Internet negli anni '90–2000 (modem 56k, Napster, Kazaa) accelerò enormemente lo sviluppo della compressione *lossy* audio e video?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché con le connessioni lente dell'epoca (~5 KB/s reali) era impraticabile trasmettere file non compressi (un brano da 31 MB richiedeva quasi due ore). Codec <em>lossy</em> come <strong>MP3</strong> (~3 MB) e <strong>DivX</strong> (~700 MB per un film) resero possibile lo scambio multimediale in rete, spingendo poi l'industria a creare gli attuali servizi di streaming legale.</p>
</details>
<br/>

#### Sezione 4: Ciclo della CPU, Memorie e Linguaggi (Moduli 1.8 – 1.9)

**28. Quali sono le tre fasi del Ciclo Macchina della CPU e che ruolo ha il *Program Counter*?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Le tre fasi sono <strong>Fetch</strong> (prelievo dell'istruzione dalla RAM), <strong>Decode</strong> (decodifica da parte della CU) ed <strong>Execute</strong> (esecuzione materiale tramite ALU o bus). Il <em>Program Counter</em> (PC) è il registro che memorizza sempre l'indirizzo in RAM della prossima istruzione da prelevare.</p>
</details>
<br/>

**29. Che cos'è il "Collo di Bottiglia di Von Neumann" e come lo si attenua?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È il rallentamento dovuto al fatto che la CPU è molto più veloce della RAM e dei bus che trasportano dati e istruzioni. Per attenuarlo si interpone tra CPU e RAM la <strong>Memoria Cache</strong> (piccola ma velocissima), che conserva i dati usati più di frequente.</p>
</details>
<br/>

**30. Elenca i livelli della Gerarchia delle Memorie dal più veloce al più lento e distingui quelle volatili da quelle non volatili.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Dal più veloce al più lento: <strong>Registri CPU → Cache → RAM → Memorie di massa (SSD / HDD)</strong>. Registri, Cache e RAM sono <strong>volatili</strong> (si svuotano allo spegnimento); ROM, SSD e HDD sono <strong>non volatili</strong> (permanenti).</p>
</details>
<br/>

**31. Qual è la differenza costruttiva e prestazionale tra un disco HDD e un SSD?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'HDD utilizza piatti magnetici rotanti e testine meccaniche (più lento, rumoroso e sensibile agli urti, ma economico ad alte capacità). L'SSD usa chip di memoria Flash a stato solido senza parti mobili: è silenzioso, resistente e molto più veloce.</p>
</details>
<br/>

#### Sezione 5: Sistema Operativo, Software, File System e Cloud (Moduli 1.10 – 1.12)

**32. Qual è lo scopo primario del Sistema Operativo?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È il software di base che gestisce l'hardware, fungendo da "traduttore" tra il linguaggio umano (astratto) e l'elettronica (codice binario), rendendo l'uso del computer accessibile a tutti e non solo agli ingegneri.</p>
</details>
<br/>

**33. Che cosa si intende con "Astrazione" informatica?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'astrazione è il principio con cui i complessi dettagli tecnici (es. settori del disco fisso e indirizzi binari) vengono nascosti all'utente, presentando invece concetti semplificati e visivi (es. icone di cartelle e file).</p>
</details>
<br/>

**34. Cos'è il processo di Bootstrap (Boot)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È la fase di avvio della macchina. Il firmware (BIOS/UEFI) accende l'hardware, fa un rapido controllo di integrità (POST) e va a pescare il Sistema Operativo dal disco fisso per copiarlo nella memoria RAM.</p>
</details>
<br/>

**35. Cosa fa il BIOS e dove è salvato?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il BIOS è un firmware installato permanentemente su un chip della scheda madre. Serve a interfacciarsi con l'hardware al primissimo istante di accensione del PC.</p>
</details>
<br/>

**36. Nella struttura "a cipolla" del Sistema Operativo, cos'è il Kernel?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È il nocciolo, lo strato più profondo, protetto e delicato. È l'unica parte del software autorizzata a dare comandi fisici diretti alla CPU e alla memoria. Se il Kernel si blocca, il PC va in crash.</p>
</details>
<br/>

**37. Che differenza c'è tra interfaccia GUI e CLI?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La GUI (Interfaccia Grafica) è visiva, usa icone e mouse, è facile e pesante per le risorse. La CLI (Linea di Comando) è testuale, non usa il mouse, richiede di conoscere i comandi a memoria ma è velocissima e leggerissima.</p>
</details>
<br/>

**38. Spiega la differenza tra un Programma e un Processo.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un Programma è l'insieme di dati statici e fermi, memorizzati sul disco fisso. Quando l'utente lo avvia e il programma viene caricato attivamente nella memoria RAM in esecuzione, prende il nome di Processo.</p>
</details>
<br/>

**39. Chi o cosa assegna i numeri PID ai processi?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il Process Identifier (PID) viene assegnato dal Sistema Operativo per distinguere univocamente e gestire ogni processo caricato nella RAM.</p>
</details>
<br/>

**40. Cos'è e a cosa serve lo Scheduler?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È il modulo del Sistema Operativo che fa da "vigile urbano". Decide quale processo può usare la CPU in un preciso momento, mettendo in pausa gli altri.</p>
</details>
<br/>

**41. Come si crea l'illusione del Multitasking in un PC con una singola CPU?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Lo Scheduler assegna la CPU a un processo diverso ogni frazione infinitesimale di secondo (Time-Slicing). Alternando i processi a una velocità inumana, all'utente sembra che il computer stia facendo decine di cose contemporaneamente.</p>
</details>
<br/>

**42. Qual è la differenza tra Software di Base, Software Applicativo e Software di Sviluppo?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>Software di Base</strong> gestisce l'hardware (OS, BIOS, driver); il <strong>Software Applicativo</strong> svolge attività per l'utente finale (browser, office, giochi); il <strong>Software di Sviluppo</strong> serve ai programmatori per scrivere ed eseguire codice (IDE, compilatori, interpreti).</p>
</details>
<br/>

**43. Spiega la differenza tra Freeware e Software Open Source.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>Freeware</strong> è gratuito ma a codice sorgente chiuso (non studiabile né modificabile). L'<strong>Open Source</strong> rende pubblico il codice sorgente permettendo di studiarlo, migliorarlo e redistribuirlo secondo la licenza (es. GPL o MIT).</p>
</details>
<br/>

**44. A cosa servono le licenze Creative Commons (es. `CC BY-NC-SA`)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Permettono agli autori di testi, foto e materiali didattici di autorizzare legalmente il riutilizzo delle proprie opere specificando condizioni chiare: citare l'autore (<code>BY</code>), uso non commerciale (<code>NC</code>), condividere con la stessa licenza (<code>SA</code>) o nessuna modifica (<code>ND</code>).</p>
</details>
<br/>

**45. Che ruolo ha il File System e perché l'estensione di un file (es. `.pdf`, `.mp3`) è essenziale?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il File System organizza i bit sul disco in una struttura ad albero navigabile di directory e file. L'estensione dice al Sistema Operativo quale programma associato usare per interpretare correttamente quei bit.</p>
</details>
<br/>

**46. Che differenza c'è tra un percorso assoluto e un percorso relativo nel File System?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>percorso assoluto</strong> parte sempre dalla radice (<code>C:\</code> o <code>/</code>) ed è valido da qualsiasi posizione; il <strong>percorso relativo</strong> parte dalla cartella corrente usando simboli come <code>.</code> (corrente) e <code>..</code> (cartella superiore).</p>
</details>
<br/>

**47. Quali sono le principali differenze tra la CLI di Windows (`CMD`) e quella di Linux (`Bash`)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Cambia la radice (<code>C:\</code> vs <code>/</code>), il separatore (<code>\</code> vs <code>/</code>), la sensibilità alle maiuscole (Linux è <em>case-sensitive</em>) e alcuni nomi di comando: <code>dir</code> ↔ <code>ls</code>, <code>cd</code> ↔ <code>pwd</code>, <code>type</code> ↔ <code>cat</code>, <code>cls</code> ↔ <code>clear</code> (mentre <code>cd ..</code> e <code>mkdir</code> sono uguali).</p>
</details>
<br/>

**48. Perché la sincronizzazione su OneDrive o Google Drive NON equivale a un vero Backup?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché la sincronizzazione replica in tempo reale anche le cancellazioni accidentali o i file cifrati da un Ransomware. Un <strong>backup</strong> è invece una copia storica indipendente che permette di recuperare lo stato precedente a un incidente.</p>
</details>
<br/>

**49. In cosa consiste la Regola del Backup 3-2-1?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Conservare almeno <strong>3</strong> copie totali dei dati importanti, su almeno <strong>2</strong> supporti fisici differenti (es. SSD + disco esterno), con almeno <strong>1</strong> copia custodita fuori sede (<em>off-site</em>, es. Cloud crittografato).</p>
</details>
<br/>

**50. Qual è la differenza tra un linguaggio compilato e un linguaggio interpretato (e perché serve un traduttore)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La CPU comprende solo il Codice Macchina binario. Un <strong>compilatore</strong> traduce l'intero codice sorgente in un file eseguibile prima dell'avvio (massima velocità); un <strong>interprete</strong> traduce ed esegue il codice riga per riga in tempo reale (maggiore portabilità e rapidità di test).</p>
</details>
<br/>

---
