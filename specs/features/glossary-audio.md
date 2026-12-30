# Feature-Spec: Glossar-Popup, Bilder & Audio

- **Bereichs-Präfix:** `REQ-GLO`
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [style.css](../../style.css), `/pics/*`, `/audio/*`

---

## 1. Zweck & Scope
Bietet ein zentrales Detail-Modal (`#glossaryBack`) für alle Fachbegriffe, Techniken, Hyongs, Formen und Übungen der Planungs- und Trainingsansichten – inklusive 6 strukturierter Erklärungs-Sektionen, Bildanzeige mit Fallback und bedingter MP3-Audio-Wiedergabe.

---

## 2. Funktionale Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-GLO-01` | **Globales Öffnen per Klick-Delegation:** Ein Capture-Listener auf `document` reagiert auf Klicks auf `.js-term`-Elemente (erzeugt durch `makeTermUI()`), stoppt die Event-Propagation (damit u. a. umliegende Checkboxen nicht versehentlich umgeschaltet werden) und öffnet `#glossaryBack` (`.show`, `aria-hidden="false"`) anhand von `data-term` und `data-ctx`. |
| `REQ-GLO-02` | **Begriffs-Normalisierung & Slug-Erzeugung:** `canonicalTerm(term)` entfernt führende Emojis/Symbole, Aufzählungszeichen, römische Ziffern (`I`–`X`) und Metadaten-Klammern (z. B. Codes/Teile), behält aber romanisierte Zweitnamen wie `(jeongul seogi)`. `slugifyForPic(term)` erzeugt daraus einen normalisierten Dateinamen-Slug (Kleinschreibung, `ä→ae`, `ö→oe`, `ü→ue`, `ß→ss`, Leerzeichen → `_`). |
| `REQ-GLO-03` | **Mehrstufige Inhaltsauflösung (`ensureGlossary`):** Einträge werden in dieser Reihenfolge aufgelöst: (1) explizite `addGloss()`-Definitionen (u. a. Chi Sao, 18 Ilbo-Unterscheidungen, 10 Animal Movements, 10 Kraftübungen), (2) regelbasierte `autoEntry()`-Heuristiken (`tkdKickEntry`, `wcTechEntry`, Kontext-Patterns), (3) generischer Fallback. Fehlende Felder `f` (Häufige Fehler) und `c` (Coach Hinweise) werden über `ENTRY_EXTRAS` oder generische Standardtexte ergänzt. Beim App-Start füllt `prefillGlossary()` alle Einträge vor. |
| `REQ-GLO-04` | **6 Accordion-Sektionen & Variantenlisten:** Der Modal-Inhalt zeigt 6 native `<details class="miniCard">`-Blöcke (`1) Übersetzung` `#glossT` [initial offen], `2) Bewegung` `#glossM` [initial offen], `3) Ziel` `#glossZ`, `4) Prinzip` `#glossP`, `5) Häufige Fehler` `#glossF`, `6) Coach Hinweise` `#glossC`). Besitzt ein Eintrag ein `variants`-Array (z. B. `Kniebeuge`, `Get-Ups`), rendert `#glossM` strukturiert `.glossMoveIntro`, `.glossVariantsHead` (`variantsTitle`) und `<ul class="glossVariantList">`. Im Untertitel (`#glossSub`) wird ein Kontext `'Weiteres'` als `'Kraft'` angezeigt. |
| `REQ-GLO-05` | **Bildauflösung am Modal-Ende mit Fallback:** `#glossImg` liegt unterhalb der 6 Accordion-Sektionen und löst die Bild-URL per `termImageUrl()` in folgender Priorität auf: (1) `entry.img`, (2) manuelles Mapping in `TERM_IMAGES[canon]` (Diagramm-URLs für die 10 Hyongs), (3) `./pics/<slug>.png`, (4) Fallback `DEFAULT_INFO_IMAGE` (`./pics/default.png`), auch über einen einmaligen `onerror`-Handler. |
| `REQ-GLO-06` | **Bedingte Audio-Wiedergabe direkt über dem Bild:** `termAudioUrl(term)` bildet `./audio/<slug>.mp3`. `#glossAudioWrap` liegt im `#glossaryBack .modalBody` unterhalb der 6 Accordion-Sektionen (`.grid2`) und unmittelbar oberhalb von `.glossMedia` (`#glossImg`). Beim Öffnen wird `#glossAudio` zurückgesetzt und `#glossAudioWrap` ausgeblendet. Erst bei `loadedmetadata` wird `#glossAudioWrap` eingeblendet; bei `onerror` bleibt der Audio-Player ausgeblendet. |
| `REQ-GLO-07` | **Sauberes Schließen & Audio-Stopp:** `closeGlossary()` pausiert und leert `#glossAudio`, blendet `#glossAudioWrap` aus und schließt `#glossaryBack` (entfernt `.show`, setzt `aria-hidden="true"`). Auslöser sind `#glossClose`, `#glossOk`, Klick auf das Backdrop (`#glossaryBack`) sowie die `Escape`-Taste. |
| `REQ-GLO-08` | **Auf-/zuklappbare Eigeneinschätzung über den Erklärungen:** Direkt über `.grid2` (`1) Übersetzung`) liegt `#glossAssessDetails` (`<details class="miniCard glossAssessCard">`), beim Öffnen standardmäßig zugeklappt, mit aktuellem Stand in `#glossAssessBadge`, Stufenwahl `0`–`4` (`#glossAssessPicker`) und Speichern-Button (`#glossAssessSave`; Details siehe [self-assessment.md](./self-assessment.md)). |

