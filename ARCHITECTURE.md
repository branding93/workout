# Martial Repertoire App – Architektur & Dokumentation

> **Rolle dieses Dokuments:** Beschreibt die übergreifende technische Architektur (**Wie**: Struktur, Invarianten, Datenfluss, DOM-IDs).
> Feature-Spezifikationen liegen in [specs/REQUIREMENTS.md](./specs/REQUIREMENTS.md) und `specs/features/*.md` – jeweils nach dem **Zwei-Zonen-Prinzip** getrennt in **Teil 1 (Fachlich / Was)** und **Teil 2 (Technischer Contract / Wie)**.
> Verbindliche Arbeitsregeln für Änderungen stehen in [AGENTS.md](./AGENTS.md).

## 1. Ziel & Zweck der App
Die App ist eine clientseitige Web-App (Vanilla HTML/CSS/JS) zur Unterstützung von Training und Lernen im Bereich Martial Arts (Taekwondo, Wing Chun) sowie Kraft- und Ergänzungstraining.

### Hauptfunktionen
- Trainingsplanung für Taekwondo, Wing Chun und Kraft/Ergänzung
- Session-Übersicht (`Training`) mit Abhak-Checkliste, Fortschrittsbalken, Export und Motivation
- Glossar-Popup mit Detailinformationen, Bildern und optionalem MP3-Audio
- Intervall-Timer (Signal- & Text-Audio-Modus inkl. Shadowboxing-Silhouette)
- Quiz-System (4 Disziplinen, 700 Fragen in `quiz.js`, 10 eindeutige Zufallsfragen pro Durchlauf)

## 2. Architekturprinzipien
- Trennung von HTML (`index.html`), CSS (`style.css`), Daten (`data.js`, `quiz.js`) und Logik (`app.js`)
- Keine Frameworks, kein Build-Step
- `file://`-kompatibel (keine verpflichtenden Netzwerk-Fetches für Kernfunktionen)
- Modular & stabil erweiterbar (Spec-Driven Development)

## 3. Ordnerstruktur & Ladereihenfolge
```text
/
├── AGENTS.md                 # Automatisch geladene KI-Regeln (SDD-Prozess & Leitplanken)
├── ARCHITECTURE.md           # Technische Architektur & Invarianten (dieses Dokument)
├── PROMPT_TEMPLATE.md        # Kompakte Vorlage für externe KI-Prompts
├── index.html                # UI-Markup (Startbildschirm + 6 Views + Glossar-Modal + GitHub-Sync-Modal)
├── style.css                 # Styling, Themes (tkd/wc/neutral) & Breakpoints
├── data.js                   # Statische Trainings- & Glossardaten (keine Logik)
├── quiz.js                   # Statische Quiz-Fragenbanken (window.QUIZ_BANKS, keine Logik)
├── app.js                    # Gesamte Laufzeitlogik (Single-IIFE)
├── /data                     # Synchronisierbare Nutzerdaten (`assessments.json` für GitHub-Sync)
├── /audio                    # MP3-Dateien für Glossar & Timer-Textmodus
├── /pics                     # Erklärungsbilder + default.png Fallback
├── /icons                    # App-Icons (192px, 512px, maskable)
├── /specs                    # Spezifikationen (Zwei-Zonen-Prinzip: Teil 1 Fachlich / Teil 2 Technisch)
│   ├── REQUIREMENTS.md
│   ├── features/*.md
│   └── changes/TEMPLATE.md
├── /.agents/skills/          # Projekt-Skills (spec-driven-dev)
└── /.github/                 # PR-Template & Spec-Check CI-Workflow
```

**Skript-Ladereihenfolge in `index.html` (zwingend):**
`data.js` → `quiz.js` → `app.js`

**Hinweis PWA-Hooks:** `index.html` bindet `manifest.json` und `app.js` registriert `sw.js` bedingt unter `http:`/`https:`. Beide Dateien sind aktuell nicht im Repository enthalten (siehe [specs/features/persistence.md](./specs/features/persistence.md)).

## 4. Popup-System (`#glossaryBack` & `#ghSyncBack`)
- **Glossar-Popup (`#glossaryBack`, Variante B – Visual Hero & Tabs):**
  - Visueller Hero-Kopfbereich (`.glossHero`) mit Erklärungsbild (`#glossImg`, Fallback `./pics/default.png`), Klick-Vergrößerung (`#glossImgZoomBtn` → Vollbild-Lightbox `#glossLightboxBack` mit priorisiertem `Escape`), Disziplin-Badge (`#glossSub`), Titel (`#glossTitle`), rundem Schließen-Button (`#glossClose`) und Disziplin-Theme (`data-ctx-theme="tkd"|"wc"|"kraft"`)
  - Bedingte Audio-Steuerung im Hero-Kopfbereich (`#glossAudioWrap` / `#glossAudioToggle` / `#glossAudio` + Fortschrittslinie `#glossAudioTrack` / `#glossAudioProgress`, sichtbar erst nach `loadedmetadata`)
  - Optisch unveränderte aufklappbare Eigeneinschätzung (`#glossAssessDetails`, initial zugeklappt) direkt unter dem Hero-Kopf: Stufen `0`–`4` (`#glossAssessPicker`) + Speichern (`#glossAssessSave`)
  - 3 Inhalts-Reiter (`#glossTabs`: *Übersicht* mit `#glossT`/`#glossM`, *Ziel & Prinzip* mit `#glossZ`/`#glossP`, *Fehler & Coach* mit `#glossF`/`#glossC`), beim Öffnen immer auf *Übersicht* zurückgesetzt
