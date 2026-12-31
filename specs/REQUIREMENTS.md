# Martial Repertoire – Requirements Baseline

> **Single Source of Truth** für das fachliche Verhalten (**Was & Warum**) sowie die dazugehörigen Feature-Contracts (**Wie**).
> Jede Datei unter `specs/features/*.md` folgt dem **Zwei-Zonen-Prinzip**:
> - **Teil 1 – Fachliche Spezifikation (Produkt-Doku):** Nutzerwert, Geschäftsregeln (`REQ-*`) und Akzeptanzkriterien in Domänensprache – frei von Code- und DOM-Details.
> - **Teil 2 – Technischer Contract:** Stabile DOM-IDs, Datenstrukturen, Persistenz-Keys, API-/Asset-Verträge und technische Ist-Details.
>
> Übergreifende Architektur & Leitplanken stehen in [ARCHITECTURE.md](../ARCHITECTURE.md); verbindliche Arbeitsregeln für Mensch & KI in [AGENTS.md](../AGENTS.md).

---

## 1. Produktüberblick

**Martial Repertoire** ist eine deutschsprachige Web-App zur Planung, Durchführung, Selbsteinschätzung und Wissenskontrolle im Kampfsport- und Ergänzungstraining (**Taekwondo**, **Wing Chun**, **Kraft / Ergänzungstraining**).

### Übergreifende Qualitäts- & Architektur-Anforderungen (NFR)
| ID | Anforderung |
| --- | --- |
| `REQ-NFR-01` | **Framework-frei & Build-frei:** Die App läuft direkt aus statischen Dateien ohne Transpiler, Bundler oder externe Laufzeit-Abhängigkeiten (Details siehe [ARCHITECTURE.md](../ARCHITECTURE.md)). |
| `REQ-NFR-02` | **Lokal & Offline-fähig:** Alle Kernfunktionen arbeiten ohne Backend und funktionieren auch beim direkten Öffnen über `file://` fehlerfrei. |
| `REQ-NFR-03` | **Responsive & Mobile-First:** Komfortabel nutzbar auf Desktop (seitliche Navigation) und Mobilgeräten (fixierte untere Tab-Leiste ohne verdeckten Inhalt). |
| `REQ-NFR-04` | **Barrierefreiheit & reduzierte Bewegung:** Semantische Zugänglichkeit (Screenreader-Status, Dialog-Rollen), Tastatur-Schließen per `Escape` und Berücksichtigung reduzierter Bewegungsanimationen. |
| `REQ-NFR-05` | **Abwärtskompatible Datenhaltung:** App-Updates (z. B. umbenannte Übungen oder erweiterte Strukturen) dürfen bestehende lokale Nutzerdaten nicht beschädigen oder verlieren. |

---

## 2. Feature-Spezifikationen (Baseline)

| Bereich | Präfix | Spezifikation | Fachlicher Überblick (Teil 1) & Contract (Teil 2) |
| --- | --- | --- | --- |
| Navigation & UI-Shell | `REQ-NAV` | [navigation-ui.md](./features/navigation-ui.md) | Startbildschirm (6 Kacheln), 6 Bereiche, Farbschemata, adaptive Navigation, Kopfzeilen-Menü, App-Logo-Rückweg, Wischgesten, Live-Zähler, Global-Reset, Toasts |
| Taekwondo (Planung) | `REQ-TKD` | [tkd-training.md](./features/tkd-training.md) | Hyongs mit Variationen, Kombos, Einschrittkampf-Gruppen, Basics, Glossar-Nachschlagewerk |
| Wing Chun (Planung) | `REQ-WC` | [wing-chun.md](./features/wing-chun.md) | Formen mit Variationen, Grundlagen, Schutztechniken, Beine, Weiteres, Weapon Self Defence |
| Kraft & Ergänzung | `REQ-OTH` | [kraft-other.md](./features/kraft-other.md) | Gruppiertes Krafttraining, Boxen/Drills, Sonstiges, Kickbox-Flows, Animal Movements |
| Training-Übersicht | `REQ-TRN` | [training-overview.md](./features/training-overview.md) | Aktive Session-Liste, Abhak-Checkliste, Fortschrittsbalken, Text-Export, Motivation |
| Glossar-Popup & Medien | `REQ-GLO` | [glossary-audio.md](./features/glossary-audio.md) | Detail-Popup, tolerante Begriffserkennung, 6 Erklärungs-Sektionen, Bilder & optionale Audio-Ansagen |
| Eigeneinschätzung & Cloud-Sync | `REQ-ASSESS` | [self-assessment.md](./features/self-assessment.md) | 4-Segment-Fortschrittsring (Stufen 0–4) in Planungs-Ansichten, Popup-Bearbeitung, optionaler Geräte-Abgleich |
| Intervall-Timer | `REQ-TMR` | [timer.md](./features/timer.md) | Arbeits-/Pausenintervalle, Fortschrittsring, Signal- & Text-Audio-Modus, Shadowboxing-Silhouette |
| Wissens-Quiz | `REQ-QUIZ` | [quiz.md](./features/quiz.md) | 4 Themenbereiche (700 Fragen), 10 eindeutige Zufallsfragen, Sofort-Feedback & Auswertung |
| Persistenz & Offline-Betrieb | `REQ-PER` | [persistence.md](./features/persistence.md) | Getrennte Speicherbereiche, fehlertolerantes Laden, Migrationen, Reset-Grenzen, Offline-/PWA-Stand |

