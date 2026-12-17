---
title: 1 Ripasso Generale (Moduli 1.1 - 1.13)
description: "Test di autovalutazione a risposte aperte (32 domande) su storia, architettura, hardware, logica, aritmetica binaria, compressione, CPU, sistema operativo, licenze software, File System, CLI e Cloud."
---

### Introduzione

Complimenti! Siete arrivati alla fine del primo grande blocco di questo corso. Avete viaggiato dall'Abaco fino ai microprocessori moderni e allo smartphone, scoprendo hardware, codifica, logica booleana, aritmetica binaria, compressione, ciclo della CPU, sistema operativo, licenze software, File System e Cloud.

Prima di procedere verso nuovi orizzonti, consolidate i concetti fondamentali con **32 domande a risposta aperta** che coprono ordinatamente tutte le lezioni `1.1 – 1.13`. Provate a rispondere a voce alta o sul quaderno e poi aprite **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Storia dell'Informatica e Architettura di Base (Moduli 1.1 – 1.2)

**1. Che cos'è l'Informatica e qual è stato il contributo di Babbage, Ada Lovelace e Alan Turing?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'Informatica (<em>INFORmazione + autoMATICA</em>) studia il trattamento automatico dell'informazione. Nell'Ottocento Babbage progettò la <em>Macchina Analitica</em> programmabile e <strong>Ada Lovelace</strong> scrisse il primo algoritmo della storia. Nel 1936 <strong>Alan Turing</strong> dimostrò con la <em>Macchina Universale</em> che un solo hardware può eseguire qualsiasi programma caricato in memoria, separando Hardware e Software.</p>
</details>
<br/>

**2. In cosa consiste il "Modello a Programma Memorizzato" di John von Neumann e quali sono i suoi 4 blocchi?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Dati e istruzioni convivono insieme nella stessa memoria centrale (RAM). I 4 blocchi sono: <strong>CPU</strong> (composta da CU, ALU e Registri), <strong>Memoria Centrale (RAM)</strong>, <strong>Dispositivi I/O</strong> e <strong>Bus di Sistema</strong>.</p>
</details>
<br/>

**3. Qual è la differenza tra CU e ALU e quali sono i tre Bus di sistema (con le loro direzioni)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>CU</strong> coordina e decodifica le istruzioni; l'<strong>ALU</strong> esegue calcoli e confronti logici. I tre Bus sono: <strong>Bus dei Dati</strong> (bidirezionale), <strong>Bus degli Indirizzi</strong> (unidirezionale dalla CPU) e <strong>Bus di Controllo</strong> (segnali di lettura/scrittura e sincronizzazione).</p>
</details>
<br/>

**4. Quali sono le cinque generazioni di computer e quale tecnologia caratterizza ciascuna?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1ª Valvole termoioniche; 2ª Transistor; 3ª Circuiti Integrati (Microchip); 4ª Microprocessore (Personal Computer); 5ª Architetture multi-core/parallele, Cloud Computing e Intelligenza Artificiale.</p>
</details>
<br/>

