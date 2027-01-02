# Change-Spec: Popup-Redesign (Glossar-Popup Variante B & GitHub-Sync-Modal)

- **Status:** `Abgeschlossen`
- **Datum:** 2027-01-01
- **Typ:** `Erweiterung` / `Verhaltensänderung`
- **Betroffene Baseline-Specs:** [glossary-audio.md](../features/glossary-audio.md), [self-assessment.md](../features/self-assessment.md)

---

# Teil 1 – Fachliche Änderung (Was & Warum)

> **Freigabe-Basis aus Nutzer- & Produktsicht:** Beschreibt das gewünschte visuelle und interaktive Verhalten beider Dialoge in Domänensprache ohne Code-, DOM- oder API-Details.

## 1. Ziel & Nutzen
Beide Dialoge der App – das **Glossar-Popup** und der **GitHub-Sync-Dialog** – erhalten ein einheitliches, ruhigeres und besonders auf Smartphones deutlich besser nutzbares Design (**Variante B: Visual Hero & Tabs**):
- Im **Glossar-Popup** rückt das Erklärungsbild als prägnanter Kopfbereich nach oben, sodass Techniken sofort visuell erkennbar sind. Statt sechs einzelner Akkordeons strukturieren **drei klare Reiter** (*Übersicht*, *Ziel & Prinzip*, *Fehler & Coach*) den Inhalt ohne langes Scrollen.
- Die **aufklappbare Eigeneinschätzung** (`0–4`) bleibt dabei **optisch und funktional unverändert** erhalten.
- Der **GitHub-Sync-Dialog** übernimmt dieselbe visuelle Gestaltung (farblich abgesetzter Kopfbereich mit Live-Status-Badge, klar gruppierte Einstellungs-Karten und farbcodierter Statushinweis), sodass die gesamte App aus einem Guss wirkt.

## 2. Fachlicher Scope (Was ändert sich für den Nutzer?)
- **Glossar-Popup – Visueller Hero-Kopfbereich:** Das Erklärungsbild (inkl. Ausfallschutz über das Standardbild) bildet den oberen Abschluss des Popups mit sanftem Abdunklungsverlauf für maximale Textlesbarkeit. Oben liegen das Disziplin-Badge (z. B. *Taekwondo*, *Wing Chun*, *Kraft*) und ein kompakter Schließen-Button (`✕`), unten der Titel sowie – sofern eine Audio-Ansage existiert – eine schwebende Wiedergabe-Steuerung (Start/Pause, aktuelle Zeit und feine Fortschrittslinie).
- **Glossar-Popup – Unveränderte Eigeneinschätzung:** Unmittelbar unter dem Hero-Kopfbereich (über den Inhalts-Reitern) liegt weiterhin die gewohnte, initial zugeklappte Eigeneinschätzung mit Mini-Ring, Stufen-Badge, Ungespeichert-Punkt, aufgeklappter Live-Ring-Vorschau, `0–4`-Auswahlleiste, Sync-Hinweis und explizitem *Speichern*-Button.
- **Glossar-Popup – Drei Inhalts-Reiter:** Die sechs Erklärungs-Sektionen werden übersichtlich in drei umschaltbare Reiter gegliedert:
  1. **Übersicht** (beim Öffnen immer aktiv): *Übersetzung* (dezent in der Disziplinfarbe hervorgehoben) und *Bewegung* (inkl. strukturierter Variantenliste bei Übungen wie *Kniebeuge* oder *Get-Ups*).
  2. **Ziel & Prinzip:** *Ziel* und *Prinzip* als zwei klar getrennte Informationskarten.
  3. **Fehler & Coach:** *Häufige Fehler* (zart rot getönt) und *Coach Hinweise* (zart grün getönt) für sofortige visuelle Orientierung.
- **GitHub-Sync-Dialog – Einheitliches Redesign:**
  - Farblich abgesetzter Kopfbereich mit Live-Status-Badge (*Nur lokal*, *Synchronisiert*, *Sync läuft…*, *Fehler*), Titel, Kurzbeschreibung und rundem `✕`-Schließen-Button.
  - Klar getrennte Karten für **Zugang (nur lokal)** (inkl. optionalem Schalter zum Ein-/Ausblenden des eingegebenen Zugangs-Tokens) und **Ziel-Repository** (Repository, Branch, Dateipfad).
  - Farbcodierter Status-Banner passend zum aktuellen Sync-Zustand sowie aufgeräumte Aktionsleiste am unteren Rand.

