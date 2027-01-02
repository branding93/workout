# Feature-Spec: Eigeneinschätzung (Stufen 0–4) & Cloud-Sync

- **Bereichs-Präfix:** `REQ-ASSESS`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt die persönliche Lernstand-Bewertung pro Übung und den optionalen geräteübergreifenden Abgleich ohne Implementierungsdetails. Technische Contracts, DOM-IDs, JSON-Schemas und GitHub-API-Details stehen in **Teil 2**.

## 1. Zweck & Nutzen
Ermöglicht das Festhalten und Aktualisieren der persönlichen Umsetzungsqualität (**Stufen `0` bis `4`**, wobei `4` die höchste Beherrschungsstufe bedeutet) für jede Übung der App – kompakt ablesbar als Fortschrittsring direkt in den Planungs-Ansichten, bearbeitbar im Detail-Popup und optional geräteübergreifend synchronisierbar.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-ASSESS-01` | **Fünfstufige Skala & einheitlicher Übungsbezug:** Jede Übung besitzt eine ganzzahlige Eigeneinschätzung von `0` bis `4` (Standard `0`) mit eindeutigen deutschen Stufenlabels: `0` *Offen / Start*, `1` *Kennengelernt (grober Ablauf)*, `2` *In Übung (noch unsicher/langsam)*, `3` *Sicher (saubere Technik)*, `4` *Gemeistert (präzise & abrufbar)*. Die Bewertung ist eindeutig an den bereinigten Namen der Übung gekoppelt, sodass dieselbe Übung überall denselben Lernstand zeigt. |
| `REQ-ASSESS-02` | **4-Segment-Fortschrittsring in den Planungs-Ansichten:** In allen drei Planungsbereichen (**TKD**, **Wing Chun** und **Kraft**) umschließt ein 4-Segment-Fortschrittsring das Info-Symbol jeder Übung. Stufe `0` zeigt vier neutrale graue Segmente; die Stufen `1` bis `4` füllen entsprechend `1` bis `4` Segmente farbcodiert (von Rot über Orange und Blau bis Grün). In der Session-Ansicht **Training** und im reinen Nachschlage-Reiter **TKD → Glossar** wird kein Ring angezeigt. |
| `REQ-ASSESS-03` | **Aufklappbare Eigeneinschätzung im Übungs-Popup:** Unmittelbar unter dem Hero-Kopfbereich des Detail-Popups (über den drei Inhalts-Reitern) liegt im unveränderten Erscheinungsbild ein zunächst zugeklappter Bereich für die Eigeneinschätzung. Zugeklappt zeigt die Kopfzeile den Mini-Ring, die aktuelle Stufe (z. B. *„Sicher · 3/4“*) sowie bei ungespeicherten Änderungen einen Hinweis-Punkt. Aufgeklappt erscheinen eine vergrößerte Live-Ring-Vorschau mit Stufentitel und Kurzbeschreibung, eine Auswahlleiste für die Stufen `0` bis `4`, eine Sync-Statusanzeige sowie ein expliziter **Speichern**-Button. Erst durch Klick auf **Speichern** wird die neue Stufe übernommen, aktualisiert alle passenden Ringe sofort und stößt bei aktivem Cloud-Sync den Abgleich an; Schließen ohne Speichern verwirft den Entwurf. |
| `REQ-ASSESS-04` | **Dauerhafte lokale Speicherung & Migration:** Eigeneinschätzungen werden lokal dauerhaft gespeichert und bleiben auch nach dem Neuladen sowie nach einem globalen Trainingsplan-Reset erhalten. Beschädigte oder ungültige Werte werden sicher bereinigt; umbenannte Übungen (*Klimmzüge (optional)* → *Klimmzüge*, *Pistol Squat* → *Kniebeuge*) behalten ihre Bewertung automatisch. |
| `REQ-ASSESS-05` | **Optionale Cloud-Sync-Konfiguration im einheitlichen Popup-Design:** Über einen Sync-Button in der Kopfzeile öffnet sich ein im selben Stil wie das Glossar-Popup gestalteter Einstellungsdialog (schließbar per `✕`-Button, Hintergrundklick oder `Escape`) mit farbigem Kopfbereich samt Live-Status-Badge, gruppierten Karten für Zugangsdaten (inkl. optionalem Schalter zum Ein-/Ausblenden des Zugangs-Tokens, der beim Schließen automatisch wieder maskiert wird) und Ziel-Einstellungen (Repository, Branch, Dateipfad) sowie farbcodiertem Statushinweis. Zugangsdaten bleiben strikt lokal auf dem jeweiligen Gerät und werden niemals in die synchronisierte Bewertungsdatei geschrieben. |
| `REQ-ASSESS-06` | **Abgleich beim Start & auf Knopfdruck:** Bei aktivem Sync und bestehender Internetverbindung lädt die App beim Start sowie bei manuellem Auslösen den entfernten Bewertungsstand und führt ihn **pro Übung nach dem neuesten Zeitstempel** mit dem lokalen Stand zusammen, sodass Bewertungen von mehreren Geräten nicht verloren gehen. |
| `REQ-ASSESS-07` | **Automatisches Hochladen beim Speichern:** Beim Speichern einer Eigeneinschätzung mit aktivem Sync wird die Änderung zuverlässig in die Cloud übertragen (bei zeitgleichen Änderungen eines anderen Geräts inklusive Zusammenführung und automatischem Wiederholungsversuch). Netzwerk- oder Berechtigungsfehler gefährden niemals den lokalen Speicherstand und werden verständlich als Hinweis gemeldet. |
| `REQ-ASSESS-08` | **Statusanzeige & Offline-Tauglichkeit:** Ein farbiger Statuspunkt am Sync-Button in der Kopfzeile zeigt den Zustand (*nur lokal*, *synchronisiert*, *aktiv*, *Fehler*). Auf schmalen Smartphones spart der Button Platz durch Ausblenden des Textlabels. Ohne eingerichteten Sync oder im lokalen Offline-Betrieb funktioniert die Eigeneinschätzung vollständig ohne Fehlermeldungen. |

## 3. Fachliche Akzeptanzkriterien
- [x] **AK-1:** Wenn ich die Planungs-Ansichten (**TKD**, **Wing Chun**, **Kraft**) öffne, sehe ich bei jeder Übung einen 4-Segment-Ring am Info-Symbol (bei Stufe `0` neutral grau); in **Training** und **TKD → Glossar** erscheint kein Ring.
- [x] **AK-2:** Wenn ich das Detail-Popup einer Übung öffne, steht die unveränderte Eigeneinschätzung direkt unter dem Hero-Kopfbereich über den drei Inhalts-Reitern, ist initial zugeklappt und zeigt die gespeicherte Stufe in der Kopfzeile.
- [x] **AK-3:** Wenn ich eine neue Stufe wähle und das Popup ohne **Speichern** schließe, bleibt der alte Stand unverändert; klicke ich auf **Speichern**, aktualisiert sich der Ring sofort, bleibt nach einem Neuladen erhalten und überlebt den globalen Trainingsplan-Reset.
- [x] **AK-4:** Wenn Cloud-Sync eingerichtet ist, werden Bewertungen mehrerer Geräte pro Übung nach dem neuesten Zeitstempel zusammengeführt, zeitgleiche Schreibkonflikte automatisch aufgelöst und bei Offline- oder Zugangsproblemen bleibt der lokale Stand vollständig geschützt.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien & Persistenz
- **Primäre Dateien:** [index.html](../../index.html), [style.css](../../style.css), [app.js](../../app.js), [data/assessments.json](../../data/assessments.json)
- **`localStorage`-Keys** (beide vom globalen `#resetAllBtn` ausgenommen):
  - `ASSESS_KEY = 'martial-repertoire-html-v1:assessments'`
  - `GHSYNC_KEY = 'martial-repertoire-html-v1:ghsync'` (nur lokal; Token verlässt nie das Gerät in Richtung `data/assessments.json`)

