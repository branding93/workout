# Martial Repertoire – Requirements Baseline

> **Single Source of Truth** für das fachliche Verhalten („Was“) der Anwendung.
> Technische Leitplanken, Dateien und Invarianten („Wie“) stehen in [ARCHITECTURE.md](../ARCHITECTURE.md).
> Verbindliche Arbeitsregeln für Mensch & KI stehen in [AGENTS.md](../AGENTS.md).

---

## 1. Produktüberblick

**Martial Repertoire** ist eine deutschsprachige, clientseitige Web-App (Vanilla HTML/CSS/JS, ohne Build-Step und ohne Frameworks) zur Planung, Durchführung und Wissenskontrolle im Kampfsport- und Ergänzungstraining (**Taekwondo**, **Wing Chun**, **Kraft / Ergänzungstraining**).

### Nicht-funktionale Anforderungen (NFR)
| ID | Anforderung |
| --- | --- |
| `REQ-NFR-01` | **Framework-frei & Build-frei:** Die App läuft direkt aus statischen Dateien (`index.html`, `style.css`, `data.js`, `quiz.js`, `app.js`) ohne Transpiler, Bundler oder externe Laufzeit-Abhängigkeiten. |
| `REQ-NFR-02` | **Lokal & `file://`-kompatibel:** Alle Kernfunktionen arbeiten ohne Backend. `manifest.json`-Einbindung und Service-Worker-Registrierung laufen ausschließlich unter `http:`/`https:`, sodass das Öffnen über `file://` fehlerfrei bleibt. |
| `REQ-NFR-03` | **Responsive & Mobile-First:** Nutzbar auf Desktop (ab 901 px mit linker Nav-Rail) und Mobilgeräten (bis 900 px mit fixierter Bottom-Tab-Bar inkl. Safe-Area-Padding). |
| `REQ-NFR-04` | **Barrierefreiheit & Motion:** Semantische ARIA-Attribute (`aria-current`, `aria-selected`, `aria-expanded`, `aria-live`, `role="dialog"`), `Esc`-Bedienbarkeit für Popups/Menüs und Berücksichtigung von `prefers-reduced-motion`. |
| `REQ-NFR-05` | **Abwärtskompatible Persistenz:** Änderungen an Übungsnamen oder State-Strukturen dürfen bestehende `localStorage`-Daten nicht beschädigen (defensives Parsing + Migrationen in `safeLoad()`). |

---

## 2. Feature-Spezifikationen (Baseline)

| Bereich | Präfix | Spezifikation | Kurzbeschreibung |
| --- | --- | --- | --- |
| Navigation & UI-Shell | `REQ-NAV` | [navigation-ui.md](./features/navigation-ui.md) | 6 Views, Themes, Nav-Rail / Bottom-Bar, Dropdown-Menü, Swipe/Wheel, KPIs, Global Reset, Toast |
| Taekwondo (Planung) | `REQ-TKD` | [tkd-training.md](./features/tkd-training.md) | Hyongs mit Variationen, Kombos, Einschrittkampf-Gruppen, Basics, Glossar-Tab |
| Wing Chun (Planung) | `REQ-WC` | [wing-chun.md](./features/wing-chun.md) | Formen mit Variationen, Grundlagen, Schutztechniken, Beine, Weiteres, Weapon Self Defence |
| Kraft & Ergänzung | `REQ-OTH` | [kraft-other.md](./features/kraft-other.md) | Gruppiertes Krafttraining, Boxen/Drills, Sonstiges, Kickboxen-Flows, Animal Movements |
| Training-Übersicht | `REQ-TRN` | [training-overview.md](./features/training-overview.md) | Aktive Session-Liste, Abhak-Checkliste, Fortschrittsbalken, Clipboard-Export, Motivation |
| Glossar-Popup & Medien | `REQ-GLO` | [glossary-audio.md](./features/glossary-audio.md) | Fachbegriff-Modal, Normalisierung/Lookup, 6 Accordion-Felder, Bilder & MP3-Audio |
| Eigeneinschätzung & GitHub-Sync | `REQ-ASSESS` | [self-assessment.md](./features/self-assessment.md) | 4-Segment-Ring (Stufen 0–4) in Planungs-Ansichten, Popup-Accordion, GitHub Contents API Sync (`data/assessments.json`) |
| Intervall-Timer | `REQ-TMR` | [timer.md](./features/timer.md) | Work/Pause/Intervalle, SVG-Ring, Signal- & Text-Audio-Modus, Shadowboxing-Silhouette |
| Wissens-Quiz | `REQ-QUIZ` | [quiz.md](./features/quiz.md) | 4 Disziplinen (700 Fragen), 10 eindeutige Zufallsfragen, Sofort-Feedback & Auswertung |
| Persistenz & PWA-Status | `REQ-PER` | [persistence.md](./features/persistence.md) | `localStorage`-Keys, State-Schema, Pruning, Migrationen, Reset-Grenzen, PWA-Stand |