## 3. Nicht-Ziele (Out of Scope)
- **Keine optische oder funktionale Änderung an der Eigeneinschätzung selbst** (Mini-Ring, Live-Ring, Stufenlabels `0–4`, Farben, explizites Speichern und Verwerfen beim Schließen bleiben exakt wie bisher).
- Keine Änderung an den 4-Segment-Ringen in den Planungsansichten, der Begriffserkennung, den Glossar-Inhalten, den Audio-Dateien oder der GitHub-Sync-Merge-Logik.
- Keine neuen externen Frameworks, Schriftarten oder Build-Schritte; Offline- und lokaler Dateibetrieb bleiben uneingeschränkt erhalten.

## 4. Fachliche Anforderungen (Delta zur Baseline)

| ID | Anforderung | Aktion |
| --- | --- | --- |
| `REQ-GLO-04` | **Drei Inhalts-Reiter für die sechs Erklärungs-Sektionen & Varianten:** Das Glossar-Popup gliedert die sechs Erklärungsbereiche in drei umschaltbare Reiter: *Übersicht* (*1) Übersetzung* und *2) Bewegung* inkl. strukturierter Variantenliste), *Ziel & Prinzip* (*3) Ziel* und *4) Prinzip*) sowie *Fehler & Coach* (*5) Häufige Fehler* rot akzentuiert und *6) Coach Hinweise* grün akzentuiert). Beim Öffnen des Popups ist immer der Reiter *Übersicht* aktiv; die Reiter lassen sich per Tipp/Klick sowie Tastatur (Pfeiltasten) wechseln. | `GEÄNDERT` |
| `REQ-GLO-05` | **Erklärungsbild als visueller Hero-Kopfbereich mit Ausfallschutz:** Das passende Erklärungsbild erscheint ganz oben als Hero-Kopfbereich des Popups mit Disziplin-Kennzeichnung, Schließen-Button und Titel über einem lesbaren Abdunklungsverlauf. Ist kein spezifisches Bild vorhanden oder nicht erreichbar, greift weiterhin automatisch das Standardbild. | `GEÄNDERT` |
| `REQ-GLO-06` | **Optionale Audio-Steuerung im Hero-Kopfbereich:** Existiert zum geöffneten Begriff eine Audio-Ansage, erscheint im Hero-Kopfbereich eine kompakte Wiedergabe-Steuerung (Start/Pause, Zeitangabe und Fortschrittslinie). Existiert keine Audio-Datei, bleibt die Audio-Steuerung vollständig ausgeblendet. | `GEÄNDERT` |
| `REQ-GLO-08` | **Unveränderte Eigeneinschätzung zwischen Hero-Kopf und Reitern:** Direkt unterhalb des Hero-Kopfbereichs und oberhalb der drei Inhalts-Reiter liegt die aufklappbare Eigeneinschätzung (`0–4`) im bisherigen visuellen Design und Verhalten (initial zugeklappt, explizites Speichern). | `GEÄNDERT` |
| `REQ-ASSESS-05` | **Cloud-Sync-Dialog im einheitlichen Popup-Design:** Der Einstellungsdialog für den Cloud-Sync nutzt denselben modernen Dialogaufbau mit farbigem Kopfbereich samt Live-Status-Badge und rundem Schließen-Button, gruppierten Karten für Zugangsdaten (mit optionalem Ein-/Ausblenden des Tokens) und Ziel-Einstellungen sowie einem farbcodierten Statushinweis. Alle bisherigen Aktionen (Speichern & Laden, Jetzt syncen, Token entfernen, Schließen per Button, Hintergrundklick oder `Escape`) bleiben vollständig erhalten. | `GEÄNDERT` |

