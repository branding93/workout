# Feature-Spec: Persistenz, Migrationen & Offline-Betrieb

- **Bereichs-Präfix:** `REQ-PER`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt, welche Daten dauerhaft gespeichert werden, wie Resets abgegrenzt sind und wie sich die App beim Aktualisieren oder lokalen Öffnen verhält. Technische Speicher-Keys, JSON-Schemas und PWA-Hooks stehen in **Teil 2**.

## 1. Zweck & Nutzen
Stellt sicher, dass geplante Trainings, Abhak-Fortschritte, Timer-Einstellungen, persönliche Eigeneinschätzungen und optionale Sync-Einstellungen zuverlässig auf dem Gerät erhalten bleiben, bei App-Updates nicht verloren gehen und auch komplett lokal ohne Server fehlerfrei funktionieren.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-PER-01` | **Getrennte lokale Speicherbereiche:** Die App speichert fünf fachlich getrennte Bereiche dauerhaft auf dem Gerät: (1) den aktuellen Trainingsplan, (2) den Abhak-Fortschritt der aktiven Trainingssession, (3) die Timer-Konfiguration, (4) die persönlichen Eigeneinschätzungen (`0–4`) pro Übung sowie (5) die optionale Cloud-Sync-Konfiguration inkl. lokalem Zugangs-Token. |
| `REQ-PER-02` | **Ausfallsicheres Laden bei fehlerhaften Daten:** Sind noch keine Daten vorhanden oder sind gespeicherte Daten beschädigt bzw. unvollständig, startet die App sauber mit gültigen Standardwerten, ergänzt neue Übungen/Variationen automatisch und stürzt nicht ab. |
| `REQ-PER-03` | **Verlustfreie Übernahme umbenannter Übungen:** Werden Übungen im Zuge von App-Updates umbenannt oder zusammengeführt, bleiben vorhandene Trainingsauswahlen und Eigeneinschätzungen automatisch erhalten (aktuell: *Klimmzüge (optional)* → *Klimmzüge* sowie *Pistol Squat* → *Kniebeuge*). |
| `REQ-PER-04` | **Automatische Bereinigung veralteter Abhak-Einträge:** Wird eine Übung aus dem Trainingsplan entfernt, wird ihr nicht mehr benötigter Abhak-Status beim nächsten Öffnen der Trainingsansicht automatisch bereinigt. |
| `REQ-PER-05` | **Klare Grenzen beim Zurücksetzen:** Ein globaler Reset des Trainingsplans löscht ausschließlich die Übungsauswahl und den aktuellen Abhak-Fortschritt; Timer-Einstellungen, persönliche Eigeneinschätzungen, Cloud-Sync-Konfiguration und ein laufendes Quiz bleiben unberührt. Das Zurücksetzen des Session-Fortschritts löscht nur die Häkchen der laufenden Session; ein Quiz-Neustart betrifft nur das Quiz. |
| `REQ-PER-06` | **Fehlerfreier Betrieb beim lokalen Öffnen:** Die App funktioniert vollständig ohne Webserver oder Internetverbindung. Optionale Web-App-Erweiterungen (Installations-Manifest, Offline-Worker) greifen nur beim Betrieb über eine Web-Adresse und verursachen beim lokalen Öffnen als Datei keinerlei Fehler. |

## 3. Fachliche Akzeptanzkriterien
- [ ] **AK-1:** Wenn keine oder beschädigte Daten auf dem Gerät liegen, startet die App fehlerfrei im sauberen Ausgangszustand.
- [ ] **AK-2:** Wenn in älteren Speicherdaten noch *Klimmzüge (optional)* oder *Pistol Squat* aktiv waren, erscheinen nach dem Laden automatisch *Klimmzüge* bzw. *Kniebeuge* als aktiv.
- [ ] **AK-3:** Wenn ich den globalen Trainingsplan-Reset auslöse, bleiben Timer-Einstellungen, Eigeneinschätzungen und Cloud-Sync-Einstellungen unverändert erhalten.
- [ ] **AK-4:** Wenn ich die App lokal direkt aus dem Dateisystem öffne, arbeiten alle Kernfunktionen ohne Fehlermeldungen.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien & `localStorage`-Keys
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [data.js](../../data.js)
- **5 feste `localStorage`-Schlüssel** (alle defensiv in `try/catch` gekapselt; Umbenennung nur mit explizitem Migrationsplan):
  1. `STORAGE_KEY = 'martial-repertoire-html-v1'` – Trainingsauswahl (`state`)
  2. `DONE_KEY = 'martial-repertoire-html-v1:done'` – Abhak-Status in `Training`
  3. `TIMER_KEY = 'martial-repertoire-html-v1:timer'` – Timer-Konfiguration
  4. `ASSESS_KEY = 'martial-repertoire-html-v1:assessments'` – Übungs-Eigeneinschätzungen (`0–4`)
  5. `GHSYNC_KEY = 'martial-repertoire-html-v1:ghsync'` – optionale lokale GitHub-Sync-Konfiguration inkl. PAT

## 5. State-Schema (`STORAGE_KEY`)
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

## 6. Technische Details, Migrationen & PWA-Hooks
- **Defensives Laden (`safeLoad()`):** Startet stets von `makeInitialState()`, parst `STORAGE_KEY` via `safeParseJSON()`, stellt sicher, dass alle `HYONGS` und `FORMS` sämtliche aktuellen Variationen als Booleans besitzen, und normalisiert flache Auswahl-Maps über `mergeBoolMap()` (Nicht-Booleans → `false`).
- **Übungs-Migrationen (`safeLoad()` & `normalizeAssessmentStore()`):**
  - `'Klimmzüge (optional)'` → `'Klimmzüge'` (veralteter Key wird entfernt)
  - `'Pistol Squat'` → `'Kniebeuge'` (veralteter Key wird entfernt)
- **Pruning (`ensureDoneKeys(keys)`):** Entfernt beim Rendern von `Training` automatisch alle Einträge aus `DONE_KEY`, die nicht mehr Teil der aktiven Auswahl sind, initialisiert fehlende Keys auf `false` und persistiert die bereinigte Map.
- **Reset-Grenzen:**
  - `#resetAllBtn` (`resetAll()`): setzt `STORAGE_KEY` auf `makeInitialState()` und `DONE_KEY` auf `{}`; belässt `TIMER_KEY`, `ASSESS_KEY`, `GHSYNC_KEY` und In-Memory-`quizState`.
  - `#train-resetDoneBtn`: setzt nur `DONE_KEY`-Einträge der aktiven Session zurück.
  - `#quiz-restart`: setzt nur `quizState` zurück.
- **`file://`-sichere PWA-Hooks:** [index.html](../../index.html) bindet `manifest.json` und [app.js](../../app.js) registriert `sw.js` ausschließlich bei `location.protocol === 'http:' || location.protocol === 'https:'`.

## 7. Bekannte technische Ist-Details / Quirks
- **Fehlende PWA-Dateien im Repository:** Sowohl [index.html](../../index.html) (`manifest.json`) als auch [app.js](../../app.js) (`sw.js`) enthalten bedingte PWA-Hooks und `icons/` enthält `icon-192.png`, `icon-512.png` und `icon-512-maskable.png`, jedoch sind `manifest.json` und `sw.js` aktuell **nicht** im Repository vorhanden (404 / `console.warn` bei HTTP-Auslieferung).
- **Ungenutzte `note`-Felder:** `state.{tkd,wc,other}.note` sind Teil des Schemas und werden in `Training` gerendert sowie kopiert, können aktuell aber über kein UI-Feld bearbeitet werden.
- **Kein JSON-Backup:** Es existiert kein JSON-Import/Export; Export erfolgt nur als Klartext über `#train-copyBtn`.
