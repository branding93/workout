# Change-Spec: Eigeneinschätzung je Übung (Stufen 0–4) mit GitHub-Sync

- **Status:** `Abgeschlossen`
- **Datum:** 2026-12-30
- **Typ:** `Neues Feature`
- **Betroffene Baseline-Specs:** `specs/features/glossary-audio.md`, `specs/features/persistence.md`, `specs/features/navigation-ui.md`, `specs/features/tkd-training.md`, `specs/features/wing-chun.md`, `specs/features/kraft-other.md`, `specs/REQUIREMENTS.md`
- **Betroffene Dateien:** `index.html`, `style.css`, `app.js`, `data/assessments.json` (initiale Sync-Datei auf `main`), `ARCHITECTURE.md`

---

## 1. Ziel & Kontext
Nutzer sollen für jede Übung der App eine persönliche **Eigeneinschätzung zur Umsetzungsqualität (Stufen `0` bis `4`, wobei `4` die höchste Stufe ist)** hinterlegen und pflegen können.

- In den **Planungs-Ansichten** (`TKD`, `Wing Chun`, `Kraft`) soll der aktuelle Stand ohne zusätzlichen Platzverbrauch direkt an der Übung ablesbar sein (**Option A: `ⓘ`-Button mit 4-Segment-Ring**, Stufe `0` neutral/grau sichtbar).
- Im **Glossar-Popup (`#glossaryBack`)** lässt sich die Eigeneinschätzung über einen auf- und zuklappbaren Block anpassen und per **„Speichern“** übernehmen.
- Über einen vom Nutzer hinterlegten **GitHub Personal Access Token** wird der Stand als JSON-Datei direkt auf dem **`main`-Branch** dieses Repositories (`data/assessments.json`) gespeichert und beim Start / auf Knopfdruck geräteübergreifend synchronisiert.

---

## 2. Scope (Was wird geändert?)
1. **Kompakte Stufen-Anzeige in den Planungs-Ansichten (`TKD`, `Wing Chun`, `Kraft`):**
   - Der bestehende `ⓘ`-Button aus `makeTermUI()` sowie `termUIKeyLabel()` (gruppierter Einschrittkampf) wird in den Planungs-Ansichten als **24×24 px Button mit 4-Segment-SVG-Ring** gerendert (`0 px` Mehrplatz).
   - Stufe `0` zeigt 4 neutrale graue Segmente; Stufen `1`–`4` füllen `1` bis `4` Segmente farbcodiert (`1` = Rot, `2` = Amber, `3` = Blau/Teal, `4` = Grün).
   - In der Ansicht `Training` (`#view-training`) bleibt der bisherige neutrale `ⓘ`-Button ohne Ring erhalten.
2. **Auf- und zuklappbare Eigeneinschätzung im Popup (`#glossaryBack`):**
   - Neuer `<details class="miniCard">`-Block (`#glossAssessDetails`) ganz oben im `#glossaryBack .modalBody` **über** `1) Übersetzung`, beim Öffnen standardmäßig **zugeklappt**.
   - Die Kopfzeile (`<summary>`) zeigt den aktuellen Stand direkt als farbige Badge (`Stufe X / 4`).
   - Aufgeklappt bietet der Block eine Stufenauswahl `0`–`4`, eine kurze Stufenbeschreibung, einen Sync-Hinweis sowie einen **„Speichern“**-Button (`#glossAssessSave`).
3. **Lokale Persistenz (`localStorage`):**
   - Speicherung aller Eigeneinschätzungen (pro kanonischem Übungsschlüssel inkl. `updatedAt`-Zeitstempel) unter `martial-repertoire-html-v1:assessments` (`ASSESS_KEY`).
   - Speicherung der GitHub-Sync-Konfiguration (Token, Repo, Branch, Pfad) unter `martial-repertoire-html-v1:ghsync` (`GHSYNC_KEY`).
   - Globaler Trainings-Reset (`#resetAllBtn`) lässt sowohl Eigeneinschätzungen als auch die GitHub-Konfiguration unberührt.
4. **Geräteübergreifender GitHub-Sync (Contents API auf `main`):**
   - Kompakter Sync-Button (`#ghSyncBtn`) im Header öffnet ein Einstellungs-Modal (`#ghSyncBack`) zum Hinterlegen/Entfernen des GitHub-Tokens (Standardwerte: Repo `branding93/workout`, Branch `main`, Pfad `data/assessments.json`) und zum manuellen Synchronisieren.
   - Beim App-Start (sofern Token hinterlegt & online): automatischer Pull + Per-Übung-Merge nach `updatedAt`.
   - Beim Klick auf **„Speichern“** im Popup: sofortiges lokales Speichern + Live-Update aller Ringe, gefolgt von asynchronem Fetch-Merge-Push via GitHub Contents API (`GET` → Merge → `PUT`, inkl. 1 automatischem Retry bei `409 Conflict`).
   - Initiale leere Sync-Datei `data/assessments.json` im Repository.