---

## 3. ID-Konvention & Change-Workflow

- **Requirement-IDs** folgen dem Schema `REQ-<BEREICH>-<NN>` (z. B. `REQ-QUIZ-04`). Bestehende IDs werden nicht neu nummeriert; entfallene Anforderungen werden als `[ENTFERNT]` markiert.
- **Neue Features & Verhaltensänderungen** beginnen immer mit einer Change-Spec auf Basis von [changes/TEMPLATE.md](./changes/TEMPLATE.md) (oder einem gezielten Entwurf in der jeweiligen Datei unter `specs/features/`), der vor Code-Änderungen abgestimmt wird.
- Nach Abschluss der Implementierung werden neue/geänderte Anforderungen in `specs/features/*.md` überführt und die Change-Spec als abgeschlossen markiert oder archiviert.

---

## 4. Dokumentierte Ist-Lücken / Bekannte Quirks (Stand Baseline)

Die folgenden Punkte sind **aktuelles Ist-Verhalten im Code** und hier bewusst dokumentiert, damit sie nicht versehentlich übersehen oder stillschweigend umgebaut werden. Änderungen daran erfolgen regulär über eine Change-Spec oder einen gezielten Bugfix:

1. **PWA-Dateien fehlen im Repo:** `index.html` verlinkt `manifest.json` und `app.js` registriert `sw.js` (beide nur bei `http:`/`https:`), jedoch existieren weder `manifest.json` noch `sw.js` aktuell im Repository (siehe [persistence.md](./features/persistence.md)).
2. **Quiz-Fortschrittsanzeige auf Ergebnisseite:** Nach der 10. Frage zeigt `#quiz-progressPill` auf dem Ergebnisbildschirm `Frage 11 / 10` (siehe [quiz.md](./features/quiz.md)).
3. **Training-Reset entfernt `.done`-Klasse erst beim Re-Render:** `#train-resetDoneBtn` setzt Checkboxen und `DONE_KEY` zurück, entfernt aber `.done` nicht sofort von den sichtbaren `.summaryBox`-Elementen (siehe [training-overview.md](./features/training-overview.md)).
4. **Shadowed `tkdRenderGlossar` in TKD Basics:** Klick auf `Alle`/`Keine` in TKD Basics überschreibt `#tkd-glossarList` mit nicht-aufklappbaren Boxen statt `<details>`-Accordions (siehe [tkd-training.md](./features/tkd-training.md)).
5. **Ungenutzte `note`-Felder & `filter`-Parameter:** `state.{tkd,wc,other}.note` werden persistiert, gerendert und kopiert, haben aber aktuell keine Eingabefelder in der UI; Such-Filter-Parameter der Listen-Renderer sind aktuell nicht an Suchfelder gebunden (siehe [persistence.md](./features/persistence.md)).
6. **Shadowboxing-Marker Animation-Offset:** In `style.css` verschiebt `@keyframes shadowboxPulse` den Marker zusätzlich per `translateX(-50%)` trotz `margin-left: -14px` (siehe [timer.md](./features/timer.md)).
7. **Default-Ton-Label im HTML:** `#timer-volumeVal` startet im statischen HTML mit `25%\` (wird beim Laden durch `timerLoad()` überschrieben; siehe [timer.md](./features/timer.md)).
