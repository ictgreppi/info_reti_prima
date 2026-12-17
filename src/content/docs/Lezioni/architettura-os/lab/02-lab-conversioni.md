---
title: "Lab 1.2 - Esercizi di Conversione (Binario ed Esadecimale)"
description: "12 esercizi interattivi guidati sulle conversioni tra base decimale (Base 10), binaria (Base 2) ed esadecimale (Base 16), collegati alla lezione 1.4."
---

### Introduzione

Questa palestra esercitativa accompagna la lezione `1.4` (*Rappresentazione dell'Informazione e Conversioni*). Prima di aprire ogni risposta, **svolgi i calcoli su carta** (potenze di `2`, divisioni successive o gruppi di 4 bit) e usa la soluzione per verificare il procedimento passo dopo passo.

---

### Esercizi Guidati sulle Conversioni

#### 1. Da Binario a Decimale (Base 2 ➔ Base 10)

<details>
  <summary><strong>Esercizio 1.1:</strong> Quanto vale in decimale il numero binario <code>1010</code>?</summary>
  <p><strong>Risultato: 10</strong><br />
  <em>Spiegazione:</em> Applicando le potenze di 2 da destra (1, 2, 4, 8): (1 × 8) + (0 × 4) + (1 × 2) + (0 × 1) = 8 + 2 = 10.</p>
</details>

<details>
  <summary><strong>Esercizio 1.2:</strong> Quanto vale in decimale il numero binario <code>10011</code>?</summary>
  <p><strong>Risultato: 19</strong><br />
  <em>Spiegazione:</em> Le potenze da destra sono 1, 2, 4, 8, 16. Quindi: (1 × 16) + (0 × 8) + (0 × 4) + (1 × 2) + (1 × 1) = 16 + 2 + 1 = 19.</p>
</details>

#### 2. Da Decimale a Binario (Base 10 ➔ Base 2)

<details>
  <summary><strong>Esercizio 2.1:</strong> Traduci il numero decimale <code>14</code> in binario.</summary>
  <p><strong>Risultato: 1110</strong><br />
  <em>Spiegazione:</em> Divisioni successive per 2: 14 / 2 = 7 (Resto 0); 7 / 2 = 3 (Resto 1); 3 / 2 = 1 (Resto 1); 1 / 2 = 0 (Resto 1). Leggendo i resti dal basso verso l'alto: 1110.</p>
</details>

<details>
  <summary><strong>Esercizio 2.2:</strong> Traduci il numero decimale <code>25</code> in binario.</summary>
  <p><strong>Risultato: 11001</strong><br />
  <em>Spiegazione:</em> 25 / 2 = 12 (Resto 1); 12 / 2 = 6 (Resto 0); 6 / 2 = 3 (Resto 0); 3 / 2 = 1 (Resto 1); 1 / 2 = 0 (Resto 1). Letti dal basso: 11001.</p>
</details>

#### 3. Da Binario a Esadecimale (Base 2 ➔ Base 16)

<details>
  <summary><strong>Esercizio 3.1:</strong> Converti il numero binario <code>11010101</code> in Esadecimale.</summary>
  <p><strong>Risultato: D5</strong><br />
  <em>Spiegazione:</em> Dividiamo in gruppi di quattro bit: <code>1101</code> e <code>0101</code>. Il primo gruppo (1101) vale 13, ovvero la lettera <strong>D</strong>. Il secondo (0101) vale <strong>5</strong>. Unendoli otteniamo D5.</p>
</details>

<details>
  <summary><strong>Esercizio 3.2:</strong> Converti il numero binario <code>101011</code> in Esadecimale.</summary>
  <p><strong>Risultato: 2B</strong><br />
  <em>Spiegazione:</em> Dato che i bit sono sei, aggiungiamo due zeri a sinistra per fare gruppi da 4: <code>0010</code> e <code>1011</code>. Il primo gruppo vale <strong>2</strong>. Il secondo vale 11, ovvero <strong>B</strong>. Risultato: 2B.</p>
</details>

#### 4. Da Esadecimale a Binario (Base 16 ➔ Base 2)

<details>
  <summary><strong>Esercizio 4.1:</strong> Converti il valore esadecimale <code>A3</code> in Binario.</summary>
  <p><strong>Risultato: 10100011</strong><br />
  <em>Spiegazione:</em> Si traduce ogni singola cifra in 4 bit esatti. <strong>A</strong> (10) diventa <code>1010</code>. <strong>3</strong> diventa <code>0011</code>. Unendoli si ottiene 10100011.</p>
</details>

<details>
  <summary><strong>Esercizio 4.2:</strong> Converti il valore esadecimale <code>1F</code> in Binario.</summary>
  <p><strong>Risultato: 00011111 (o semplicemente 11111)</strong><br />
  <em>Spiegazione:</em> <strong>1</strong> diventa <code>0001</code>. <strong>F</strong> (15) diventa <code>1111</code>. Risultato: 00011111.</p>
</details>

#### 5. Da Decimale a Esadecimale (Base 10 ➔ Base 16)

<details>
  <summary><strong>Esercizio 5.1:</strong> Converti il decimale <code>45</code> in Esadecimale.</summary>
  <p><strong>Risultato: 2D</strong><br />
  <em>Spiegazione:</em> Si divide per 16. 45 / 16 = 2 con il resto di 13. Il resto 13 corrisponde alla lettera <strong>D</strong>. L'ultimo quoziente è <strong>2</strong>. Letti al contrario: 2D.</p>
</details>

<details>
  <summary><strong>Esercizio 5.2:</strong> Converti il decimale <code>255</code> in Esadecimale.</summary>
  <p><strong>Risultato: FF</strong><br />
  <em>Spiegazione:</em> 255 / 16 = 15 con il resto di 15. Il quoziente 15 è <strong>F</strong>, e il resto 15 è anch'esso <strong>F</strong>. Risultato: FF (il massimo valore di un Byte).</p>
</details>

#### 6. Da Esadecimale a Decimale (Base 16 ➔ Base 10)

<details>
  <summary><strong>Esercizio 6.1:</strong> Quanto vale in decimale la stringa esadecimale <code>2A</code>?</summary>
  <p><strong>Risultato: 42</strong><br />
  <em>Spiegazione:</em> Si moltiplica ogni cifra per le potenze di 16 (da destra a sinistra). <strong>A</strong> (10) × 1 = 10; <strong>2</strong> × 16 = 32. Sommiamo: 32 + 10 = 42.</p>
</details>

<details>
  <summary><strong>Esercizio 6.2:</strong> Quanto vale in decimale la stringa esadecimale <code>C4</code>?</summary>
  <p><strong>Risultato: 196</strong><br />
  <em>Spiegazione:</em> <strong>4</strong> × 1 = 4; <strong>C</strong> (12) × 16 = 192. Sommiamo: 192 + 4 = 196.</p>
</details>