- **GitHub-Sync-Einstellungs-Modal (`#ghSyncBack`, Auslöser `#ghSyncBtn` im Header):**
  - Einheitlicher Hero-Kopfbereich (`.ghHero`) mit Live-Status-Badge (`#ghSyncHeroBadge`) und rundem Schließen-Button (`#ghSyncClose`)
  - Gruppierte Karten (`.ghSectionCard`) für lokalen PAT (inkl. `#ghTokenToggle` zum Ein-/Ausblenden) und Ziel-Repository (`#ghRepoInput`, `#ghBranchInput`, `#ghPathInput`) sowie farbcodierter Status-Banner (`#ghSyncStatus`)

## 5. Audio- & Bild-Konzept
- Glossar-Audio: `termAudioUrl(term)` → `./audio/<slug>.mp3`
- Glossar-Bild: `termImageUrl(term)` → `entry.img` → `TERM_IMAGES[canon]` → `./pics/<slug>.png` → `./pics/default.png`
- Timer-Audio: Signal-Modus via WebAudio-Oszillator; Text-Modus via `./audio/<word>.mp3` (`Kick!`, `Go!`, `Hit!`, `Step!`, `Block!`)

## 6. Komponenten & Datenfluss
### Komponenten
- Startbildschirm (`#view-start` mit 6 Bento-Kacheln & Live-Status `#start-stat-*`) sowie Navigation & Views (`viewOrder = ['tkd', 'wc', 'other', 'training', 'timer', 'quiz']`, `allViews = ['start', ...viewOrder]`)
- Planungs-Module (TKD, Wing Chun, Kraft inkl. 4-Segment-Ring am `ⓘ`-Button), Training-Übersicht, Popup, Timer, Quiz, GitHub-Sync
- Persistenz (`localStorage`: `martial-repertoire-html-v1`, `:done`, `:timer`, `:assessments`, `:ghsync`)

### Datenfluss
- Glossar: User (`.js-term`) → `openGlossary()` → `ensureGlossary()` / `data.js` → Modal-DOM → Bild & Audio
- Planung: User-Interaktion → `state` → `save()` (`localStorage`) → KPI/Badge-/Startkachel-Update (`setBadge()` → `updateStartTiles()`) → `renderTraining()`
- Eigeneinschätzung & Sync: User (`#glossAssessSave`) → `setAssessmentLevel()` (`:assessments`) → `refreshAssessmentRings()` → optional `ghPushAssessments()` (GitHub Contents API `GET` → Per-Item-Merge nach `updatedAt` → `PUT` `data/assessments.json` auf `main`)

## 7. Regeln
- Bestehende DOM-IDs und `localStorage`-Keys nicht ohne Migrationsplan in der Spec ändern
- Struktur nicht ohne Auftrag umbauen (keine unaufgeforderten Refactorings)
- Nur punktuelle, spec-konforme Änderungen (siehe [AGENTS.md](./AGENTS.md))

## 8. Fazit
Single Source of Truth für technische Struktur & Invarianten – gemeinsam mit `specs/` (fachliches Verhalten) und `AGENTS.md` (Prozess) Basis für stabile, nachvollziehbare Erweiterungen.

## 9. Menüband / Navigation
- Beim Start öffnet sich der **Startbildschirm** (`#view-start`, `#appRoot[data-view="start"]`, `data-theme="neutral"`) mit 6 großen Bento-Kacheln (`[data-start-view]`).
- Auf dem Startbildschirm sind `.navRail` (Desktop & Mobil) und `#kpiOverviewCard` vollständig ausgeblendet; Wisch- und Trackpad-Blättern sind dort inaktiv.
- Die Rückkehr zum Startbildschirm erfolgt ausschließlich über das klickbare App-Logo (`#brandHomeBtn`) im Header.
- In den 6 Unterseiten zeigt eine Liste (`.navRail`) die sechs Einträge in zwei Darstellungen:
  - ≥ 901 px: linke, sticky Rail unter der AppBar (Icon + Label + Kurzhinweis).
  - ≤ 900 px: fixierte Bottom-Tab-Bar (Icon + Label, Safe-Area-Padding).
- IDs `#navTKD` … `#navQUIZ` liegen ausschließlich in der Rail (keine Dubletten).
- Das Aufklapp-Menü (`#navMenuPanel`) bleibt dauerhaft verfügbar und nutzt `data-menu-view` (6 Unterseiten).
- Synchronisation: `setNavActive()` setzt `.active`, `aria-current="page"` (Rail) und
  `aria-selected` (Panel) – bei `start` werden alle Markierungen entfernt. `updateNavCurrentLabel()` pflegt `#navCurrentLabel` (`Start` bzw. Bereichsname).
- `showView()` setzt `data-view` und `data-theme` (`tkd` | `wc` | `neutral`), aktualisiert ggf. `updateStartTiles()` und scrollt nach oben.
- Keine Navigationseinstellungen im `localStorage`; Swipe und Tastatur innerhalb der 6 Unterseiten bleiben unverändert.

## 10. Krafttraining-Gruppierung & Migrationen
- `OTHER_KRAFT` in `data.js` trägt pro Übung ein optionales Feld `g` (Körperbereich).
- `otherRenderList()` zeigt beim Gruppenwechsel eine Zwischenüberschrift (`.listGroupTitle`).
- Der Auswahlstatus bleibt eine flache Map (`state.other.kraft`) mit dem Übungsnamen als Schlüssel.
- Migrationen in `safeLoad()`:
  - „Klimmzüge (optional)“ → „Klimmzüge“
  - „Pistol Squat“ → „Kniebeuge“
