# Feature-Spec: Glossar-Popup, Bilder & Audio

- **Bereichs-Präfix:** `REQ-GLO`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt das zentrale Detail-Popup für Fachbegriffe, Übungen, Bilder und Audio ohne Implementierungsdetails. Technische Contracts, DOM-IDs und Asset-Pfade stehen in **Teil 2**.

## 1. Zweck & Nutzen
Bietet aus jeder Planungs- und Trainingsansicht direkten Zugriff auf ein strukturiertes Detail-Popup zu jedem Fachbegriff, jeder Technik, Hyong, Form und Übung – mit sechs klaren Erklärungs-Sektionen, optionaler Audio-Ansage, Erklärungsbild und persönlicher Eigeneinschätzung.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-GLO-01` | **Direktes Öffnen ohne Fehlklick:** Ein Tipp auf einen Fachbegriff oder dessen Info-Symbol öffnet jederzeit das Detail-Popup für diesen Begriff im passenden Disziplin-Kontext, ohne dabei eine umliegende Auswahl-Checkbox der Übung versehentlich umzuschalten. |
| `REQ-GLO-02` | **Tolerante Begriffserkennung:** Dekorative Symbole, Aufzählungszeichen, römische Nummerierungen (`I`–`X`) sowie Metadaten-Zusätze werden beim Zuordnen ignoriert, während romanisierte Zweitnamen (z. B. koreanische/chinesische Bezeichnungen in Klammern) erhalten bleiben – sodass derselbe Begriff aus allen Ansichten zuverlässig gefunden wird. |
| `REQ-GLO-03` | **Vollständige Erklärungen mit intelligentem Fallback:** Existiert ein manuell gepflegter Fachartikel (u. a. für Chi Sao, 18 Ilbo-Unterscheidungen, 10 Animal Movements, 10 Kraftübungen), wird dieser angezeigt; andernfalls erzeugt die App automatisch eine kontextbezogene Erklärung (z. B. für TKD-Kicks oder Wing-Chun-Techniken) bzw. einen sinnvollen Standardtext, sodass kein Begriff leer bleibt. |
| `REQ-GLO-04` | **Sechs aufklappbare Erklärungs-Sektionen & Varianten:** Das Popup gliedert die Erklärung in sechs einzeln auf- und zuklappbare Abschnitte: *1) Übersetzung* (standardmäßig offen), *2) Bewegung* (standardmäßig offen), *3) Ziel*, *4) Prinzip*, *5) Häufige Fehler* und *6) Coach Hinweise*. Besitzt eine Übung benannte Varianten (z. B. *Kniebeuge*, *Get-Ups*), werden diese im Bewegungsabschnitt strukturiert als Liste dargestellt. Übungen aus dem Ergänzungsbereich zeigen im Untertitel den Kontext *Kraft*. |
| `REQ-GLO-05` | **Erklärungsbild am Ende mit Ausfallschutz:** Unterhalb der sechs Erklärungs-Sektionen erscheint ein passendes Erklärungsbild (inkl. Diagrammen für die 10 Hyongs). Ist kein spezifisches Bild vorhanden oder ein externes Bild nicht erreichbar, wird automatisch ein sauberes Standardbild statt eines fehlerhaften Bild-Symbols angezeigt. |
| `REQ-GLO-06` | **Optionale Audio-Wiedergabe direkt über dem Bild:** Existiert eine passende Audio-Datei zum geöffneten Begriff (z. B. für Hyong-Ansagen), erscheint der Audio-Player direkt unterhalb der sechs Erklärungs-Sektionen und unmittelbar über dem Erklärungsbild. Existiert keine Audio-Datei, bleibt der Audio-Bereich vollständig ausgeblendet. |
| `REQ-GLO-07` | **Sauberes Schließen & sofortiger Audio-Stopp:** Das Popup lässt sich über die Schließen-Buttons, einen Tipp auf den abgedunkelten Hintergrund oder die `Escape`-Taste schließen. Eine eventuell laufende Audio-Wiedergabe wird dabei sofort gestoppt und zurückgesetzt. |
| `REQ-GLO-08` | **Eingebettete Eigeneinschätzung ganz oben:** Direkt über *1) Übersetzung* liegt ein zunächst zugeklappter Bereich für die persönliche Eigeneinschätzung (`0–4`), der bereits im zugeklappten Zustand die aktuelle Stufe zeigt und aufgeklappt eine Änderung und Speicherung erlaubt (Details siehe [self-assessment.md](./self-assessment.md)). |

## 3. Fachliche Akzeptanzkriterien
- [ ] **AK-1:** Wenn ich auf einen Fachbegriff oder das Info-Symbol einer Übung tippe, öffnet sich das Detail-Popup, ohne dass sich der Auswahlstatus der zugehörigen Checkbox ändert.
- [ ] **AK-2:** Wenn sich das Popup öffnet, sind *1) Übersetzung* und *2) Bewegung* aufgeklappt; die Sektionen 3 bis 6 lassen sich einzeln auf- und zuklappen.
- [ ] **AK-3:** Wenn zu einem Begriff (z. B. *Chon-Ji Hyong*) eine Audio-Datei existiert, erscheint der Audio-Player unterhalb der sechs Sektionen direkt über dem Bild; existiert keine Audio-Datei, ist kein Player sichtbar.
- [ ] **AK-4:** Wenn kein eigenes Bild für eine Übung vorliegt, erscheint automatisch das Standardbild ohne defektes Bild-Icon.
- [ ] **AK-5:** Wenn ich das Popup per `Escape`, Schließen-Button, *OK* oder Klick auf den Hintergrund schließe, bricht eine laufende Audio-Wiedergabe sofort ab.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien & Assets
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [style.css](../../style.css)
- **Bilder (`/pics/*`):** `./pics/<slug>.png` + Fallback `DEFAULT_INFO_IMAGE = './pics/default.png'` sowie externe `.avif`-Diagramm-URLs in `TERM_IMAGES[canon]` für die 10 Hyongs
- **Audio (`/audio/*`):** `./audio/<slug>.mp3` (z. B. `chon_ji_hyong.mp3` … `gwang_gae_hyong.mp3`)

## 5. Stabile DOM-IDs & UI-Hooks
- **Modal & Header:** `#glossaryBack` (`.show`, `aria-hidden="true" | "false"`), `.modalBody`, `#glossTitle`, `#glossSub`, `#glossClose`, `#glossOk`
- **Eigeneinschätzung im Modal:** `#glossAssessDetails` (`<details class="miniCard glossAssessCard">`), `#glossAssessHeadRing`, `#glossAssessBadge`, `#glossAssessDirtyDot`, `#glossAssessLiveRing`, `#glossAssessTitle`, `#glossAssessDesc`, `#glossAssessPicker`, `#glossAssessStatusDot`, `#glossAssessSyncHint`, `#glossAssessSave`
- **Erklärungen, Audio & Bild:** `.grid2` mit 6 `<details class="miniCard">`-Blöcken (`#glossT`, `#glossM`, `#glossZ`, `#glossP`, `#glossF`, `#glossC`; Varianten-Struktur `.glossMoveIntro`, `.glossVariantsHead`, `<ul class="glossVariantList">`), `#glossAudioWrap`, `#glossAudio`, `.glossMedia`, `#glossImg`
- **Trigger-Hooks:** `.js-term` (erzeugt durch `makeTermUI()`) mit `data-term` und `data-ctx`

## 6. Technische Details & Schnittstellen
- **Klick-Delegation:** Capture-Listener auf `document` reagiert auf `.js-term`, stoppt Event-Propagation und öffnet `#glossaryBack` via `openGlossary()` anhand von `data-term` und `data-ctx` (`'Weiteres'` → Anzeige `'Kraft'` in `#glossSub`).
- **Normalisierung & Slugs:** `canonicalTerm(term)` entfernt führende Emojis/Symbole, Aufzählungszeichen, römische Ziffern (`I`–`X`) und Metadaten-Klammern, behält aber romanisierte Zweitnamen wie `(jeongul seogi)`. `slugifyForPic(term)` erzeugt Dateinamen-Slugs (Kleinschreibung, `ä→ae`, `ö→oe`, `ü→ue`, `ß→ss`, Leerzeichen → `_`).
- **Inhaltsauflösung (`ensureGlossary()` / `prefillGlossary()`):** Priorität: (1) explizite `addGloss()`-Definitionen, (2) `autoEntry()`-Heuristiken (`tkdKickEntry`, `wcTechEntry`, Kontext-Patterns), (3) generischer Fallback. Fehlende Felder `f` und `c` werden über `ENTRY_EXTRAS` oder Standardtexte ergänzt; `variants` + `variantsTitle` steuern die Variantenliste in `#glossM`.
- **Bildauflösung (`termImageUrl()`):** Priorität: (1) `entry.img`, (2) `TERM_IMAGES[canon]`, (3) `./pics/<slug>.png`, (4) `./pics/default.png` inkl. einmaligem `onerror`-Handler.
- **Audio-Auflösung (`termAudioUrl(term)`):** Bildet `./audio/<slug>.mp3`. `#glossAudioWrap` liegt im `#glossaryBack .modalBody` direkt unter `.grid2` und unmittelbar über `.glossMedia` (`#glossImg`). Beim Öffnen Reset + Ausblenden; Einblendung erst bei `loadedmetadata`; bei `onerror` ausgeblendet. `closeGlossary()` pausiert und leert `#glossAudio`.

## 7. Bekannte technische Ist-Details / Quirks
- Die Audio-Initialisierung (`#glossAudio` / `#glossAudioWrap`) liegt in [app.js](../../app.js) innerhalb von `if (imgEl) { ... }` – `#glossImg` muss daher im DOM existieren, damit Audio geladen wird.
- Die 10 Hyong-Diagramme in `TERM_IMAGES` verweisen auf externe URLs (online erforderlich; offline greift `onerror` → `./pics/default.png`).
