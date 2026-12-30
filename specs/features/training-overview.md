# Feature-Spec: Training (Session-Übersicht)

- **Bereichs-Präfix:** `REQ-TRN`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt die Trainingsdurchführung mit Checkliste, Fortschritt, Export und Motivation ohne Implementierungsdetails. Technische Contracts, DOM-IDs und Schlüsselschemata stehen in **Teil 2**.

## 1. Zweck & Nutzen
Bündelt alle ausgewählten Übungen aus Taekwondo, Wing Chun und Kraft in einer übersichtlichen Session-Checkliste zum Abhaken während des Trainings – inklusive tagesaktuellem Datum, Fortschrittsbalken, Text-Export zum Teilen oder Notieren und passenden Motivationssprüchen.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-TRN-01` | **Dynamische Zusammenstellung der Session:** Beim Öffnen der Ansicht **Training** werden alle aktuell ausgewählten Übungen aus **TKD**, **Wing Chun** und **Kraft** (bei Hyongs und Formen inklusive der gewählten Variationen) automatisch und eindeutig zu einer Session zusammengeführt. |
| `REQ-TRN-02` | **Gefilterte Darstellung, Datum & Leerzustand:** Es werden ausschließlich Disziplinen und Unterkategorien angezeigt, die mindestens eine ausgewählte Übung enthalten. Sind keine Übungen geplant, erscheint ein freundlicher Leerzustand-Hinweis. Im Kopfbereich wird das aktuelle Tagesdatum im deutschen Format (`TT.MM.JJJJ`) angezeigt. |
| `REQ-TRN-03` | **Persistente Abhak-Checkliste & Fortschrittsanzeige:** Jede geplante Übung lässt sich während des Trainings abhaken; der Abhak-Status bleibt über ein Neuladen hinweg erhalten und kennzeichnet erledigte Einträge visuell. Fortschrittstext (*„X / Y erledigt“*) und Fortschrittsbalken (`0–100 %`) aktualisieren sich sofort. Übungen, die wieder aus der Planung entfernt wurden, werden automatisch aus dem gespeicherten Erledigt-Status bereinigt. |
| `REQ-TRN-04` | **Fortschritt zurücksetzen:** Eine Aktion setzt ausschließlich den Abhak-Fortschritt der aktuellen Session auf unerledigt zurück, aktualisiert den Fortschrittsbalken und meldet *„↺ Fortschritt zurückgesetzt“*. Die geplante Übungsauswahl selbst bleibt vollständig erhalten. |
| `REQ-TRN-05` | **Trainingsplan kopieren:** Eine Export-Aktion formatiert die aktuelle Session als gut lesbaren deutschsprachigen Klartext, kopiert ihn in die Zwischenablage und bestätigt dies mit *„📋 Training kopiert“* (bzw. *„Kopieren nicht möglich“* im Fehlerfall). |
| `REQ-TRN-06` | **Kontextabhängige Motivation:** Auf Knopfdruck erscheint ein zufälliger Motivationsspruch passend zu den aktuell geplanten Disziplinen (sind keine Übungen geplant, wird aus allen drei Disziplin-Pools gewählt) inklusive kurzer Status-Einblendung. |

## 3. Fachliche Akzeptanzkriterien
- [ ] **AK-1:** Wenn ich Übungen in TKD, Wing Chun oder Kraft auswähle und zu **Training** wechsle, erscheinen ausschließlich die ausgewählten Disziplinen und Unterkategorien gruppiert in der Checkliste.
- [ ] **AK-2:** Wenn ich eine Übung abhake, aktualisieren sich Fortschrittszähler und Fortschrittsbalken sofort und der Zustand bleibt nach dem Neuladen der App erhalten.
- [ ] **AK-3:** Wenn ich eine bereits abgehakte Übung in der Planung wieder abwähle, verschwindet sie aus **Training** und ihr alter Abhak-Status wird bereinigt.
- [ ] **AK-4:** Wenn ich auf *Kopieren* tippe, befindet sich eine lesbare Text-Zusammenfassung meines aktuellen Trainingsplans in der Zwischenablage.
- [ ] **AK-5:** Wenn ich *Motivation* bzw. *Neue Motivation* auslöse, wird ein passender Spruch zu meinen aktiv geplanten Disziplinen angezeigt.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien & Zuständigkeiten
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [style.css](../../style.css)
- **Datenquellen (`data.js`):** `TKD_MOTIVATION`, `WC_MOTIVATION`, `OTHER_MOTIVATION`

## 5. Stabile DOM-IDs & UI-Hooks
- **View & Meta:** `#view-training`, `#train-dateNow` (`DD.MM.YYYY`), `#train-selectedCount`
- **Aktionen:** `#train-copyBtn`, `#train-motivationBtn`, `#train-resetDoneBtn`, `#train-newMotivationBtn`
- **Fortschritt & Inhalt:** `#train-progressText`, `#train-progressBarFill`, `#train-sections` (verschachtelte `.sectionCard`s, `.summaryBox.trainingItem`, `.doneCb`, Klasse `.done`), `#train-motivationText`

## 6. Technische Details & Persistenz
- **Aggregation & Schlüsselschema (`collectTrainingItems()`):** Erzeugt stabile Item-Schlüssel aus `state.tkd`, `state.wc`, `state.other`:
  - `TKD|Hyong|<id>`, `TKD|Kombi|<c>`, `TKD|Ilbo|<s>`, `TKD|Basic|<b>`
  - `WC|Form|<id>`, `WC|Grund|<k>`, `WC|Arm|<k>`, `WC|Bein|<k>`, `WC|Weitere|<k>`, `WC|Weapon|<k>`
  - `OTHER|Kraft|<k>`, `OTHER|Boxen|<k>`, `OTHER|Sonstiges|<k>`, `OTHER|Kickboxen|<k>`, `OTHER|Animal|<k>`
- **Erledigt-Persistenz:** `DONE_KEY = 'martial-repertoire-html-v1:done'` (Details siehe [persistence.md](./persistence.md)). `ensureDoneKeys()` entfernt veraltete Schlüssel nicht mehr gewählter Übungen beim Rendern.
- **Clipboard-Export (`copyTrainingText()`):** Nutzt primär `navigator.clipboard.writeText()` mit `<textarea>` + `document.execCommand('copy')` Fallback.
- **Motivation (`pickTrainingMotivation()`):** Wählt zufällig aus den aktiven Pools (`TKD_MOTIVATION`, `WC_MOTIVATION`, `OTHER_MOTIVATION`; bei `0` aktiven Übungen aus allen drei).

## 7. Bekannte technische Ist-Details / Quirks
- **`#train-resetDoneBtn` und `.done`-Styling:** Beim Zurücksetzen des Fortschritts werden alle `.doneCb`-Checkboxen abgewählt und `DONE_KEY` auf `false` gesetzt; die CSS-Klasse `.done` auf den sichtbaren `.summaryBox.trainingItem`-Elementen wird jedoch erst beim nächsten `renderTraining()` entfernt.
- **Persistierte Notizen:** `renderTraining()` und `copyTrainingText()` berücksichtigen vorhandene `state.{tkd,wc,other}.note`-Strings, obwohl aktuell keine UI-Eingabefelder zum Bearbeiten von Notizen existieren.