## 5. Fachliche Akzeptanzkriterien (Prüfbar)
- [x] **AK-1 (Glossar Hero & Fallback):** Wenn ich ein Glossar-Popup öffne, erscheint das Erklärungsbild oben im Hero-Kopfbereich mit Disziplin-Badge, Titel und `✕`-Button; fehlt ein eigenes Bild, wird sauber das Standardbild angezeigt.
- [x] **AK-2 (Glossar Audio):** Wenn ich einen Begriff mit Audio öffne (z. B. *Chon-Ji Hyong*), erscheint die Audio-Steuerung im Hero-Kopfbereich, spielt/pausiert beim Tipp mit laufender Zeit- und Fortschrittsanzeige und stoppt sofort beim Schließen; bei Begriffen ohne Audio (z. B. *Kniebeuge*) ist keine Audio-Steuerung sichtbar.
- [x] **AK-3 (Eigeneinschätzung unverändert):** Wenn ich das Glossar-Popup öffne, ist die Eigeneinschätzung direkt unter dem Hero-Kopf initial zugeklappt, sieht optisch genauso aus wie bisher und speichert bzw. verwirft Entwürfe exakt wie bisher – unabhängig vom gewählten Inhalts-Reiter.
- [x] **AK-4 (Drei Reiter & Varianten):** Beim Öffnen ist *Übersicht* aktiv und zeigt *Übersetzung* sowie *Bewegung* (bei *Kniebeuge* / *Get-Ups* inkl. Variantenliste). Ein Wechsel auf *Ziel & Prinzip* bzw. *Fehler & Coach* zeigt die jeweiligen Karten zuverlässig an; beim erneuten Öffnen eines Begriffs startet das Popup wieder auf *Übersicht*.
- [x] **AK-5 (GitHub-Sync-Modal):** Wenn ich den Sync-Dialog öffne, erscheinen der neue Kopfbereich mit passendem Status-Badge (*Nur lokal* / *Synchronisiert* / *Sync läuft…* / *Fehler*), die gruppierten Felder für Token und Repository sowie der Schalter zum Ein-/Ausblenden des Tokens; beim Schließen wird das Token-Feld wieder maskiert.
- [x] **AK-6 (Responsive & Schließen):** Beide Popups sind auf Desktop (`>= 901 px`) und Smartphone (`<= 900 px`, ohne horizontales Abschneiden) komfortabel nutzbar und lassen sich per `✕`, *OK*, Hintergrundklick und `Escape` schließen.

---

# Teil 2 – Technischer Umsetzungsplan & Contract (Wie)

> **Engineering-Leitplanken** für punktuelle Umsetzung, Kompatibilität mit bestehenden DOM-IDs und spätere Überführung in Teil 2 von [glossary-audio.md](../features/glossary-audio.md) und [self-assessment.md](../features/self-assessment.md).

## 6. Betroffene Dateien & Technische Kompatibilität
- **Betroffene Dateien (nur 3 Dateien):**
  1. [index.html](../../index.html) – Markup-Umstrukturierung innerhalb von `#glossaryBack` und `#ghSyncBack`
  2. [style.css](../../style.css) – Neue Modal-Hero-, Tab- und Sync-Karten-Styles; bestehendes `.glossAssess*`-CSS bleibt unverändert
  3. [app.js](../../app.js) – Tab-Umschaltung im Glossar-Popup, Audio-UI-Sync an `#glossAudio`, Sync-Badge- & Token-Toggle-Update im `#ghSyncBack`
- **Nicht berührt:** `data.js`, `quiz.js`, Skript-Ladereihenfolge (`data.js` → `quiz.js` → `app.js`), `data/assessments.json`.

### Stabile DOM-IDs (alle bleiben erhalten)
- **Glossar-Modal:** `#glossaryBack`, `#glossTitle`, `#glossSub`, `#glossClose`, `#glossOk`, `#glossAssessDetails`, `#glossAssessHeadRing`, `#glossAssessBadge`, `#glossAssessDirtyDot`, `#glossAssessLiveRing`, `#glossAssessTitle`, `#glossAssessDesc`, `#glossAssessPicker`, `#glossAssessStatusDot`, `#glossAssessSyncHint`, `#glossAssessSave`, `#glossT`, `#glossM`, `#glossZ`, `#glossP`, `#glossF`, `#glossC`, `#glossAudioWrap`, `#glossAudio`, `#glossImg`.
- **GitHub-Sync-Modal:** `#ghSyncBack`, `#ghSyncTitle`, `#ghSyncClose`, `#ghTokenInput`, `#ghRepoInput`, `#ghBranchInput`, `#ghPathInput`, `#ghSyncStatus`, `#ghSyncClearBtn`, `#ghSyncNowBtn`, `#ghSyncSaveBtn`.

