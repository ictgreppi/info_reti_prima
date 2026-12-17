---
title: "Lab 1.3 - Percorsi, Backup 3-2-1, Phishing e Licenze"
description: "Cinque missioni pratiche guidate su percorsi assoluti e relativi, progettazione di un piano Backup 3-2-1, analisi di email di phishing, entropia password e licenze Creative Commons."
---

### Introduzione

Questo laboratorio accompagna le lezioni `1.12` (*Software e Licenze*), `1.13` (*Percorsi, Backup e Cloud*) e la pagina di Educazione Civica (*Sicurezza Informatica e Difesa Digitale*). Attraverso **5 missioni pratiche** — svolgibili sia al PC sia in piccoli gruppi con discussione in aula — trasformeremo i principi teorici in abitudini professionali concrete.

---

### Missione 1: Navigazione nel File System con Percorsi Assoluti e Relativi
*   **Collegamento Teorico:** Modulo 1.13 (Albero del File System, `.` e `..`).
*   **Strumento:** Prompt dei Comandi (`cmd`).

**Istruzioni Passo-Passo:**
1. Apri il Prompt dei Comandi (`cmd`) e spostati sul Desktop (`cd Desktop` oppure `cd OneDrive\Desktop`).
2. Crea questa piccola struttura ad albero usando solo comandi CLI:
   ```text
   mkdir CorsoInfo
   mkdir CorsoInfo\Teoria
   mkdir CorsoInfo\Laboratorio
   echo "Appunti di reti" > CorsoInfo\Teoria\reti.txt
   ```
3. Entra nella cartella `Laboratorio` con un percorso relativo: `cd CorsoInfo\Laboratorio`.
4. **La Sfida del Percorso Relativo:** Senza uscire dalla cartella `Laboratorio`, leggi il contenuto del file `reti.txt` che sta nella cartella sorella `Teoria` digitando un solo comando con `..`:
   ```text
   type ..\Teoria\reti.txt
   ```
5. Ora visualizza l'intero albero che hai creato risalendo di un livello (`cd ..`) e digitando `tree /f`. Al termine pulisci la cartella di prova se richiesto dal docente.

---

### Missione 2: Progettare un Piano di Backup 3-2-1
*   **Collegamento Teorico:** Modulo 1.13 (Sincronizzazione ≠ Backup, Regola 3-2-1).

**Scenario:** Immagina di lavorare per 3 mesi alla tua tesina di fine anno (documenti, codice Python e immagini). Valuta questi tre piani di salvataggio proposti da tre compagni e indica quali regole della **3-2-1** rispettano o violano:

1. **Piano di Marco:** Salva la cartella sul Desktop e ne fa una seconda copia dentro `Documenti\Backup_Tesina` sullo stesso SSD del portatile.
2. **Piano di Giulia:** Salva la cartella dentro OneDrive sincronizzato sul PC (e basta).
3. **Piano di Sara:** Lavora sull'SSD del PC, ogni venerdì copia una versione datata (`Tesina_2026_05_15.zip`) su un hard disk esterno USB che tiene a casa e carica una copia compressa separata su uno spazio Cloud scolastico.

<details>
  <summary><strong>Verifica la tua analisi dei 3 piani</strong></summary>
  <ul>
    <li><strong>Marco (Non valido):</strong> ha solo 2 copie sullo <strong>stesso identico disco</strong> (0 protezione da guasto SSD o furto del portatile; viola tutte e tre le cifre 3-2-1).</li>
    <li><strong>Giulia (Rischioso):</strong> usa solo <strong>sincronizzazione</strong>, non un vero backup indipendente; se cancella un file per sbaglio o prende un Ransomware, il danno si propaga sul Cloud.</li>
    <li><strong>Sara (Corretto — 3-2-1 rispettata!):</strong> ha <strong>3 copie</strong> (PC + disco USB + archivio Cloud separato), su <strong>2 supporti diversi</strong> (SSD + HDD esterno) e <strong>1 copia fuori sede</strong> (Cloud).</li>
  </ul>
</details>

---

### Missione 3: Caccia al Phishing (Analisi di 3 Messaggi Sospetti)
*   **Collegamento Teorico:** Educazione Civica (*Sicurezza Informatica*) e Modulo 4.4 (Anatomia URL e HTTPS).

Analizza attentamente questi tre messaggi ricevuti e individua **tutti i campanelli d'allarme** prima di aprire le soluzioni:

