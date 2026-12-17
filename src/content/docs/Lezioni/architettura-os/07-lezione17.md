---
title: 1.7 Peso dell'Informazione e Compressione (Lossless vs Lossy)
description: Calcolo teorico della dimensione di testi, immagini RGB e audio non compressi; compressione senza perdita (Lossless/RLE) e con perdita (Lossy), fino alla storia di MP3, Napster, Kazaa e streaming.
---

### Introduzione

Nelle lezioni `1.3` e `1.4` abbiamo visto come il computer trasforma testi, foto e suoni in bit. Sorge subito una domanda concreta: **quanto spazio occupano questi bit?** Scopriremo che i file "grezzi" sono pesantissimi e che solo grazie alla **Compressione dei Dati** (**Lossless** e **Lossy**) possiamo conservare migliaia di foto sullo smartphone e guardare video in streaming su Internet.

---

### Sviluppo dell'Argomento

#### 1. Quanto Pesa un File Non Compresso?
*   **Testo puro (ASCII esteso, 1 Byte/carattere):** Leggerissimo! Un testo di `10.000` caratteri pesa `10.000 Byte` (`10 KB`); l'intera *Divina Commedia* occupa poco più di `550 KB`.
*   **Immagine Bitmap RGB (3 Byte per pixel = 24 bit):**
    > **Peso (Byte) = Larghezza (pixel) × Altezza (pixel) × 3 Byte**
    Una singola foto Full HD (`1920 × 1080`) pesa `2.073.600 × 3 ≈ 6,2 MB`! Un video non compresso a 30 fotogrammi/secondo occuperebbe `186 MB` al secondo (oltre `11 GB` al minuto!).
*   **Audio Qualità CD (`44.100 Hz`, `16 bit`, `2` canali stereo):**
    > **Peso (bit) = Frequenza (Hz) × Bit per campione × Canali × Durata (s)**
    In 1 secondo: `44.100 × 16 × 2 = 1.411.200 bit/s` ≈ `176 KB/s`. Una canzone di 3 minuti (`180 s`) pesa circa **`31,7 MB`**!

#### 2. Compressione Lossless (Senza Perdita)
La compressione riduce il numero di bit eliminando **ridondanze** (ripetizioni) o dettagli superflui. Il **Rapporto di Compressione** confronta peso originale e peso compresso (es. da `10 MB` a `2 MB` = `5:1`).

La compressione **Lossless** è **reversibile al 100%**: decomprimendo si riottiene bit per bit il file identico all'originale. È **obbligatoria** per testi, codice sorgente, programmi eseguibili e dati bancari/sanitari (formati: `.zip`, `.7z`, `.png`, `.flac`).

Due idee intuitive alla base del Lossless:
1.  **RLE (*Run-Length Encoding*):** Sostituisce sequenze ripetute con `(quantità, simbolo)`. Esempio: `AAAAAAAAAABBBBBCCCCCCCC` (23 caratteri) → `10A5B8C` (7 caratteri).
2.  **Codifica a frequenza (principio di ZIP/Huffman):** Assegna codici binari più corti ai simboli frequenti (come `e`, `a`) e più lunghi a quelli rari (come `z`, `k`), proprio come nel Codice Morse.

#### 3. Compressione Lossy (Con Perdita)
La compressione **Lossy** è **irreversibile**: scarta in modo definitivo alcuni dettagli per ridurre il peso fino all'**80%–95%**, sfruttando i **limiti dei sensi umani**:
*   **Audio (MP3, AAC):** Elimina frequenze impercettibili o suoni deboli coperti da suoni più forti (*mascheramento*), riducendo un brano da `31 MB` a ~`3 MB`.
*   **Immagini (JPEG, WebP):** Semplifica micro-sfumature di colore quasi invisibili all'occhio, portando una foto da `6 MB` a ~`300 KB`.
*   **Video (MP4 / H.264):** Salva un fotogramma completo (*keyframe*) e nei successivi registra **solo ciò che si è mosso** rispetto allo sfondo fermo.

| Caratteristica | Compressione Lossless | Compressione Lossy |
| :--- | :--- | :--- |
| **Perdita di dati** | **Nessuna** (identica al 100%) | **Irreversibile** |
| **Riduzione del peso** | Moderata (20% – 60%) | Elevata (fino al 90% – 95%) |
| **Dati adatti** | Testi, codice, programmi, archivi | Foto, musica, video in streaming |
| **Formati tipici** | `.zip`, `.png`, `.flac` | `.jpg`, `.mp3`, `.mp4` |

#### 4. Storia in Rete: Modem 56k, Napster, Kazaa e Nascita dello Streaming
La compressione *lossy* esplose tra fine anni '90 e primi 2000 con Internet domestico e il **Peer-to-Peer (P2P)** (`4.2`). I modem analogici **`56 kbps`** scaricavano a circa **`5 KB/s`**: un brano CD da `31 MB` richiedeva quasi **due ore**, mentre lo stesso brano in **MP3** (`128 kbps`, ~`3,5 MB`) scendeva a **10 minuti**!