### Neue DOM-IDs & UI-Hooks
- **Glossar Hero & Audio:** `.glossHero`, `#glossAudioToggle` (Button im Hero, steuert `#glossAudio`), `#glossAudioIcon`, `#glossAudioTime`, `#glossAudioProgress` (Fortschrittslinie am unteren Hero-Rand). Das native `<audio id="glossAudio" preload="metadata">` bleibt in `#glossAudioWrap` (visuell verborgen, dient als zuverlässiger HTML5-Audio-Player).
- **Glossar Tabs:** `.glossTabs` (`role="tablist"`), Buttons `.glossTab[data-gloss-tab="overview"|"tech"|"coach"]` (`role="tab"`, `aria-selected`), Panels `.glossTabPanel[data-gloss-panel="overview"|"tech"|"coach"]` (`role="tabpanel"`).
- **GitHub Sync Redesign:** `.ghHero`, `#ghSyncHeroBadge`, `#ghSyncHeroDot`, `#ghSyncHeroBadgeText`, `.ghSectionCard`, `#ghTokenToggle` (schaltet `#ghTokenInput.type` zwischen `password` und `text`; wird in `closeGhSyncModal()` / `openGhSyncModal()` sicher auf `password` zurückgesetzt).

### `localStorage`, Migrationen & `file://`-Kompatibilität
- **`localStorage` / Migration:** Keine Änderungen an `STORAGE_KEY`, `DONE_KEY`, `TIMER_KEY`, `ASSESS_KEY` oder `GHSYNC_KEY`; keine Migration erforderlich.
- **Assets & `file://`:** Keine neuen Asset-Dateien nötig. Bestehende `./pics/<slug>.png` → `./pics/default.png` und `./audio/<slug>.mp3` funktionieren unverändert auch über `file://`.
- **Theme-Anbindung:** `#glossaryBack` erbt die Disziplin-Akzentfarben über ein `data-ctx-theme="tkd"|"wc"|"kraft"`-Attribut am `#glossaryBack .modal` (gesetzt in `openGlossary()` anhand von `entry.ctx` / `ctxHint`), sodass auch aus `Training` oder dem Startbildschirm heraus die zur geöffneten Übung passende Disziplinfarbe angezeigt wird.
- **`ARCHITECTURE.md`-Update nötig?** `Ja` – Abschnitt **4. Popup-System (`#glossaryBack` & `#ghSyncBack`)** nach Umsetzung aktualisieren.

---

## 7. Schritt-für-Schritt-Umsetzungsplan (nach Freigabe)

1. **`index.html` – `#glossaryBack` umbauen:**
   - `.glossHero` als Kopfbereich mit `.glossMedia` (`#glossImg`), Gradient-Overlay, Top-Row (`#glossSub` als Pill + `#glossClose` als `✕`) und Bottom-Row (`#glossTitle` + `#glossAudioWrap` inkl. `#glossAudioToggle`, `#glossAudioTime`, `#glossAudio` und `#glossAudioProgress`).
   - `.modalBody`: `#glossAssessDetails` (Markup 1:1 unverändert!) ganz oben, darunter `.glossTabs` (3 Reiter) und die 3 `.glossTabPanel`-Container mit den bestehenden Inhalts-IDs `#glossT`, `#glossM`, `#glossZ`, `#glossP`, `#glossF`, `#glossC`.
   - `.modalFoot`: `Esc schließt` (Desktop) + `#glossOk`.