---

## 3. Wichtige DOM-IDs & Assets
- **DOM-IDs:** `#glossaryBack`, `#glossTitle`, `#glossSub`, `#glossAssessDetails`, `#glossAssessHeadRing`, `#glossAssessBadge`, `#glossAssessDirtyDot`, `#glossAssessLiveRing`, `#glossAssessTitle`, `#glossAssessDesc`, `#glossAssessPicker`, `#glossAssessStatusDot`, `#glossAssessSyncHint`, `#glossAssessSave`, `#glossAudioWrap`, `#glossAudio`, `#glossT`, `#glossM`, `#glossZ`, `#glossP`, `#glossF`, `#glossC`, `#glossImg`, `#glossClose`, `#glossOk`
- **Assets:**
  - Bilder: `./pics/<slug>.png` + `./pics/default.png` (Fallback) sowie externe `.avif`-URLs in `TERM_IMAGES` für die 10 Hyongs
  - Audio: `./audio/<slug>.mp3` (z. B. `chon_ji_hyong.mp3` … `gwang_gae_hyong.mp3`)

---

## 4. Akzeptanzkriterien
- [ ] Klick auf einen Begriff oder `ⓘ` öffnet das Popup, ohne die zugehörige Übungs-Checkbox umzuschalten.
- [ ] Sektionen 1 und 2 sind standardmäßig offen; Sektionen 3–6 lassen sich einzeln auf- und zuklappen.
- [ ] Für einen Begriff mit passender Datei `./audio/<slug>.mp3` (z. B. `Chon-Ji Hyong`) erscheint der Audio-Player unterhalb der 6 Accordion-Sektionen direkt über `#glossImg`; für Begriffe ohne MP3 bleibt `#glossAudioWrap` unsichtbar.
- [ ] Fehlt `./pics/<slug>.png`, zeigt `#glossImg` automatisch `./pics/default.png` ohne kaputtes Bild-Icon.
- [ ] Schließen per `Esc`, `Schließen`, `OK` oder Backdrop-Klick stoppt eine laufende Audio-Wiedergabe sofort.

---

## 5. Bekannte Ist-Details / Quirks
- Im Code liegt die Audio-Initialisierung (`#glossAudio` / `#glossAudioWrap`) innerhalb von `if (imgEl) { ... }` – `#glossImg` muss daher im DOM existieren, damit Audio geladen wird.
- Die 10 Hyong-Diagramme in `TERM_IMAGES` verweisen auf externe URLs (online erforderlich; offline greift `onerror` → `./pics/default.png`).