#### Caso A — Email apparentemente dalla "Banca"
*   **Mittente:** `Servizio Clienti <sicurezza@banca-verifica-conto99.xyz>`
*   **Oggetto:** `URGENTE: Conto sospeso entro 2 ore!`
*   **Testo:** *"Gentile cliente, abbiamo rilevato un accesso anomalo. Clicca subito su `https://banca-italia.sicurezza-login.com/verifica` e inserisci codice cliente e password per evitare il blocco definitivo."*

#### Caso B — SMS da un finto "Corriere" (*Smishing*)
*   **Testo:** *"Il tuo pacco è bloccato al deposito per indirizzo incompleto. Paga 1,99 € di sdoganamento entro oggi qui: `http://consegne-rapide-info.cc/pacco`."*

#### Caso C — Email scolastica reale
*   **Mittente:** `segreteria@istitutogreppi.edu.it`
*   **Oggetto:** `Circolare n. 142 - Uscita didattica`
*   **Testo:** *"Si comunica che la circolare n. 142 è disponibile sul registro elettronico ufficiale. Non è richiesta alcuna risposta a questa email."*

<details>
  <summary><strong>Mostra l'analisi forense dei 3 casi</strong></summary>
  <ul>
    <li><strong>Caso A (PHISHING):</strong> (1) Urgenza artificiale ("entro 2 ore"); (2) dominio mittente fasullo (<code>.xyz</code>); (3) dominio del link camuffato — il vero dominio è <code>sicurezza-login.com</code>, mentre <code>banca-italia</code> è solo un sottodominio ingannevole! (4) Nonostante ci sia <code>https://</code>, il sito è una truffa e chiede la password.</li>
    <li><strong>Caso B (SMISHING):</strong> richiesta di micro-pagamento urgente, link in <code>http://</code> (non cifrato) su un dominio estraneo a qualsiasi corriere ufficiale (<code>.cc</code>).</li>
    <li><strong>Caso C (LEGITTIMA):</strong> dominio istituzionale verificabile (<code>.edu.it</code>), nessuna urgenza sospetta, nessun link truffaldino né richiesta di credenziali (rimanda ad accedere autonomamente al registro ufficiale).</li>
  </ul>
</details>

---

### Missione 4: Audit di Password e 2FA
*   **Collegamento Teorico:** Educazione Civica (*Entropia, Passphrase e 2FA*).

Classifica queste quattro credenziali dalla **più debole** alla **più sicura**, spiegando il motivo tecnico:
*   `A)` `Juve2011`
*   `B)` `M@rc0_19!`
*   `C)` `lampada-treno-oceano-74`
*   `D)` `lampada-treno-oceano-74` + codice OTP generato da app di autenticazione sullo smartphone

<details>
  <summary><strong>Mostra la classifica corretta</strong></summary>
  <p>Ordine crescente di sicurezza: <strong>A &lt; B &lt; C &lt; D</strong>.</p>
  <ul>
    <li><strong>A:</strong> brevissima, parola da dizionario + anno di nascita (violata in millisecondi).</li>
    <li><strong>B:</strong> sostituisce lettere con simboli ovvi (<code>@</code>, <code>0</code>) ma resta lunga solo 9 caratteri (vulnerabile a attacchi dizionario moderni).</li>
    <li><strong>C:</strong> passphrase da 23 caratteri casuali con altissima entropia, pur restando facile da memorizzare.</li>
    <li><strong>D (Livello ottimale):</strong> unisce alta entropia (<em>ciò che sai</em>) e <strong>2FA</strong> tramite app OTP (<em>ciò che hai</em>).</li>
  </ul>
</details>

---

### Missione 5: Trovare Risorse Legali con Licenza Creative Commons
*   **Collegamento Teorico:** Modulo 1.12 (Diritto d'Autore e Creative Commons).
*   **Strumento:** Browser Web.

**Istruzioni Passo-Passo:**
1. Apri il motore di ricerca dedicato [**Openverse** (`openverse.org`)](https://openverse.org) oppure **Wikimedia Commons** (`commons.wikimedia.org`).
2. Cerca un'immagine legata al corso (ad esempio *"microchip"*, *"fiber optic"* oppure *"Alan Turing"*).
3. Apri la scheda di una fotografia e individua la **licenza Creative Commons** esatta (es. `CC BY-SA 4.0` oppure `CC0`).
4. Scrivi sul quaderno la **citazione corretta** da inserire sotto l'immagine in una presentazione scolastica, includendo: *Titolo dell'opera, Autore, Tipo di licenza CC e Fonte*.
