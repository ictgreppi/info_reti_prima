# Linee Guida del Progetto Didattico (Astro + Starlight)

Questo sito ospita le dispense teoriche di **Informatica e Reti** per la Classe 1ª (a cura del Prof. Privitera) e funge da **progetto matrice** per gli altri siti didattici.

## Principi Didattici
- **Taglio teorico d'aula (1 ora/lezione):** i moduli principali (`architettura-os`, `algoritmi-coding`, `python`, `reti`) contengono dispense teoriche progettate per **1 ora di lezione frontale alla LIM** senza PC (target `1.100–1.600` parole, linguaggio chiaro e concreto per ragazzi di 14–15 anni, evitando anticipazioni da triennio).
- **Laboratori come sottomoduli di ciascun modulo (`lab/`):** eserciziari pratici, missioni operative e raccolte di script lunghi risiedono nella sottocartella `lab/` del relativo modulo (`src/content/docs/Lezioni/<modulo>/lab/`), esposti in sidebar sotto `🧪 Laboratorio Modulo N` e richiamati dalle lezioni teoriche tramite box `:::tip`.

## Struttura Standard
- **Ogni modulo teorico** inizia con `00-overview<N>.md` (obiettivi + mappa tabellare), prosegue con le lezioni numerate `<N>.<K>`, termina con un `Ripasso Generale` (`30–35` domande aperte `<details>`) e include il proprio sottomodulo `lab/`.
- **Ogni lezione teorica** segue lo schema:
  `Introduzione` → `Sviluppo dell'Argomento` (con tabelle, schemi `.schema-svg` o micro-simulatori Astro `.mdx`) → box Starlight `:::tip[Idea chiave]` / `:::caution[Errore tipico in verifica]` → `Mettiti alla prova (Domande Flash)` (`3` `<details>`) → `Sintesi` → `Glossario`.

## Regole Tecniche
- **Stampa PDF centralizzata e Dock di lettura:** gestiti da `src/components/PageFooter.astro` + `@media print` in `src/styles/custom.css`. Non inserire `<button onclick="window.print()">` nei file Markdown.
- **Badge revisione e changelog in home:** a ogni modifica significativa ai contenuti didattici aggiungere una nuova voce in cima a `src/data/changelog.json` (`date` in formato `YYYY-MM-DD`, `version` e `changes` chiare per gli studenti), letta automaticamente da `src/components/RevisionBadge.astro` nella home `src/content/docs/index.mdx`.
- **Schemi SVG in `.md`:** racchiusi in `<figure class="schema-svg">`, **senza righe vuote interne** e con indentazione massima di 2 spazi.
- **MDX e Simulatori LIM:** nei file `.mdx` chiudere sempre i tag vuoti (`<img ... />`, `<br />`), usare `style={{ ... }}` e mantenere `markdown: { gfm: true }` in `astro.config.mjs`. I componenti in `src/components/` usano la classe `not-content no-print`, le variabili CSS del tema *Matrix Terminale Curato* (`--diag-*`) e script IIFE isolati per `id`.
- **YAML e Codifica:** racchiudere tra virgolette `"..."` i titoli YAML con `: `; mantenere codifica UTF-8 rigorosa (non usare PowerShell `Get-Content` senza `-Encoding UTF8`); evitare `$...$` LaTeX (KaTeX non è configurato).
- **Verifica build:** prima di concludere ogni modifica eseguire `$env:ASTRO_TELEMETRY_DISABLED="1"; npm run build`.
