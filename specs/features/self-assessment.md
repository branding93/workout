# Feature-Spec: Eigeneinschätzung (Stufen 0–4) & GitHub-Sync

- **Bereichs-Präfix:** `REQ-ASSESS`
- **Primäre Dateien:** [index.html](../../index.html), [style.css](../../style.css), [app.js](../../app.js), [data/assessments.json](../../data/assessments.json)

---

## 1. Zweck & Scope
Ermöglicht das Hinterlegen und Pflegen einer persönlichen Eigeneinschätzung zur Umsetzungsqualität (**Stufen `0` bis `4`**, `4` = höchste Stufe) für jede Übung der App – kompakt sichtbar in allen Planungs-Ansichten über einen 4-Segment-Ring am `ⓘ`-Button, bearbeitbar im Glossar-Popup (`#glossaryBack`) und optional geräteübergreifend synchronisierbar über die GitHub Contents API (`data/assessments.json` auf `main`).

---

## 2. Funktionale Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-ASSESS-01` | **Stufenskala & Übungsschlüssel:** Jede Übung hat eine ganzzahlige Eigeneinschätzung `level ∈ {0, 1, 2, 3, 4}` (Standard `0`) mit deutschen Kurzlabels (`0`: Offen / Start, `1`: Kennengelernt (grober Ablauf), `2`: In Übung (noch unsicher/langsam), `3`: Sicher (saubere Technik), `4`: Gemeistert (präzise & abrufbar)). Als Schlüssel dient der normalisierte kanonische Übungsname (`assessmentKeyFor(term)` auf Basis von `canonicalTerm()` inkl. Migrationen). |
| `REQ-ASSESS-02` | **`ⓘ`-Button mit 4-Segment-Ring in Planungs-Ansichten:** In `#view-tkd` (Hyongs, Kombos, Einschrittkampf inkl. Gruppen, Basics), `#view-wc` (alle 6 Tabs) und `#view-other` (alle 5 Tabs) rendert `makeTermUI()` bzw. `termUIKeyLabel()` den Info-Trigger als 24×24 px Button (`.infoBtn.assessRingBtn.js-term`) mit 4-Segment-SVG-Ring. Stufe `0` zeigt 4 neutrale graue Segmente; Stufen `1`–`4` füllen `1`–`4` Segmente farbcodiert (`1`=#ef4444, `2`=#f59e0b, `3`=#0284c7, `4`=#10b981). In `#view-training` und `#tkd-glossarList` wird kein Ring gerendert. |
| `REQ-ASSESS-03` | **Auf-/zuklappbare Eigeneinschätzung im Popup (`#glossaryBack`):** Direkt über `.grid2` (`1) Übersetzung`) liegt `<details id="glossAssessDetails" class="miniCard glossAssessCard">`. Beim Öffnen des Popups ist der Block standardmäßig zugeklappt und zeigt in der Kopfzeile einen 24×24 px Mini-Ring (`#glossAssessHeadRing`), die Stufen-Pill (`#glossAssessBadge`, z. B. `Sicher · 3/4`) sowie bei ungespeicherten Änderungen einen Amber-Indikator (`#glossAssessDirtyDot`). Aufgeklappt rendert der Block eine Live-Ring-Hero-Karte (56×56 px Ring `#glossAssessLiveRing`, Titel `#glossAssessTitle`, Beschreibung `#glossAssessDesc`) über einer `0`–`4`-Segmented-Control-Leiste (`#glossAssessPicker`) sowie Statuspunkt (`#glossAssessStatusDot`), Hinweis (`#glossAssessSyncHint`) und Speichern-Button (`#glossAssessSave`). Erst Klick auf `#glossAssessSave` persistiert die Stufe, aktualisiert alle passenden Ringe sofort per `refreshAssessmentRings()` und stößt bei konfiguriertem Token den GitHub-Push an. Schließen ohne Speichern verwirft den Entwurf. |
| `REQ-ASSESS-04` | **Lokale Persistenz & Normalisierung (`ASSESS_KEY`):** Einschätzungen liegen defensiv in `localStorage` unter `martial-repertoire-html-v1:assessments` im Format `{ "version": 1, "updatedAt": "<ISO>", "items": { "<canonKey>": { "level": 0..4, "updatedAt": "<ISO>" } } }`. Ungültige JSON- oder Level-Werte werden sicher normalisiert; umbenannte Kraftübungen (`Klimmzüge (optional)` → `Klimmzüge`, `Pistol Squat` → `Kniebeuge`) werden automatisch migriert. |
| `REQ-ASSESS-05` | **GitHub-Sync-Konfiguration (`GHSYNC_KEY` & `#ghSyncBack`):** `#ghSyncBtn` im Header öffnet `#ghSyncBack` (`role="dialog"`, schließbar per Button, Backdrop oder `Escape`) mit Feldern für GitHub PAT (`#ghTokenInput`, `type="password"`), Repository (`#ghRepoInput`, Default `branding93/workout`), Branch (`#ghBranchInput`, Default `main`) und Pfad (`#ghPathInput`, Default `data/assessments.json`). Die Konfiguration wird ausschließlich lokal unter `martial-repertoire-html-v1:ghsync` gespeichert; der Token verlässt nie das Gerät in Richtung `data/assessments.json` und ist über `#ghSyncClearBtn` entfernbar. |
| `REQ-ASSESS-06` | **GitHub-Pull beim Start & manueller Sync:** Bei konfiguriertem Token und Online-Status lädt `ghSyncPull()` beim App-Start sowie über `#ghSyncSaveBtn`/`#ghSyncNowBtn` die Remote-Datei via GitHub Contents API (`GET /repos/{owner}/{repo}/contents/{path}?ref={branch}`), dekodiert UTF-8-Base64 sicher und führt einen **Per-Übung-Merge nach `updatedAt`** (neuerer Zeitstempel gewinnt) mit dem lokalen Stand durch. |
| `REQ-ASSESS-07` | **GitHub-Push beim Speichern einer Einschätzung:** Beim Speichern im Popup mit konfiguriertem Token serialisiert `ghPushAssessments()` den Push über eine Queue, lädt Remote-Stand + `sha` (bei `404` Neuanlage ohne `sha`), merged lokal + remote per `updatedAt` und schreibt UTF-8-sicheres Base64 via `PUT /repos/{owner}/{repo}/contents/{path}`. Bei `409 Conflict` erfolgt 1 automatischer Retry (`GET` → Merge → `PUT`). Fehler beeinträchtigen niemals den lokalen Speicherstand und erscheinen verständlich per Toast. |
| `REQ-ASSESS-08` | **Statusanzeige & `file://`-Kompatibilität:** `#ghSyncDot` im Header zeigt den Sync-Zustand (`is-local`, `is-ok`, `is-busy`, `is-err`). Auf Mobilgeräten (`<= 520 px`) blendet `#ghSyncBtn` das Textlabel aus, um die Header-Aktionsleiste einzeilig zu halten. Ohne Token oder unter `file://` arbeitet das Feature vollständig offline ohne Netzwerkfehler. |

---

## 3. Wichtige DOM-IDs, Persistenz & Dateien
- **Popup-DOM-IDs:** `#glossAssessDetails`, `#glossAssessHeadRing`, `#glossAssessBadge`, `#glossAssessDirtyDot`, `#glossAssessLiveRing`, `#glossAssessTitle`, `#glossAssessDesc`, `#glossAssessPicker`, `#glossAssessStatusDot`, `#glossAssessSyncHint`, `#glossAssessSave`
- **Sync-DOM-IDs:** `#ghSyncBtn`, `#ghSyncDot`, `#ghSyncBack`, `#ghSyncClose`, `#ghTokenInput`, `#ghRepoInput`, `#ghBranchInput`, `#ghPathInput`, `#ghSyncStatus`, `#ghSyncSaveBtn`, `#ghSyncNowBtn`, `#ghSyncClearBtn`
- **`localStorage`-Keys:** `martial-repertoire-html-v1:assessments`, `martial-repertoire-html-v1:ghsync` (beide vom globalen `#resetAllBtn` ausgenommen)
- **Sync-Datei im Repo:** [data/assessments.json](../../data/assessments.json)

---

## 4. Akzeptanzkriterien
- [x] Jede Übung in den Planungs-Ansichten (`TKD`, `Wing Chun`, `Kraft`) zeigt den 4-Segment-Ring am `ⓘ`-Button (Stufe `0` neutral/grau sichtbar); `Training` und `TKD → Glossar` zeigen keinen Ring.
- [x] `#glossAssessDetails` liegt im Popup über `1) Übersetzung`, startet zugeklappt und zeigt die gespeicherte Stufe im Summary-Header.
- [x] Schließen ohne „Speichern“ verwirft ungespeicherte Entwürfe; Klick auf „Speichern“ aktualisiert den Ring sofort, persistiert lokal und überlebt `#resetAllBtn`.
- [x] GitHub-Sync überträgt UTF-8-sicher auf `main` (`data/assessments.json`), merged Änderungen mehrerer Geräte pro Übung nach `updatedAt`, wiederholt einmalig bei `409 Conflict` und schützt den lokalen Stand bei Offline-/Auth-Fehlern.