---

## 3. Nicht-Ziele (Out of Scope)
- **Keine** Anzeige des 4-Segment-Rings in der Ansicht `Training` (`#view-training`) oder im reinen Nachschlage-Tab `TKD → Glossar` (`#tkd-glossarList`).
- **Kein** Sync der täglichen Trainings-Auswahl (`STORAGE_KEY`), des Erledigt-Status (`DONE_KEY`) oder der Timer-Einstellungen (`TIMER_KEY`) – synchronisiert werden ausschließlich die Übungs-Eigeneinschätzungen.
- **Keine** OAuth-Anmeldung, kein eigenes Backend und keine externen JS-Bibliotheken (weiterhin reines Vanilla HTML/CSS/JS).
- **Kein** Speichern des GitHub-Tokens im Repository oder in `data/assessments.json` (Token liegt ausschließlich lokal im `localStorage` des jeweiligen Geräts).
- **Kein** Umbau bestehender Listen-Renderer, Tabs, Filter oder bekannter Baseline-Quirks außerhalb des Scopes.

---

## 4. Anforderungen (Delta zur Baseline)

| ID | Beschreibung | Aktion |
| --- | --- | --- |
| `REQ-ASSESS-01` | **Stufenskala & Übungsschlüssel:** Jede Übung hat eine ganzzahlige Eigeneinschätzung `level ∈ {0, 1, 2, 3, 4}` (Standard: `0`, höchste Stufe: `4`) mit deutschen Kurzlabels (`0`: Offen / Start, `1`: Kennengelernt, `2`: In Übung, `3`: Sicher, `4`: Gemeistert). Schlüssel ist der kanonische Übungsname (`canonicalTerm(term) \|\| normTermKey(term)`), konsistent über Planung und Popup. | `NEU` |
| `REQ-ASSESS-02` | **`ⓘ`-Button mit 4-Segment-Ring in Planungs-Ansichten:** In `#view-tkd` (Hyongs, Kombos, Einschrittkampf inkl. Gruppen, Basics), `#view-wc` (alle 6 Tabs) und `#view-other` (alle 5 Tabs) rendert `makeTermUI()` bzw. `termUIKeyLabel()` den Info-Trigger als kompakten 24×24 px Button (`.infoBtn.assessRingBtn.js-term`) mit 4-Segment-SVG-Ring. Stufe `0` zeigt 4 neutrale graue Segmente; Stufen `1`–`4` füllen `1`–`4` Segmente farbcodiert (`1`=#ef4444, `2`=#f59e0b, `3`=#0284c7, `4`=#10b981). `aria-label` und `title` nennen die aktuelle Stufe (`X von 4`). In `#view-training` bleibt der normale `ⓘ`-Button ohne Ring erhalten. | `NEU` |
| `REQ-ASSESS-03` | **Auf-/zuklappbare Eigeneinschätzung im Popup (`#glossaryBack`):** Direkt über `.grid2` (`1) Übersetzung`) liegt `<details id="glossAssessDetails" class="miniCard glossAssessCard">`. Beim Öffnen des Popups ist der Block standardmäßig zugeklappt und zeigt den gespeicherten Stand in `#glossAssessBadge` (`Stufe X / 4`). Aufgeklappt erlaubt `#glossAssessPicker` die Wahl `0`–`4` mit Live-Beschreibung (`#glossAssessDesc`). Erst Klick auf `#glossAssessSave` („Speichern“) übernimmt die Stufe, aktualisiert alle zugehörigen Ringe in den Planungs-Ansichten sofort im DOM und startet ggf. den GitHub-Push; Schließen ohne Speichern verwirft den Entwurf. | `NEU` |
| `REQ-ASSESS-04` | **Lokale Persistenz & Datenformat (`ASSESS_KEY`):** Einschätzungen werden defensiv in `localStorage` unter `martial-repertoire-html-v1:assessments` gespeichert im Format `{ "version": 1, "updatedAt": "<ISO>", "items": { "<canonKey>": { "level": 0..4, "updatedAt": "<ISO>" } } }`. Ungültige JSON- oder Level-Werte werden sicher normalisiert (`0..4`); bestehende Übungs-Migrationen (`Klimmzüge (optional)` → `Klimmzüge`, `Pistol Squat` → `Kniebeuge`) werden auch auf `items` angewendet. | `NEU` |
| `REQ-ASSESS-05` | **GitHub-Sync-Konfiguration (`GHSYNC_KEY` & `#ghSyncBack`):** Über `#ghSyncBtn` im Header öffnet sich `#ghSyncBack` (`role="dialog"`, `Esc`/Backdrop schließbar) mit Feldern für GitHub Personal Access Token (`#ghTokenInput`, `type="password"`), Repository (`#ghRepoInput`, Default `branding93/workout`), Branch (`#ghBranchInput`, Default `main`) und Pfad (`#ghPathInput`, Default `data/assessments.json`). Speicherung erfolgt ausschließlich lokal in `martial-repertoire-html-v1:ghsync`. Token kann über `#ghSyncClearBtn` wieder entfernt werden. | `NEU` |
| `REQ-ASSESS-06` | **GitHub-Pull beim Start & manueller Sync:** Ist ein Token konfiguriert und das Gerät online, ruft die App beim Start sowie auf Klick von `#ghSyncSaveBtn`/`#ghSyncNowBtn` die GitHub Contents API (`GET /repos/{owner}/{repo}/contents/{path}?ref={branch}`) ab, dekodiert UTF-8-Base64 sicher und führt einen **Per-Übung-Merge nach `updatedAt`** (neuerer Zeitstempel gewinnt) mit dem lokalen Stand durch. Anschließend werden `ASSESS_KEY` und alle Planungs-Ringe aktualisiert. | `NEU` |
| `REQ-ASSESS-07` | **GitHub-Push beim Speichern einer Einschätzung:** Beim Klick auf `#glossAssessSave` mit hinterlegtem Token holt die App den aktuellen Remote-Stand inkl. `sha` (bei `404` Neuanlage ohne `sha`), führt den Per-Übung-Merge mit der neuen Bewertung durch und schreibt das Ergebnis via `PUT /repos/{owner}/{repo}/contents/{path}` (UTF-8-sicheres Base64) auf den konfigurierten Branch (`main`). Bei `409 Conflict` erfolgt genau 1 automatischer Retry (`GET` → Merge → `PUT`). Fehler (Offline, `401`/`403`/Netzwerk) beeinträchtigen niemals den lokalen Speicherstand und werden klar per Toast gemeldet. | `NEU` |
| `REQ-ASSESS-08` | **Sync-Statusanzeige & `file://`-Kompatibilität:** `#ghSyncBtn` zeigt über einen kleinen Status-Indikator den Zustand (`lokal` / `synchronisiert` / `läuft` / `fehler`). Ohne hinterlegten Token oder unter `file://` ohne Netz entstehen keine ungefangenen Fehler; alle lokalen Einschätzungsfunktionen arbeiten vollständig offline. | `NEU` |
| `REQ-GLO-08` | **Glossar-Modal Erweiterung:** `#glossaryBack` bindet `#glossAssessDetails` oberhalb der 6 bestehenden Accordion-Sektionen ein; bestehende Sektionen 1–6, `#glossAudioWrap` und `#glossImg` behalten ihre Funktion und Reihenfolge. | `NEU` |
| `REQ-PER-05` | **Reset-Grenzen präzisieren:** `#resetAllBtn` lässt neben `TIMER_KEY` und `quizState` ausdrücklich auch `ASSESS_KEY` und `GHSYNC_KEY` unberührt. | `GEÄNDERT` |

---

## 5. Akzeptanzkriterien (Prüfbar)

- [x] **AK-1 (Planungs-Ring & Stufe 0):** Wenn die App ohne gespeicherte Bewertungen geöffnet wird, zeigt jede Übung in `TKD` (Hyongs, Kombos, Einschrittkampf inkl. Gruppen, Basics), `Wing Chun` (alle 6 Tabs) und `Kraft` (alle 5 Tabs) den kompakten `ⓘ`-Button mit 4 neutralen grauen Ring-Segmenten (`Stufe 0 von 4`).
- [x] **AK-2 (Abgrenzung Training & Glossar-Tab):** Wenn zur Ansicht `Training` gewechselt wird, zeigen die Checklisten-Einträge weiterhin den regulären `ⓘ`-Button ohne 4-Segment-Ring; auch `#tkd-glossarList` bleibt unverändert.
- [x] **AK-3 (Popup-Accordion zugeklappt & Status-Header):** Wenn im Planungsbereich auf eine Übung oder ihren `ⓘ`-Ring geklickt wird, öffnet sich `#glossaryBack` mit `#glossAssessDetails` ganz oben über `1) Übersetzung` im **zugeklappten** Zustand und zeigt im Summary-Header die aktuelle Stufe (`Stufe X / 4`).
- [x] **AK-4 (Speichern & Sofort-Update ohne Entwurf-Leak):** Wenn im aufgeklappten Block eine neue Stufe (z. B. `3`) gewählt und **ohne** „Speichern“ geschlossen wird (`Esc`/`Schließen`/`OK`), bleibt der alte Stand unverändert. Wenn **„Speichern“** geklickt wird, aktualisiert sich der 4-Segment-Ring an der Übung sofort (3 blaue Segmente), der Stand überlebt ein Neuladen der Seite und bleibt auch nach Klick auf `#resetAllBtn` erhalten.
- [x] **AK-5 (GitHub-Sync Konfiguration & Sicherheit):** Wenn `#ghSyncBtn` geklickt wird, öffnet sich `#ghSyncBack` mit vorbelegtem Repo `branding93/workout`, Branch `main` und Pfad `data/assessments.json`. Der Token wird maskiert eingegeben, ausschließlich in `GHSYNC_KEY` gespeichert und niemals in `data/assessments.json` geschrieben.
- [x] **AK-6 (GitHub-Sync Push, Pull & Merge):** Wenn ein gültiger Token hinterlegt ist und im Popup auf „Speichern“ geklickt wird, wird `data/assessments.json` via GitHub Contents API (`PUT`) auf `main` aktualisiert (UTF-8-sicher für Umlaute wie `Liegestütz`). Auf einem zweiten Gerät / nach Löschen von `ASSESS_KEY` lädt der Sync-Pull die gespeicherten Stufen und stellt alle Ringe korrekt wieder her. Bei parallelen Änderungen an unterschiedlichen Übungen bleiben beim Merge beide Änderungen erhalten.
- [x] **AK-7 (Offline / Fehlerfall / `file://`):** Wenn kein Token gesetzt ist, ein ungültiger Token verwendet wird oder das Gerät offline ist, bleibt die lokal gespeicherte Stufe erhalten, die App wirft keine ungefangenen Fehler und meldet einen fehlgeschlagenen GitHub-Sync verständlich per Toast.
- [x] **AK-8 (Responsive & Bestehende IDs):** Auf Desktop (`>= 901 px`) und Mobile (`<= 900 px`, getestet bei `360 px`) entsteht kein horizontaler Überlauf in `.checkRow` oder Hyong-/Formen-Karten; alle bestehenden DOM-IDs (`#navTKD`…`#navQUIZ`, `#gloss*`, `#timer-*`, `#quiz-*`, `#view-*`) bleiben unverändert funktionsfähig.

---

## 6. Technische Leitplanken & Kompatibilität
- **Neue DOM-IDs:**
  - Im Glossar-Popup (`#glossaryBack`): `#glossAssessDetails`, `#glossAssessBadge`, `#glossAssessPicker`, `#glossAssessDesc`, `#glossAssessSyncHint`, `#glossAssessSave`
  - Header & Sync-Modal: `#ghSyncBtn`, `#ghSyncDot`, `#ghSyncBack`, `#ghSyncClose`, `#ghTokenInput`, `#ghRepoInput`, `#ghBranchInput`, `#ghPathInput`, `#ghSyncStatus`, `#ghSyncSaveBtn`, `#ghSyncNowBtn`, `#ghSyncClearBtn`
  - Bestehende DOM-IDs: **alle unverändert**.
- **`localStorage` / Migration:**
  - Bestehende Keys (`martial-repertoire-html-v1`, `:done`, `:timer`) bleiben strukturell unverändert.
  - Neue Keys: `martial-repertoire-html-v1:assessments`, `martial-repertoire-html-v1:ghsync`.
  - Defensive Ladefunktion migriert umbenannte Übungen (`Klimmzüge (optional)` → `Klimmzüge`, `Pistol Squat` → `Kniebeuge`) auch in `ASSESS_KEY`.
- **Assets / Pfade:**
  - Neue Datendatei: `data/assessments.json` (initial `{"version":1,"updatedAt":null,"items":{}}`). Keine neuen Bilder/Audio-Dateien nötig (SVG-Ring wird inline erzeugt).
- **`file://`-Kompatibilität:** Vollständig gewahrt (ohne Token keine Netzwerk-Calls; lokale Speicherung funktioniert auch über `file://`).
- **`ARCHITECTURE.md`-Update nötig?** `Ja` – Ergänzung der neuen Persistenz-Keys, des Popup-Blocks und des optionalen GitHub-Contents-API-Sync-Datenflusses in Sektionen 3, 4 und 6.

---

## 7. Abnahme & Nachbereitung
- [x] Alle Akzeptanzkriterien (`AK-1` bis `AK-8`) auf Desktop (`>= 901 px`) und Mobile (`360 px`) geprüft
- [x] Betroffene Baseline-Specs aktualisiert (`specs/features/glossary-audio.md`, `specs/features/persistence.md`, `specs/features/navigation-ui.md` sowie neue Feature-Spec `specs/features/self-assessment.md`)
- [x] `specs/REQUIREMENTS.md` aktualisiert (Eintrag für `REQ-ASSESS`)
- [x] `ARCHITECTURE.md` aktualisiert
- [x] Change-Spec auf `Status: Abgeschlossen` gesetzt
