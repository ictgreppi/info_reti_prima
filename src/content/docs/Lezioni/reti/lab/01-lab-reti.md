---
title: "Lab 4 - Reti di Comunicazione (6 Missioni CLI e Browser)"
description: "Sei missioni pratiche di laboratorio per ispezionare MAC, IPv4, latenza, instradamento router, DNS, tabella ARP e certificati HTTPS reali."
---

### Introduzione

Nel Modulo 4 abbiamo studiato sulla lavagna come viaggiano i pacchetti su Internet, la differenza tra indirizzo fisico (`MAC`) e logico (`IP`), il funzionamento di Switch, Router, DNS e HTTPS. In questo laboratorio **osserveremo dal vivo la rete reale del vostro PC** usando gli stessi comandi diagnostici adoperati ogni giorno dai sistemisti di rete (nessun software aggiuntivo necessario: bastano il **Prompt dei Comandi** di Windows e un **Browser**!).

:::note[Nota per la rete scolastica]
Alcuni comandi esterni (come `ping` o `tracert` verso siti su Internet) potrebbero essere filtrati dal **Firewall** della scuola (`4.6`): in quel caso il docente vi indicherà un indirizzo interno (es. il Gateway locale) oppure potrete riprovare la missione anche dal PC di casa.
:::

---

### Missione 1: Carta d'Identità della Scheda di Rete (`ipconfig /all`)
*   **Collegamento Teorico:** Modulo 4.3 (Indirizzo MAC, IPv4, IP Privato, DHCP, DNS).
*   **Strumento:** Prompt dei comandi (`cmd`).

**Istruzioni Passo-Passo:**
1. Premi il tasto `Windows`, digita `cmd` e premi `Invio`.
2. Digita esattamente: `ipconfig /all` e premi `Invio`.
3. Scorri l'elenco fino a trovare la scheda attualmente attiva (*Scheda Ethernet* se sei collegato col cavo, oppure *Scheda LAN wireless Wi-Fi*).
4. Individua e annota sul quaderno questi cinque valori reali del tuo computer:
   *   **Indirizzo fisico (MAC):** sei coppie esadecimali separate da trattini (es. `A4-5E-60-C1-8B-2F`).
   *   **Indirizzo IPv4:** è un indirizzo privato (es. `192.168.x.x` o `10.x.x.x`)?
   *   **Gateway predefinito:** è l'indirizzo IP del **Router** della tua rete!
   *   **DHCP abilitato:** verifica se l'IP ti è stato assegnato automaticamente (`Sì`).
   *   **Server DNS:** l'indirizzo IP della "rubrica telefonica" che traduce i nomi dei siti.

---

### Missione 2: Misurare la Latenza in Millisecondi (`ping`)
*   **Collegamento Teorico:** Modulo 4.1 (Latenza in `ms`) e Modulo 4.3 (Loopback `127.0.0.1`).
*   **Strumento:** Prompt dei comandi (`cmd`).

**Istruzioni Passo-Passo:**
1. Testa prima la tua stessa scheda di rete (indirizzo di Loopback): digita `ping 127.0.0.1` e premi `Invio`. Osserva il tempo di risposta (`<1ms`!).
2. Ora fai `ping` verso il **Gateway predefinito** (il Router annotato nella Missione 1, es. `ping 192.168.1.1`). Quanto impiega un pacchetto ad andare al router e tornare nella tua LAN?
3. Infine prova un server lontano su Internet: `ping 8.8.8.8` (DNS di Google) oppure `ping www.wikipedia.org`.

> **La Sfida della Missione:**
> Confronta i tre tempi medi in millisecondi (`Loopback` vs `Router LAN` vs `Server su Internet`). Perché il terzo è molto più alto dei primi due? E quanti pacchetti sono andati persi (`Persi = 0`)?

---

### Missione 3: Inseguire i Pacchetti tra i Router (`tracert`)
*   **Collegamento Teorico:** Modulo 4.2 (Commutazione di pacchetto e Router).
*   **Strumento:** Prompt dei comandi (`cmd`).

**Istruzioni Passo-Passo:**
1. Nel Prompt dei Comandi digita: `tracert 8.8.8.8` (su Linux/macOS il comando è `traceroute 8.8.8.8`) e premi `Invio`.
2. Attendi qualche secondo: vedrai comparire riga dopo riga l'elenco numerato di tutti i **Router (hop / salti)** attraversati dai tuoi pacchetti dal PC fino al server di destinazione!
3. Nota che il **salto numero 1** è sempre il tuo Gateway locale (il router di casa o della scuola).