Nel **1999** questa svolta diede vita a **Napster** (prima grande rete P2P musicale), poi seguita dopo la chiusura giudiziaria del 2001 da reti decentralizzate come **Kazaa** ed **eMule**. Con le prime ADSL arrivarono anche i codec video *lossy* **DivX/XviD** (antenati di MP4), capaci di comprimere un intero film DVD (`4,7 GB`) nei `700 MB` di un singolo CD-R.

<figure style="text-align: center;">
  <img src="/info_reti_prima/immagini/napster_search.jpg" alt="Interfaccia di ricerca di Napster v2.0 BETA 5 con bitrate 128 kbps, frequenza 44100 Hz e colonna 56K Modem" style="max-width: 680px; width: 100%; border-radius: 8px; border: 1px solid var(--sl-color-gray-5);" />
  <figcaption><em>Figura 1: Interfaccia di Napster (1999–2000): in bella vista 44100 Hz, bitrate 128 kb/s, file da ~3,6 MB e connessioni 56K Modem.</em></figcaption>
</figure>

<figure style="text-align: center;">
  <img src="/info_reti_prima/immagini/kazaa_interface.jpg" alt="Interfaccia di Kazaa Media Desktop con oltre 3 milioni di utenti online sulla rete P2P" style="max-width: 680px; width: 100%; border-radius: 8px; border: 1px solid var(--sl-color-gray-5);" />
  <figcaption><em>Figura 2: Interfaccia di Kazaa nei primi anni 2000: oltre 3 milioni di utenti online che condividono file compressi audio e video.</em></figcaption>
</figure>

:::note[Tecnologia, Pirateria e Streaming Legale]
Gli algoritmi MP3/MP4 e il P2P sono tecnologie neutre, ma condividere opere protette da copyright senza autorizzazione era ed è **pirateria informatica** (vedi lezione `1.12` sulle licenze). Quello shock spinse l'industria a creare prima i negozi digitali legali (*iTunes*) e poi lo **streaming** moderno (*Spotify*, *Netflix*, *YouTube*), basato sull'evoluzione diretta di quegli stessi codec *lossy*.
:::

:::tip[Idea chiave]
Scegli **Lossless** quando ogni singolo bit è insostituibile (testi, codice, programmi, archivi); scegli **Lossy** quando conta ridurre drasticamente il peso di foto, musica e video destinati ai sensi umani.
:::

:::caution[Errore tipico in verifica]
Una volta salvato un file in formato **Lossy** (es. JPEG o MP3), riconvertirlo in un formato Lossless (es. PNG o WAV) **non recupera la qualità persa**: i bit scartati non esistono più!
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Calcola il peso teorico (in Byte e KB decimali) di un'immagine RGB non compressa di <code>100 × 100</code> pixel.</summary>
  <p><code>100 × 100 = 10.000</code> pixel; moltiplicando per <code>3 Byte</code> (RGB) si ottengono <strong><code>30.000 Byte</code> (<code>30 KB</code>)</strong>.</p>
</details>

<details>
  <summary><strong>2. Domanda rapida:</strong> Applica la compressione Lossless RLE a <code>WWWWWWWWBBBBWWWWW</code>. Cosa ottieni?</summary>
  <p><strong><code>8W4B5W</code></strong> (da 17 caratteri a 6, ricostruibili identici al 100%).</p>
</details>

<details>
  <summary><strong>3. Vero o Falso:</strong> Ha senso comprimere uno script Python (<code>.py</code>) con un algoritmo Lossy per risparmiare spazio.</summary>
  <p><strong>Falso.</strong> Un solo bit alterato romperebbe la sintassi o la logica del programma: per codice e documenti serve sempre compressione <strong>Lossless</strong> (es. <code>.zip</code>).</p>
</details>

---

### Sintesi

*   **Peso dei File Grezzi:** Testi pesano pochissimo, mentre immagini RGB (`L × H × 3 Byte`), audio CD (`~31,7 MB` per 3 minuti) e video occupano volumi enormi.
*   **Lossless vs Lossy:** Lossless (`.zip`, `.png`, `.flac`) è reversibile al 100%; Lossy (`.jpg`, `.mp3`, `.mp4`) è irreversibile ma riduce il peso fino al 95% sfruttando i limiti percettivi umani.
*   **Impatto Storico:** I modem `56k` e le reti P2P (Napster, Kazaa) resero indispensabili MP3 e DivX, aprendo la strada allo streaming legale odierno.

---

### Glossario

*   **Ridondanza:** Ripetizione di dati all'interno di un file eliminabile in forma più compatta.
*   **Compressione Lossless / Lossy:** Lossless è reversibile senza perdita di bit; Lossy è irreversibile e scarta dettagli poco percepibili da occhi e orecchie.
*   **RLE (*Run-Length Encoding*):** Algoritmo lossless che sostituisce simboli ripetuti consecutivamente con `(conteggio, simbolo)`.
*   **Keyframe:** Fotogramma video completo rispetto al quale i successivi memorizzano solo le differenze di movimento.
*   **Bitrate / Codec:** Il bitrate indica i bit per secondo di un flusso compresso (es. `128 kbps`); il codec (*Coder-Decoder*) è il software che comprime e decomprime audio/video.
