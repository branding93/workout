# Feature-Spec: Wissens-Quiz

- **Bereichs-Präfix:** `REQ-QUIZ`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt Spielablauf, Fragenumfang, Bewertung und Rückmeldungen des Wissens-Quiz ohne Implementierungsdetails. Technische Contracts, Daten-Invarianten und DOM-IDs stehen in **Teil 2**.

## 1. Zweck & Nutzen
Ermöglicht spielerisches Überprüfen und Festigen von Kampfsport- und Trainingswissen in kompakten 10-Fragen-Runden aus vier wählbaren Themengebieten mit direktem Feedback nach jeder Antwort.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-QUIZ-01` | **Vier feste Themen-Fragenbanken (700 Fragen gesamt):** Das Quiz umfasst vier eigenständige Disziplinen mit insgesamt 700 Fragen aus klassischen Wissensfragen und Lückentext-Aufgaben: **Taekwondo** (200 Fragen: 100 Wissensfragen + 100 Lückentexte), **Wing Chun** (200 Fragen: 100 + 100), **Martial Arts allgemein** (200 Fragen: 100 + 100) und **Krafttraining** (100 Fragen: 50 + 50). Jede Frage bietet genau vier eindeutig voneinander unterscheidbare Antwortmöglichkeiten. |
| `REQ-QUIZ-02` | **Disziplin-Auswahl vor dem Start:** Auf der Startseite des Quiz wählt der Nutzer zuerst eine der vier Disziplinen aus. Die gewählte Disziplin wird visuell hervorgehoben und in der Statusleiste angezeigt. Erst nach einer gültigen Auswahl (mit mindestens `10` verfügbaren Fragen) lässt sich das Quiz starten. |
| `REQ-QUIZ-03` | **Zehn eindeutige Zufallsfragen pro Runde:** Jeder Durchlauf zieht zufällig bis zu 10 Fragen aus der gewählten Disziplin, ohne dass derselbe Fragetext in einer Runde doppelt vorkommt. Sowohl Wissensfragen als auch Lückentext-Fragen werden einheitlich mit vier Antwort-Buttons (`A)` bis `D)`) dargestellt. |
| `REQ-QUIZ-04` | **Sofort-Feedback & Schutz vor Mehrfachwertung:** Nach Auswahl einer Antwort werden alle vier Antwort-Buttons sofort gesperrt, die richtige Antwort grün markiert und eine falsche Auswahl rot hervorgehoben. Bei richtiger Antwort steigt der Punktestand um `1` (*„✅ Korrekt“*), bei falscher Antwort wird der korrekte Buchstabe angezeigt (*„❌ Falsch – richtig ist <A–D>“*). Erst danach lässt sich die nächste Frage öffnen. |
| `REQ-QUIZ-05` | **Ergebnis-Auswertung & Neustart:** Nach der 10. Frage erscheint eine Auswertung mit erreichter Punktzahl (*„Du hast X / 10 Punkte erreicht.“*) und gestaffeltem Feedback (`10`, `8–9`, `5–7`, `< 5` Punkte). Von dort kann der Nutzer sofort eine neue 10-Fragen-Runde in derselben Disziplin starten (*Nochmal spielen*) oder komplett zur Disziplin-Auswahl zurückkehren (*↺ Neu*). |
| `REQ-QUIZ-06` | **Sitzungsbezogener Zustand:** Der Fortschritt einer laufenden Quiz-Runde bleibt beim Wechseln in andere App-Bereiche und auch bei einem globalen Reset des Trainingsplans erhalten, wird aber nicht dauerhaft über ein Neuladen der App hinweg gespeichert. |

## 3. Fachliche Akzeptanzkriterien
- [ ] **AK-1:** Wenn ich das Quiz öffne und noch keine Disziplin gewählt habe, ist *Start Quiz* deaktiviert.
- [ ] **AK-2:** Wenn ich eine der vier Disziplinen wähle und das Quiz starte, erscheinen nacheinander 10 Fragen mit je vier Antwort-Buttons (`A)`–`D)`), ohne dass ein Fragetext doppelt vorkommt.
- [ ] **AK-3:** Wenn ich nach dem Beantworten einer Frage erneut auf Antwort-Buttons tippe, verändert sich mein Punktestand nicht.
- [ ] **AK-4:** Wenn ich die 10. Frage beendet habe, erscheint der Ergebnisbildschirm mit korrekter Punktzahl und passender Feedback-Stufe.
- [ ] **AK-5:** Wenn ich *Nochmal spielen* wähle, startet direkt eine neue Runde derselben Disziplin; wähle ich *↺ Neu*, kehre ich zur Disziplin-Auswahl zurück.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien & Daten-Invarianten (`quiz.js`)
- **Primäre Dateien:** [index.html](../../index.html), [quiz.js](../../quiz.js), [app.js](../../app.js), [style.css](../../style.css)
- **Skript-Ladereihenfolge (zwingend):** `data.js` → `quiz.js` → `app.js` in [index.html](../../index.html).
- **Fragenbanken (`window.QUIZ_BANKS`):** Keys `tkd` (200), `wc` (200), `ma` (200), `kraft` (100). Schema je Eintrag:
  `{ type: "mcq" | "cloze", q: string, options: [string, string, string, string], a: 0 | 1 | 2 | 3 }`
- **CI-geprüfte Invarianten (`.github/workflows/spec-check.yml`):** Mindestens 10 Fragen pro Bank, nicht-leeres und innerhalb der Bank eindeutiges getrimmtes `q`, exakt 4 paarweise verschiedene Optionen, `a ∈ {0, 1, 2, 3}`.

## 5. Stabile DOM-IDs & UI-Hooks
- **Container & Meta:** `#view-quiz`, `#quiz-modePill`, `#quiz-progressPill`, `#quiz-scorePill`, `#quiz-restart`
- **Setup-Screen:** `#quiz-setup`, `#quiz-pick-tkd`, `#quiz-pick-wc`, `#quiz-pick-ma`, `#quiz-pick-kraft` (aktiv: `.primary`), `#quiz-start`
- **Spiel- & Ergebnis-Screen:** `#quiz-play`, `#quiz-question`, `#quiz-options` (`.quizOpt`, `.correct`, `.wrong`, `disabled`), `#quiz-next`, `#quiz-feedback`, `#quiz-result`, `#quiz-resultText`, `#quiz-again`