2. **`index.html` – `#ghSyncBack` angleichen:**
   - `.ghHero` mit `#ghSyncHeroBadge` (`#ghSyncHeroDot` + `#ghSyncHeroBadgeText`), `#ghSyncClose` (`✕`), `#ghSyncTitle` und Untertitel.
   - `.modalBody`: zwei `.ghSectionCard`-Blöcke (*Zugang (nur lokal)* inkl. `#ghTokenToggle` + *Ziel-Repository*) sowie `#ghSyncStatus` mit Modus-Klasse.
   - `.modalFoot.ghSyncFoot`: `#ghSyncClearBtn` links, `#ghSyncNowBtn` und `#ghSyncSaveBtn` rechts.
3. **`style.css` – Styles ergänzen & altes Accordion-Popup-Styling sauber ersetzen:**
   - Neue Styles für `.glossHero`, `.glossTabs`, `.glossTab`, `.glossTabPanel`, `.glossCard` (inkl. Akzent-, Fehler- und Coach-Farbtönung), `.ghHero`, `.ghSectionCard` und Responsive-Regeln (`<= 620 px`, `prefers-reduced-motion`).
   - Bestehende `.glossAssess*`- und `.lvl-0`…`.lvl-4`-Regeln unverändert belassen.
   - Disziplin-Themes für `[data-ctx-theme="tkd"|"wc"|"kraft"]` am Glossar-Modal definieren.
4. **`app.js` – Interaktionslogik punktuell ergänzen:**
   - `setGlossaryTab(tabId)` + Klick- und Tastatur-Handler (ArrowLeft/ArrowRight) für `.glossTab`; in `openGlossary()` immer auf `'overview'` zurücksetzen und `data-ctx-theme` setzen.
   - Audio-Steuerung in `openGlossary()` / `closeGlossary()` sauber entkoppeln (Fix des bisherigen Quirks aus `glossary-audio.md` §7, dass Audio im `if (imgEl)`-Block hing): `loadedmetadata` zeigt `#glossAudioWrap` + Dauer an, `#glossAudioToggle` schaltet `play()`/`pause()`, `timeupdate` aktualisiert `#glossAudioTime` und `#glossAudioProgress`, `ended`/`closeGlossary()` setzen Icon, Zeit und Fortschritt auf `0` zurück.
   - `updateGhSyncUI()` erweitert um Aktualisierung von `#ghSyncHeroBadge` / `#ghSyncHeroDot` / `#ghSyncHeroBadgeText` und Status-Modus-Klasse an `#ghSyncStatus` (`is-local`, `is-ok`, `is-busy`, `is-err`).
   - `#ghTokenToggle` binden und in `openGhSyncModal()` / `closeGhSyncModal()` sicher auf `type="password"` zurücksetzen.
5. **Verifikation & Spec-Synchronisation (Definition of Done):**
   - Desktop (`>= 901 px`) & Mobile (`<= 900 px`) testen (Chon-Ji Hyong mit Audio, Kniebeuge mit 7 Varianten, Chi Sao Wing Chun, Bear langer Text, fehlendes Bild → Fallback, Eigeneinschätzung Speichern/Verwerfen, GitHub-Sync-Dialog inkl. `Esc` & Backdrop-Klick).
   - Änderungen in [specs/features/glossary-audio.md](../features/glossary-audio.md), [specs/features/self-assessment.md](../features/self-assessment.md) (jeweils Teil 1 & Teil 2) sowie [ARCHITECTURE.md](../../ARCHITECTURE.md) §4 überführen und diese Change-Spec auf `Status: Abgeschlossen` setzen.

---

## 8. Abnahme & Nachbereitung
- [x] Alle fachlichen Akzeptanzkriterien (AK-1 bis AK-6) auf Desktop (`>= 901 px`) & Mobile (`<= 900 px`) geprüft
- [x] [specs/features/glossary-audio.md](../features/glossary-audio.md) (Teil 1 & Teil 2) aktualisiert
- [x] [specs/features/self-assessment.md](../features/self-assessment.md) (Teil 1 & Teil 2) aktualisiert
- [x] [ARCHITECTURE.md](../../ARCHITECTURE.md) Abschnitt 4 aktualisiert
- [x] Change-Spec auf `Status: Abgeschlossen` gesetzt