## 5. Stabile DOM-IDs & UI-Hooks
- **Planungs-Ansichten:** `makeTermUI()` bzw. `termUIKeyLabel()` rendern den 24×24 px Info-Trigger als `.infoBtn.assessRingBtn.js-term` mit 4-Segment-SVG-Ring in `#view-tkd` (Hyongs, Kombos, Einschrittkampf inkl. Gruppen, Basics), `#view-wc` (alle 6 Tabs) und `#view-other` (alle 5 Tabs); ausgeschlossen in `#view-training` und `#tkd-glossarList`.
- **Popup-DOM-IDs (`#glossaryBack`):** `<details id="glossAssessDetails" class="miniCard glossAssessCard">` direkt über `#glossTabs`, `#glossAssessHeadRing` (24×24 px), `#glossAssessBadge`, `#glossAssessDirtyDot` (Amber-Indikator), `#glossAssessLiveRing` (56×56 px), `#glossAssessTitle`, `#glossAssessDesc`, `#glossAssessPicker`, `#glossAssessStatusDot`, `#glossAssessSyncHint`, `#glossAssessSave`
- **Sync-Modal & Header:** `#ghSyncBtn` (blendet Textlabel bei `<= 520 px` aus), `#ghSyncDot` (`is-local`, `is-ok`, `is-busy`, `is-err`), `#ghSyncBack` (`role="dialog"`), `.ghHero`, `#ghSyncHeroBadge`, `#ghSyncHeroDot`, `#ghSyncHeroBadgeText`, `#ghSyncClose`, `.ghSectionCard`, `#ghTokenInput` (`type="password"`), `#ghTokenToggle` (via `setGhTokenVisible()`, beim Öffnen/Schließen auf maskiert zurückgesetzt), `#ghRepoInput` (Default `branding93/workout`), `#ghBranchInput` (Default `main`), `#ghPathInput` (Default `data/assessments.json`), `#ghSyncStatus` (`is-local`|`is-ok`|`is-busy`|`is-err`), `#ghSyncSaveBtn`, `#ghSyncNowBtn`, `#ghSyncClearBtn`

