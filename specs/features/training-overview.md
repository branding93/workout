# Feature-Spec: Training (Session-Übersicht)

- **Bereichs-Präfix:** `REQ-TRN`
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [style.css](../../style.css)

---

## 1. Zweck & Scope
Aggregiert alle aktiv geplanten Übungen aus Taekwondo, Wing Chun und Kraft in `#view-training` als abhakbare Session-Checkliste inkl. Fortschrittsbalken, Text-Export in die Zwischenablage und Motivationssprüchen.

---

## 2. Funktionale Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-TRN-01` | **Dynamische Session-Aggregation:** Beim Wechsel nach `#view-training` sammelt `collectTrainingItems()` alle aktiven Auswahlen aus `state.tkd`, `state.wc` und `state.other` (Hyongs/Formen inkl. ihrer aktiven Variationen) mit stabilen Schlüsseln (`TKD\|Hyong\|<id>`, `TKD\|Kombi\|<c>`, `TKD\|Ilbo\|<s>`, `TKD\|Basic\|<b>`, `WC\|Form\|<id>`, `WC\|Grund\|<k>`, `WC\|Arm\|<k>`, `WC\|Bein\|<k>`, `WC\|Weitere\|<k>`, `WC\|Weapon\|<k>`, `OTHER\|Kraft\|<k>`, `OTHER\|Boxen\|<k>`, `OTHER\|Sonstiges\|<k>`, `OTHER\|Kickboxen\|<k>`, `OTHER\|Animal\|<k>`). |
| `REQ-TRN-02` | **Gefilterte Darstellung & Leerzustand:** `#train-sections` rendert nur Disziplinen und Unterkategorien mit mindestens einem aktiven Eintrag als verschachtelte `sectionCard`s. Sind `0` Übungen aktiv, erscheint eine Hinweismeldung im Leerzustand. `#train-dateNow` zeigt das aktuelle Datum im Format `DD.MM.YYYY`. |
| `REQ-TRN-03` | **Persistente Abhak-Checkliste & Fortschritt:** Jede Trainingszeile besitzt eine `.doneCb`-Checkbox, deren Status über `DONE_KEY` (`martial-repertoire-html-v1:done`) persistiert wird. `ensureDoneKeys()` bereinigt veraltete Schlüssel nicht mehr ausgewählter Übungen. `#train-progressText` (`X / Y erledigt`) und `#train-progressBarFill` (`0–100%`) aktualisieren sich bei jeder Änderung live; erledigte Karten erhalten die Klasse `.done`. |
| `REQ-TRN-04` | **Fortschritt zurücksetzen (`#train-resetDoneBtn`):** Setzt alle aktuell gerenderten `.doneCb`-Checkboxen und deren Schlüssel in `DONE_KEY` auf `false`, aktualisiert den Fortschrittsbalken und zeigt den Toast `↺ Fortschritt zurückgesetzt` (die Übungsauswahl selbst bleibt erhalten). |
| `REQ-TRN-05` | **Trainingsplan kopieren (`#train-copyBtn`):** `copyTrainingText()` formatiert die aktuelle Session als deutschsprachigen Klartext und kopiert ihn via `navigator.clipboard.writeText` (mit `<textarea>` + `document.execCommand('copy')` Fallback). Rückmeldung per Toast (`📋 Training kopiert` bzw. `Kopieren nicht möglich`). |
| `REQ-TRN-06` | **Kontextabhängige Motivation:** `#train-motivationBtn` und `#train-newMotivationBtn` wählen per `pickTrainingMotivation()` einen zufälligen Spruch aus den Pools der aktuell aktiven Disziplinen (`TKD_MOTIVATION`, `WC_MOTIVATION`, `OTHER_MOTIVATION`; bei `0` ausgewählten Übungen aus allen drei Pools), zeigen ihn in `#train-motivationText` an und lösen einen Toast aus. |

---

## 3. Wichtige DOM-IDs & Persistenz
- **DOM-IDs:** `#view-training`, `#train-dateNow`, `#train-selectedCount`, `#train-copyBtn`, `#train-motivationBtn`, `#train-resetDoneBtn`, `#train-progressText`, `#train-progressBarFill`, `#train-sections`, `#train-motivationText`, `#train-newMotivationBtn`
- **Persistenz:** Erledigt-Status unter `DONE_KEY = 'martial-repertoire-html-v1:done'` (Details siehe [persistence.md](./persistence.md)).

---

## 4. Akzeptanzkriterien
- [ ] Aktivierte Übungen aus TKD, Wing Chun und Kraft erscheinen gruppiert in `#train-sections`; nicht ausgewählte Kategorien bleiben ausgeblendet.
- [ ] Abhaken einer Übung aktualisiert `#train-progressText` und `#train-progressBarFill` sofort und bleibt nach Seiten-Reload erhalten.
- [ ] Wird eine zuvor abgehakte Übung auf der Planungsseite abgewählt, verschwindet sie aus `Training` und ihr veralteter Key wird beim nächsten Rendern aus `DONE_KEY` entfernt.
- [ ] Klick auf `⎘ Kopieren` überträgt eine lesbare Zusammenfassung der aktiven Übungen in die Zwischenablage.
- [ ] Klick auf `💪 Motivation` / `Neue Motivation` zeigt einen Spruch aus den aktiven Disziplin-Pools.

---

## 5. Bekannte Ist-Details / Quirks
- **`#train-resetDoneBtn` und `.done`-Styling:** Beim Zurücksetzen des Fortschritts werden alle Checkboxen abgewählt und `DONE_KEY` auf `false` gesetzt, die CSS-Klasse `.done` auf den sichtbaren `.summaryBox.trainingItem`-Elementen wird jedoch erst beim nächsten `renderTraining()` entfernt.
- **Persistierte Notizen:** `renderTraining()` und `copyTrainingText()` berücksichtigen vorhandene `state.{tkd,wc,other}.note`-Strings, obwohl aktuell keine UI-Eingabefelder zum Bearbeiten von Notizen existieren.