**5. Perché Federico Faggin e Pier Giorgio Perotto sono figure storiche fondamentali dell'informatica?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Federico Faggin</strong> progettò nel 1971 l'<strong>Intel 4004</strong>, il primo microprocessore commerciale (un'intera CPU su un unico chip). <strong>Pier Giorgio Perotto</strong> guidò il team Olivetti che creò nel 1965 la <strong>Programma 101</strong>, prima calcolatrice programmabile da scrivania.</p>
</details>
<br/>

**6. Che cosa afferma la Legge di Moore e perché oggi incontra limiti fisici?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Osservazione empirica (1965) secondo cui il numero di transistor su un microchip raddoppia circa ogni 18–24 mesi a parità di costo. Oggi incontra limiti perché i transistor hanno raggiunto dimensioni di pochi nanometri, vicine alla scala atomica.</p>
</details>
<br/>

#### Sezione 2: Hardware, Binario e Informazione Digitale (Moduli 1.3 – 1.4)

**7. Perché i computer usano il sistema binario (`0` e `1`) e come funziona un transistor?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Due soli stati elettrici ben separati (spento/acceso) garantiscono massima immunità al rumore elettrico. Il <strong>transistor</strong> in silicio agisce come un rubinetto elettronico: una piccola corrente sulla <em>Base</em> apre o chiude il flusso principale tra <em>Collettore</em> ed <em>Emettitore</em>.</p>
</details>
<br/>

**8. Che differenza c'è tra segnale Analogico e Digitale, e cosa fanno Campionamento e Quantizzazione?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'<strong>analogico</strong> è continuo su infiniti valori; il <strong>digitale</strong> è discreto (a gradini finiti). Un convertitore <strong>ADC</strong> digitalizza tramite <strong>Campionamento</strong> (misura il segnale a intervalli di tempo regolari) e <strong>Quantizzazione</strong> (arrotonda ogni misura al livello numerico più vicino).</p>
</details>
<br/>

**9. Cosa afferma il Teorema di Nyquist e perché i CD Audio campionano a `44.100 Hz`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La frequenza di campionamento deve essere <strong>almeno il doppio</strong> della frequenza massima del segnale (<code>fc ≥ 2 · fmax</code>) per evitare distorsioni (<em>Aliasing</em>). Poiché l'orecchio umano sente fino a ~20.000 Hz, i CD campionano a 44.100 Hz.</p>
</details>
<br/>

**10. Perché i programmatori usano il sistema Esadecimale (Base 16) insieme al Binario?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché ogni singola cifra esadecimale (<code>0–9, A–F</code>) rappresenta esattamente <strong>4 bit</strong> (<code>2⁴ = 16</code>), comprimendo visivamente le lunghe sequenze binarie senza perdere la corrispondenza diretta con i bit.</p>
</details>
<br/>

**11. Che differenza c'è tra ASCII e Unicode (UTF-8), e tra immagini Bitmap RGB e Vettoriali?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>ASCII</strong> (7 bit) codifica 128 caratteri inglesi; <strong>Unicode</strong> definisce 1.114.112 simboli di tutti gli alfabeti ed emoji (codificati in UTF-8 da 1 a 4 Byte). Le immagini <strong>Bitmap</strong> usano griglie di pixel RGB (sgranano con lo zoom); le <strong>Vettoriali</strong> usano formule geometriche e scalano all'infinito senza sgranare.</p>
</details>
<br/>

#### Sezione 3: Logica Booleana, Aritmetica Binaria e Compressione (Moduli 1.5 – 1.7)

**12. Come si comportano le porte logiche `AND`, `OR`, `NOT` e `XOR`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>AND</code> dà 1 solo se tutti gli ingressi sono 1; <code>OR</code> dà 0 solo se tutti gli ingressi sono 0; <code>NOT</code> inverte l'ingresso; <code>XOR</code> dà 1 solo se i due ingressi sono diversi tra loro.</p>
</details>
<br/>

**13. Come si ottiene un numero negativo in Complemento a 2 (CA2) e qual è il suo intervallo su 8 bit?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Si parte dal positivo su 8 bit, si invertono tutti i bit (Complemento a 1) e si somma <code>1</code>. Su 8 bit l'intervallo va da <strong><code>-128</code> a <code>+127</code></strong>: lo spazio resta sempre di 256 valori (traslato a sinistra), lo zero è unico e le sottrazioni diventano semplici addizioni.</p>
</details>
<br/>

**14. Che cos'è l'Overflow e che differenza c'è tra `KB` e `KiB`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'<strong>Overflow</strong> avviene quando il risultato supera i limiti rappresentabili con i bit fissi disponibili (es. <code>+127 + 1 = -128</code> su 8 bit in CA2). <code>KB</code> usa potenze di 10 (<code>1.000 Byte</code>), mentre <code>KiB</code> usa potenze di 2 (<code>1.024 Byte</code>).</p>
</details>
<br/>

**15. Qual è la differenza tra compressione *Lossless* (es. RLE, ZIP) e *Lossy* (es. JPEG, MP3, MP4)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Lossless</strong> è reversibile al 100% ed elimina solo ridondanze (obbligatoria per testi, codice e programmi; es. RLE comprime <code>AAAAAAAABBBB</code> in <code>8A4B</code>). <strong>Lossy</strong> è irreversibile e scarta dettagli poco percepibili dai sensi umani per ridurre il peso fino al 90–95%.</p>
</details>
<br/>

**16. Perché l'era dei modem 56k e del P2P (Napster, Kazaa) accelerò lo sviluppo di MP3 e codec video *lossy*?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché con connessioni da ~5 KB/s scaricare file grezzi (un brano CD da ~31 MB richiedeva quasi 2 ore) era impraticabile. Codec <em>lossy</em> come <strong>MP3</strong> (~3 MB) e <strong>DivX</strong> (~700 MB per un film) resero possibile la diffusione multimediale in rete, aprendo poi la strada allo streaming legale.</p>
</details>
<br/>

#### Sezione 4: Ciclo della CPU, Memorie e Linguaggi (Moduli 1.8 – 1.9)

**17. Quali sono le tre fasi del Ciclo Macchina della CPU e che ruolo ha il *Program Counter*?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Fetch</strong> (prelievo istruzione dalla RAM), <strong>Decode</strong> (decodifica da parte della CU) ed <strong>Execute</strong> (esecuzione tramite ALU/bus). Il <em>Program Counter</em> (PC) conserva l'indirizzo della prossima istruzione da prelevare.</p>
</details>
<br/>

**18. Che cos'è il "Collo di Bottiglia di Von Neumann" e come lo riduce la Gerarchia delle Memorie?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È il rallentamento dovuto al fatto che la CPU è molto più veloce della RAM. Per attenuarlo si usa una piramide di memorie: <strong>Registri → Cache → RAM</strong> (volatili, velocissime) e <strong>SSD/HDD</strong> (non volatili, capienti). La <strong>Cache</strong> trattiene vicino alla CPU i dati usati più di recente.</p>
</details>
<br/>

**19. Qual è la differenza tra un disco HDD e un SSD?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'<strong>HDD</strong> usa piatti magnetici rotanti e testine meccaniche (più lento e sensibile agli urti, economico ad alte capacità). L'<strong>SSD</strong> usa memorie Flash a stato solido senza parti mobili: è silenzioso, resistente e molto più veloce.</p>
</details>
<br/>

**20. Quali sono i sei elementi dello schema di Shannon-Weaver e perché i computer richiedono linguaggi formali?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Mittente, Destinatario, Messaggio, Canale, Codice e Rumore. I linguaggi naturali umani sono ambigui e dipendono dal contesto; un computer esige un <strong>linguaggio formale</strong> con regole rigide e prive di doppi sensi.</p>
</details>
<br/>

**21. Che differenza c'è tra linguaggi ad Alto Livello (Python) e Basso Livello (Assembly), e tra Compilatore e Interprete?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'<strong>Alto Livello</strong> è leggibile, gestisce la memoria automaticamente ed è portabile; il <strong>Basso Livello</strong> lavora direttamente sui registri della specifica CPU. Il <strong>Compilatore</strong> traduce tutto il codice in un eseguibile prima dell'avvio; l'<strong>Interprete</strong> traduce ed esegue le istruzioni una alla volta.</p>
</details>
<br/>

#### Sezione 5: Sistema Operativo, Software, File System e Cloud (Moduli 1.10 – 1.13)

**22. Qual è il ruolo del Sistema Operativo e cosa significa "Astrazione"?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il Sistema Operativo è il software di base che gestisce l'hardware e fa da ponte con l'utente. L'<strong>Astrazione</strong> nasconde i dettagli tecnici complessi (settori del disco, impulsi elettrici) mostrando concetti semplici e sicuri come cartelle, file e finestre.</p>
</details>
<br/>

**23. Come funziona la fase di Bootstrap (Boot) all'accensione del PC?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>A RAM vuota, la CPU legge il firmware permanente <strong>BIOS/UEFI</strong> sulla scheda madre, che esegue il controllo hardware (<strong>POST</strong>) e carica il Sistema Operativo dal disco nella RAM tramite il Bootloader.</p>
</details>
<br/>

**24. Descrivi i tre strati del modello "a cipolla" del Sistema Operativo e il ruolo del Kernel.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Dall'esterno verso l'interno attorno all'Hardware: <strong>Shell (Interfaccia Utente) → File System → Kernel</strong>. Il <strong>Kernel</strong> è il nucleo protetto, l'unico software autorizzato a dialogare direttamente con CPU, RAM e periferiche (tramite i Driver).</p>
</details>
<br/>

**25. Che differenza c'è tra interfaccia GUI e CLI?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>GUI</strong> è grafica (finestre, icone, mouse): intuitiva ma più pesante su CPU/RAM. La <strong>CLI</strong> è testuale (terminale): richiede di conoscere i comandi ma è leggerissima e imbattibile per automatizzare compiti ripetitivi.</p>
</details>
<br/>

**26. Spiega la differenza tra Programma e Processo, il ruolo del PID e come lo Scheduler crea il Multitasking.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>Programma</strong> è statico sul disco; il <strong>Processo</strong> è il programma vivo in RAM, identificato da un <strong>PID</strong> univoco. Lo <strong>Scheduler</strong> assegna la CPU a ciascun processo per pochi millisecondi a turno (<em>Time-Slicing</em>), creando l'illusione del <strong>Multitasking</strong>.</p>
</details>
<br/>

**27. Qual è la differenza tra Software di Base, Applicativo e di Sviluppo?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Di Base</strong>: gestisce l'hardware (OS, BIOS, driver); <strong>Applicativo</strong>: risolve compiti per l'utente (browser, office, giochi); <strong>Di Sviluppo</strong>: serve a scrivere e tradurre codice (IDE, compilatori, interpreti).</p>
</details>
<br/>

**28. Spiega la differenza tra Freeware e Software Open Source, e a cosa servono le licenze Creative Commons.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>Freeware</strong> è gratuito ma a codice sorgente chiuso; l'<strong>Open Source</strong> rende pubblico il codice sorgente permettendo di studiarlo, modificarlo e redistribuirlo (es. GPL, MIT). Le <strong>Creative Commons</strong> (es. <code>CC BY-NC-SA</code>) regolano legalmente il riutilizzo di foto, testi e materiali didattici.</p>
</details>
<br/>

**29. Che ruolo ha il File System e perché cambiare l'estensione di un file non ne cambia il contenuto?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>File System</strong> organizza i bit sul disco in file e cartelle ad albero. L'<strong>estensione</strong> (es. <code>.pdf</code>, <code>.mp3</code>) dice all'OS quale programma usare per aprire il file, ma rinominare <code>appunti.txt</code> in <code>appunti.mp3</code> non altera affatto i bit salvati sul disco.</p>
</details>
<br/>

**30. Che differenza c'è tra percorso assoluto e relativo, e tra la CLI di Windows (`CMD`) e Linux (`Bash`)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>percorso assoluto</strong> parte dalla radice (<code>C:\</code> su Windows, <code>/</code> su Linux); il <strong>relativo</strong> parte dalla cartella corrente usando <code>.</code> e <code>..</code>. Linux è <em>case-sensitive</em> e usa <code>ls</code>, <code>pwd</code>, <code>cat</code>, <code>clear</code> al posto dei rispettivi <code>dir</code>, <code>cd</code>, <code>type</code>, <code>cls</code> di Windows.</p>
</details>
<br/>

**31. Che cos'è il Cloud Computing (es. SaaS) e perché la sincronizzazione NON equivale a un vero Backup?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>Cloud</strong> eroga archiviazione e software (<em>SaaS</em>) via Internet da Data Center remoti. La <strong>sincronizzazione</strong> (OneDrive/Drive) replica in tempo reale anche cancellazioni accidentali o file cifrati da un Ransomware; un <strong>backup</strong> è invece una copia storica indipendente.</p>
</details>
<br/>

**32. In cosa consiste la Regola del Backup 3-2-1?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Conservare almeno <strong>3</strong> copie totali dei dati importanti, su almeno <strong>2</strong> supporti fisici differenti (es. SSD + disco esterno), con almeno <strong>1</strong> copia custodita fuori sede (<em>off-site</em>, es. Cloud crittografato).</p>
</details>
<br/>

---