## 6. Technische Details, Schema & GitHub-API-Contract
- **Farbcodierung der Ring-Segmente:** Stufe `0`: 4 neutrale graue Segmente; Stufe `1`: `#ef4444`; Stufe `2`: `#f59e0b`; Stufe `3`: `#0284c7`; Stufe `4`: `#10b981`.
- **Schlüsselbildung & Normalisierung:** `assessmentKeyFor(term)` basiert auf `canonicalTerm()` inkl. Migrationen (`Klimmzüge (optional)` → `Klimmzüge`, `Pistol Squat` → `Kniebeuge`) via `normalizeAssessmentStore()`.
- **Datenformat (`ASSESS_KEY` & `data/assessments.json`):**
  ```json
  {
    "version": 1,
    "updatedAt": "<ISO-8601>",
    "items": {
      "<canonKey>": { "level": 0, "updatedAt": "<ISO-8601>" }
    }
  }
  ```
- **UI-Aktualisierung:** Erst Klick auf `#glossAssessSave` ruft `setAssessmentLevel()` auf, aktualisiert alle Ringe via `refreshAssessmentRings()` und stößt bei konfiguriertem Token `ghPushAssessments()` an.
- **GitHub Contents API (Pull):** `ghSyncPull()` beim App-Start sowie über `#ghSyncSaveBtn`/`#ghSyncNowBtn` → `GET /repos/{owner}/{repo}/contents/{path}?ref={branch}`, UTF-8-sicheres Base64-Decoding, Per-Item-Merge nach `updatedAt` (neuerer Zeitstempel gewinnt).
- **GitHub Contents API (Push):** `ghPushAssessments()` serialisiert über eine Queue, lädt Remote-Stand + `sha` (bei `404` Neuanlage ohne `sha`), merged lokal + remote per `updatedAt` und schreibt UTF-8-sicheres Base64 via `PUT /repos/{owner}/{repo}/contents/{path}`. Bei `409 Conflict` erfolgt 1 automatischer Retry (`GET` → Merge → `PUT`). Fehler erscheinen per `toast()`.
- **`file://`-Kompatibilität:** Ohne Token oder unter `file://` erfolgen keine Netzwerkanfragen.