---

## 3. ID-Konvention, Zwei-Zonen-Regel & Change-Workflow

- **Requirement-IDs** folgen dem Schema `REQ-<BEREICH>-<NN>` (z. B. `REQ-QUIZ-04`). Bestehende IDs werden nicht neu nummeriert; entfallene Anforderungen werden als `[ENTFERNT]` markiert.
- **Zwei-Zonen-Regel (Rewrite-Test):** Alles in **Teil 1** (Zweck, `REQ-*`, Akzeptanzkriterien) muss in Domänensprache formuliert sein – ohne `#DOM-IDs`, CSS-Klassen, Funktionsnamen, Dateipfade, Storage-Keys oder HTTP-/API-Details. Alle technischen Contracts gehören ausschließlich in **Teil 2** bzw. [ARCHITECTURE.md](../ARCHITECTURE.md).
- **Neue Features & Verhaltensänderungen** beginnen immer mit einer Change-Spec auf Basis von [changes/TEMPLATE.md](./changes/TEMPLATE.md) (ebenfalls zweigeteilt in *Teil 1 Fachliche Änderung* und *Teil 2 Technischer Plan*), die vor Code-Änderungen abgestimmt wird.
- Nach Abschluss der Implementierung werden fachliche Änderungen in **Teil 1** und technische Contracts in **Teil 2** der betroffenen `specs/features/*.md` überführt und die Change-Spec als abgeschlossen markiert.

---

## 4. Dokumentierte Ist-Lücken & Bekannte Quirks (Stand Baseline)

Die folgenden Punkte sind **aktuelles Ist-Verhalten im Code** und hier bewusst dokumentiert, damit sie nicht versehentlich übersehen oder stillschweigend umgebaut werden. Änderungen daran erfolgen regulär über eine Change-Spec oder einen gezielten Bugfix:

### Fachlich sichtbare Ist-Lücken
1. **Quiz-Fortschrittsanzeige auf Ergebnisseite:** Nach der 10. Frage zeigt die Fortschrittsanzeige auf dem Ergebnisbildschirm aktuell `Frage 11 / 10` (Details siehe [quiz.md](./features/quiz.md)).
2. **Training-Fortschrittsreset aktualisiert Optik verzögert:** Beim Zurücksetzen der Session-Häkchen verschwinden die Häkchen sofort, die optische Erledigt-Markierung einzelner Einträge jedoch erst beim nächsten Öffnen von **Training** (Details siehe [training-overview.md](./features/training-overview.md)).
3. **TKD-Glossar nach Basics-Schnellaktion:** Ein Klick auf *Alle* / *Keine* in den TKD-Basics ersetzt vorübergehend die aufklappbaren Kategorien im TKD-Glossar-Reiter durch einfache Listenboxen, bis der Glossar-Reiter neu gewählt wird (Details siehe [tkd-training.md](./features/tkd-training.md)).
4. **Fehlende Notiz-Eingabe & Suchfelder:** Notizen pro Disziplin werden intern unterstützt, können aber aktuell nicht in der Oberfläche bearbeitet werden; Suchfilter für Übungslisten sind derzeit nicht freigeschaltet (Details siehe [persistence.md](./features/persistence.md)).

### Technische Ist-Details
5. **PWA-Dateien fehlen im Repo:** Bedingte Hooks für `manifest.json` und `sw.js` existieren unter `http:`/`https:`, beide Dateien sind aber aktuell nicht im Repository enthalten (Details siehe [persistence.md](./features/persistence.md)).
6. **Shadowboxing-Marker Animation-Offset:** In [style.css](../style.css) verschiebt `@keyframes shadowboxPulse` den Marker zusätzlich per `translateX(-50%)` trotz `margin-left: -14px` (Details siehe [timer.md](./features/timer.md)).
7. **Statischer Default-Tonwert im HTML:** `#timer-volumeVal` startet im statischen HTML mit `25%` und wird beim Laden durch `timerLoad()` überschrieben (Details siehe [timer.md](./features/timer.md)).