## 6. Technische Details & Laufzeitlogik
- **Zufallsziehung:** `pickUniqueQuestions(bank, 10)` mischt eine Kopie der Bank per Fisher-Yates-Shuffle (`Math.random()`) und dedupliziert nach getrimmtem Fragetext `q`.
- **Antwort-Prüfung:** `quizAnswer(i)` vergleicht gegen `qobj.a`, sperrt alle `.quizOpt`, setzt `.correct`/`.wrong` und aktiviert `#quiz-next`.
- **Zustand:** `quizState` liegt ausschließlich In-Memory (kein `localStorage`-Key; unberührt von `#resetAllBtn`).

## 7. Bekannte technische Ist-Details / Quirks
- **Fortschritts-Pill auf Ergebnisseite:** Nach der 10. Frage inkrementiert `quizNext()` `quizState.idx` auf `10`, wodurch `quizUpdateMeta()` auf dem Ergebnisbildschirm `Frage 11 / 10` anzeigt.
- **Konzept-Überschneidungen pro Lauf:** Da `tkd` und `wc` teilweise umformulierte Varianten derselben Grundlage (sowie MCQ- und Cloze-Paare) enthalten und nur nach exaktem `q`-String dedupliziert wird, kann derselbe Fakt in einer Runde mehrfach in anderer Formulierung erscheinen.
- **Fester Nenner `/ 10`:** Fortschritts- und Ergebnistext kodieren `/ 10` fest statt `quizState.questions.length`.
- **Nicht implementiert:** Keine Highscores/Statistiken, keine Streaks, keine Spaced-Repetition, keine Erklärtexte/Hinweise, keine Glossar-Verlinkung aus Fragen heraus, keine Quiz-spezifischen Tastenkürzel.
