# Feature-Spec: Persistenz, Migrationen & PWA-Status

- **Bereichs-Präfix:** `REQ-PER`
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [data.js](../../data.js)

---

## 1. Zweck & Scope
Definiert alle clientseitigen Speicherstrukturen (`localStorage`), defensive Lade-/Speicher-Mechanismen, Datenmigrationen für umbenannte Übungen, Reset-Grenzen sowie den aktuellen Stand der PWA-Einbindung.

---

## 2. Funktionale Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-PER-01` | **5 feste `localStorage`-Schlüssel:** Die App nutzt ausschließlich folgende Schlüssel (alle defensiv in `try/catch` gekapselt): (1) `martial-repertoire-html-v1` (`STORAGE_KEY`) für Trainingsauswahl, (2) `martial-repertoire-html-v1:done` (`DONE_KEY`) für Abhak-Status in `Training`, (3) `martial-repertoire-html-v1:timer` (`TIMER_KEY`) für Timer-Konfiguration, (4) `martial-repertoire-html-v1:assessments` (`ASSESS_KEY`) für Übungs-Eigeneinschätzungen (`0`–`4`), (5) `martial-repertoire-html-v1:ghsync` (`GHSYNC_KEY`) für optionale lokale GitHub-Sync-Konfiguration inkl. PAT. |
| `REQ-PER-02` | **Defensives Laden & Typ-Normalisierung (`safeLoad`):** `safeLoad()` startet stets von `makeInitialState()`, parst `STORAGE_KEY` via `safeParseJSON()`, stellt sicher, dass alle `HYONGS` und `FORMS` sämtliche aktuellen Variationen als Booleans besitzen, und normalisiert flache Auswahl-Maps per `mergeBoolMap()` (Nicht-Booleans → `false`). Korruptes JSON darf die App nicht zum Absturz bringen. |
| `REQ-PER-03` | **Abwärtskompatible Übungs-Migrationen:** `safeLoad()` (sowie `normalizeAssessmentStore()` für `ASSESS_KEY`) migriert umbenannte/zusammengeführte Übungen ohne Datenverlust: (1) `'Klimmzüge (optional)'` → `'Klimmzüge'`, (2) `'Pistol Squat'` → `'Kniebeuge'`. |
| `REQ-PER-04` | **Pruning veralteter Erledigt-Schlüssel:** `ensureDoneKeys(keys)` entfernt beim Rendern von `Training` automatisch alle Einträge aus `DONE_KEY`, die nicht mehr Teil der aktiven Trainingsauswahl sind, initialisiert fehlende Schlüssel auf `false` und persistiert die bereinigte Map. |
| `REQ-PER-05` | **Klare Reset-Grenzen:** `#resetAllBtn` (`resetAll()`) setzt `STORAGE_KEY` auf `makeInitialState()` und `DONE_KEY` auf `{}` zurück, lässt aber `TIMER_KEY`, `ASSESS_KEY`, `GHSYNC_KEY` sowie den In-Memory-Zustand von `quizState` unberührt. `#train-resetDoneBtn` setzt nur `DONE_KEY`-Einträge der aktiven Session zurück. `#quiz-restart` setzt nur `quizState` zurück. |
| `REQ-PER-06` | **`file://`-sichere PWA-Hooks:** `index.html` bindet `manifest.json` und `app.js` registriert `sw.js` **ausschließlich** dann, wenn `location.protocol` `'http:'` oder `'https:'` ist. Beim lokalen Öffnen über `file://` erfolgen keine CORS- oder Service-Worker-Fehler. |

---

## 3. State-Schema (`STORAGE_KEY`)

```json
{
  "tkd": {
    "hyongs": { "<hyongId>": { "variations": { "<variation>": false } } },
    "combos": { "<comboName>": false },
    "sparring": { "<sparringKey>": false },
    "basics": { "<basicName>": false },
    "note": ""
  },
  "wc": {
    "forms": { "<formId>": { "variations": { "<variation>": false } } },
    "grundlagen": { "<itemTitle>": false },
    "armhand": { "<itemTitle>": false },
    "beine": { "<itemTitle>": false },
    "weitere": { "<itemTitle>": false },
    "weapon": { "<itemTitle>": false },
    "note": ""
  },
  "other": {
    "kraft": { "<itemTitle>": false },
    "boxen": { "<itemTitle>": false },
    "sonstiges": { "<itemTitle>": false },
    "kickboxen": { "<itemTitle>": false },
    "animals": { "<itemTitle>": false },
    "note": ""
  }
}
```

---

## 4. Akzeptanzkriterien
- [ ] Bei leerem oder ungültigem JSON in `localStorage` startet die App sauber mit Initialzustand ohne JavaScript-Fehler.
- [ ] Befindet sich `'Klimmzüge (optional)': true` oder `'Pistol Squat': true` in `STORAGE_KEY`, wird beim Laden automatisch `'Klimmzüge': true` bzw. `'Kniebeuge': true` aktiviert und der veraltete Schlüssel entfernt.
- [ ] Timer-Einstellungen bleiben nach einem globalen `#resetAllBtn` erhalten.
- [ ] Öffnen von `index.html` über `file://` erzeugt keine ungefangenen Fehler durch Manifest oder Service Worker.

---

## 5. Bekannte Ist-Details / Quirks
- **Fehlende PWA-Dateien im Repository:** Sowohl `index.html` (`manifest.json`) als auch `app.js` (`sw.js`) enthalten bedingte PWA-Hooks und `icons/` enthält `icon-192.png`, `icon-512.png` und `icon-512-maskable.png`, jedoch sind `manifest.json` und `sw.js` aktuell **nicht** im Repository vorhanden (404 / `console.warn` bei HTTP-Auslieferung).
- **Ungenutzte `note`-Felder:** `state.{tkd,wc,other}.note` sind Teil des Schemas und werden in `Training` gerendert sowie kopiert, können aktuell aber über kein UI-Feld bearbeitet werden.
- **Kein JSON-Backup:** Es existiert kein JSON-Import/Export; Export erfolgt nur als Klartext über `#train-copyBtn`.
