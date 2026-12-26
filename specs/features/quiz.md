# Feature-Spec: Wissens-Quiz

- **Bereichs-Präfix:** `REQ-QUIZ`
- **Primäre Dateien:** [index.html](../../index.html), [quiz.js](../../quiz.js), [app.js](../../app.js), [style.css](../../style.css)

---

## 1. Zweck & Scope
Bietet in `#view-quiz` ein Multiple-Choice-Wissensquiz mit 10 zufälligen, eindeutigen Fragen pro Durchlauf aus 4 festen Disziplin-Fragenbanken. Die statischen Fragen liegen vollständig in [quiz.js](../../quiz.js) (`window.QUIZ_BANKS`), die Laufzeitlogik in [app.js](../../app.js).

---

## 2. Funktionale Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-QUIZ-01` | **4 Disziplin-Fragenbanken (`window.QUIZ_BANKS`):** `quiz.js` exportiert 4 statische Fragenbanken mit insgesamt 700 Fragen (Schema `{ type: "mcq" \| "cloze", q: string, options: [string, string, string, string], a: 0\|1\|2\|3 }`): `tkd` (200: 100 MCQ + 100 Cloze), `wc` (200: 100 MCQ + 100 Cloze), `ma` (200: 100 MCQ + 100 Cloze) und `kraft` (100: 50 MCQ + 50 Cloze). |
| `REQ-QUIZ-02` | **Disziplin-Auswahl & Start-Freigabe:** Im Setup-Screen (`#quiz-setup`) wählt der Nutzer eine Disziplin über `#quiz-pick-tkd`, `#quiz-pick-wc`, `#quiz-pick-ma` oder `#quiz-pick-kraft`. Die aktive Auswahl wird mit `.primary` markiert und in `#quiz-modePill` angezeigt. `#quiz-start` wird erst aktiviert, wenn die gewählte Bank mindestens `10` Fragen enthält. |
| `REQ-QUIZ-03` | **10 eindeutige Zufallsfragen pro Durchlauf:** `pickUniqueQuestions(bank, 10)` mischt eine Kopie der Bank per Fisher-Yates-Shuffle (`Math.random()`) und zieht bis zu 10 Fragen ohne doppelten getrimmten Fragetext (`q`). Sowohl `mcq`- als auch `cloze`-Fragen werden einheitlich als 4 Antwort-Buttons (`A)`–`D)`) in der definierten Reihenfolge dargestellt. |
| `REQ-QUIZ-04` | **Sofort-Feedback & Antwort-Sperre:** Beim Klick auf eine Option (`.quizOpt`) prüft `quizAnswer(i)` exakt gegen `qobj.a`, sperrt alle 4 Optionen (`disabled`), markiert die richtige Antwort mit `.correct` und eine falsche Auswahl mit `.wrong`. Bei richtiger Antwort steigt `score` um `1` (`#quiz-feedback`: `✅ Korrekt`), bei falscher Antwort zeigt `#quiz-feedback` `❌ Falsch – richtig ist <A-D>`. Danach wird `#quiz-next` aktiviert. |
| `REQ-QUIZ-05` | **Ergebnis-Auswertung & Neustart:** Nach der 10. Frage zeigt `#quiz-result` in `#quiz-resultText` `Du hast <score> / 10 Punkte erreicht.` plus gestaffeltes Feedback (`=== 10`, `>= 8`, `>= 5`, `< 5`). `#quiz-again` startet sofort einen neuen 10-Fragen-Durchlauf in derselben Disziplin; `#quiz-restart` (`↺ Neu`) setzt inkl. Disziplin-Auswahl zurück auf `#quiz-setup`. |
| `REQ-QUIZ-06` | **Flüchtiger In-Memory-Zustand:** `quizState` wird ausschließlich im Speicher gehalten (kein `localStorage`). Ein Wechsel zu anderen App-Views und zurück erhält ein laufendes Quiz; der globale Header-Reset (`#resetAllBtn`) setzt das Quiz **nicht** zurück. |

---

## 3. Daten-Invarianten (`quiz.js`) & DOM-IDs
- **Skript-Ladereihenfolge:** `quiz.js` muss in [index.html](../../index.html) **vor** `app.js` geladen werden (`data.js` → `quiz.js` → `app.js`).
- **Fragen-Invarianten:** Jede Frage besitzt genau 4 nicht-identische Optionen, nicht-leeres `q`, eindeutiges `q` innerhalb ihrer Bank und `a ∈ {0, 1, 2, 3}`.
- **DOM-IDs:** `#view-quiz`, `#quiz-modePill`, `#quiz-progressPill`, `#quiz-scorePill`, `#quiz-restart`, `#quiz-setup`, `#quiz-pick-tkd`, `#quiz-pick-wc`, `#quiz-pick-ma`, `#quiz-pick-kraft`, `#quiz-start`, `#quiz-play`, `#quiz-question`, `#quiz-options`, `#quiz-next`, `#quiz-feedback`, `#quiz-result`, `#quiz-resultText`, `#quiz-again`

---

## 4. Akzeptanzkriterien
- [ ] Vor Auswahl einer Disziplin ist `#quiz-start` deaktiviert.
- [ ] Nach Wahl einer der 4 Disziplinen und Klick auf `Start Quiz` werden nacheinander 10 Fragen mit je 4 Antwort-Buttons (`A)`–`D)`) gestellt, ohne dass ein exakter Fragetext doppelt vorkommt.
- [ ] Mehrfachklick auf Optionen nach Beantwortung verändert den Punktestand nicht.
- [ ] Nach der 10. Frage erscheint der Ergebnis-Screen mit korrektem Punktestand und passender Feedback-Stufe.
- [ ] `Nochmal spielen` startet direkt eine neue Runde derselben Disziplin; `↺ Neu` kehrt zur Disziplin-Auswahl zurück.

---

## 5. Bekannte Ist-Details / Quirks
- **Fortschritts-Pill auf Ergebnisseite:** Nach der 10. Frage inkrementiert `quizNext()` `quizState.idx` auf `10`, wodurch `quizUpdateMeta()` auf dem Ergebnisbildschirm `Frage 11 / 10` anzeigt.
- **Konzept-Überschneidungen pro Lauf:** Da `TKD` und `WC` teilweise mehrere umformulierte Varianten derselben Grundlage (sowie MCQ- und Cloze-Paare) enthalten und nur nach exaktem `q`-String dedupliziert wird, kann derselbe Fakt in einer Runde mehrfach in anderer Formulierung erscheinen.
- **Fester Nenner `/ 10`:** Fortschritts- und Ergebnistext kodieren `/ 10` fest statt `quizState.questions.length`.
- **Nicht implementiert:** Keine Highscores/Statistiken, keine Streaks, keine Spaced-Repetition, keine Erklärtexte/Hinweise, keine Glossar-Verlinkung aus Fragen heraus, keine Quiz-spezifischen Tastenkürzel.