> **La Sfida della Missione:**
> Quanti "salti" (router intermedi) hanno compiuto i tuoi pacchetti? Se vedi righe con tre asterischi `* * *`, significa che quel router intermedio ha un **Firewall** impostato per non rispondere ai pacchetti diagnostici, pur continuando a instradare regolarmente il traffico!

---

### Missione 4: Interrogare la Rubrica di Internet (`nslookup`)
*   **Collegamento Teorico:** Modulo 4.3 (DNS — *Domain Name System*).
*   **Strumento:** Prompt dei comandi (`cmd`).

**Istruzioni Passo-Passo:**
1. Digita `nslookup www.istitutogreppi.edu.it` e premi `Invio`.
2. Osserva due blocchi nella risposta: in alto il **Server DNS** che ti ha risposto; in basso l'indirizzo **IPv4** (ed eventualmente **IPv6**) associato al dominio cercato.
3. Ripeti il comando con `nslookup www.wikipedia.org` e `nslookup www.google.com`.

> **La Sfida della Missione:**
> Nota che alcuni grandi siti restituiscono **più indirizzi IP** contemporaneamente (e sia IPv4 sia IPv6). Perché secondo te un gigante come Google non usa un solo computer con un solo indirizzo IP?

---

### Missione 5: Guardare nella Memoria dello Switch Locale (`arp -a`)
*   **Collegamento Teorico:** Modulo 4.3 (Corrispondenza tra Indirizzo IP e Indirizzo MAC nella LAN).
*   **Strumento:** Prompt dei comandi (`cmd`).

**Istruzioni Passo-Passo:**
1. Digita `arp -a` e premi `Invio`.
2. Apparirà la **tabella ARP** del tuo computer: una rubrica locale che associa ogni **Indirizzo IP** della tua rete locale al corrispondente **Indirizzo MAC** fisico.
3. Cerca nella tabella l'IP del tuo Gateway (trovato nella Missione 1) e scopri qual è l'**indirizzo MAC del Router**!

---

### Missione 6: Radiografia di HTTP, Codici di Stato e Certificato HTTPS
*   **Collegamento Teorico:** Modulo 4.4 (URL, HTTP `GET`, Codici `200`/`404`, HTTPS e Certificato Digitale).
*   **Strumento:** Browser Web (Chrome, Edge o Firefox).

**Istruzioni Passo-Passo:**
1. Apri il browser e visita questo sito di appunti (oppure `https://www.wikipedia.org`).
2. **Ispeziona il Certificato HTTPS:** Clicca sull'icona a sinistra dell'URL nella barra degli indirizzi (il lucchetto o le impostazioni sito) → *La connessione è sicura* → *Il certificato è valido*.
   *   Leggi a quale **Nome Comune (dominio)** è intestato il certificato, quale **Certification Authority** lo ha firmato e la sua **data di scadenza**.
3. **Ispeziona le Richieste HTTP:** Premi `F12` per aprire gli *Strumenti per sviluppatori (DevTools)*, seleziona la scheda **Rete (Network)** e ricarica la pagina (`F5`).
4. Osserva l'elenco di tutte le risorse caricate (HTML, CSS, immagini): controlla la colonna **Stato** (vedrai `200` o `304`) e clicca su una riga per vedere il metodo (`GET`), l'indirizzo IP remoto e la porta (`:443`).
5. **Provoca un errore `404`:** Nella barra degli indirizzi aggiungi in fondo un percorso inventato (es. `/pagina-che-non-esiste-999`) e premi `Invio`. Verifica nella scheda *Rete* che il server risponda esattamente con il codice **`404`**.

---

### Sintesi Operativa

| Comando / Strumento | Che Cosa Verifica |
| :--- | :--- |
| `ipconfig /all` | MAC, IPv4, Gateway (Router), DHCP e Server DNS locali |
| `ping <ip/dominio>` | Raggiungibilità di un nodo e **latenza** in millisecondi (`ms`) |
| `tracert <ip/dominio>` | Percorso e numero di **router** attraversati dai pacchetti |
| `nslookup <dominio>` | Risoluzione **DNS** da nome mnemonico a indirizzo IP |
| `arp -a` | Tabella locale di associazione tra **IP** e **MAC** nella LAN |
| Browser `F12` → *Rete* | Metodo `GET`, codici di stato HTTP (`200`, `404`) e certificato **HTTPS** |
