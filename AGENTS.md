# AGENTS.md – Spec-Driven Development Rules

Dieses Repository folgt strikt **Spec-Driven Development (SDD)**. Alle KI-Agents und Entwickler müssen diese Regeln bei jeder Code-Änderung einhalten.

---

## 1. Verbindliche Quellen vor jeder Änderung

Vor Planung oder Code-Edits immer zuerst lesen:
1. [ARCHITECTURE.md](./ARCHITECTURE.md) – technische Leitplanken, Dateien, Datenfluss, DOM-IDs.
2. [specs/REQUIREMENTS.md](./specs/REQUIREMENTS.md) – Produktüberblick, NFRs, Feature-Index.
3. Die jeweils betroffene(n) Feature-Spec(s) unter `specs/features/*.md` (Teil 1: fachliches Soll-Verhalten, Teil 2: technischer Contract).

Für detaillierte Schritt-für-Schritt-Abläufe den Projekt-Skill `spec-driven-dev` (`.agents/skills/spec-driven-dev/SKILL.md`) nutzen.

---

## 2. Spec-First Workflow (Pflicht)

### Zwei-Zonen-Prinzip für alle Specs (Pflicht)
Jede Feature-Spec unter `specs/features/*.md` und jede Change-Spec nach [specs/changes/TEMPLATE.md](./specs/changes/TEMPLATE.md) trennt streng in zwei Zonen:
- **Teil 1 – Fachliche Spezifikation (Was & Warum):** Geschrieben in Domänensprache als Produkt-Doku (Zweck, `REQ-*`, Akzeptanzkriterien). **Verboten in Teil 1:** `#DOM-IDs`, `.CSS-Klassen`, Funktionsnamen, Dateipfade, `localStorage`-Keys, JSON-Feldnamen oder HTTP-/API-Details (*Rewrite-Test:* Gilt die Aussage auch bei einer kompletten technischen Neuimplementierung?).
- **Teil 2 – Technischer Contract (Wie):** Betroffene Dateien, stabile DOM-IDs & UI-Hooks, Datenmodelle, `localStorage`-Keys, Migrationen, Protokoll-/Asset-Details und bekannte technische Quirks.

### A) Neues Feature, Erweiterung oder Verhaltensänderung
1. **Spec vor Code:** Erstelle zuerst eine Change-Spec unter `specs/changes/<kebab-case-name>.md` auf Basis von [specs/changes/TEMPLATE.md](./specs/changes/TEMPLATE.md) (oder schlage ein konkretes Delta für die betroffene `specs/features/*.md` vor) mit:
   - **Teil 1 (Fachlich):** Ziel, Scope, explizite **Nicht-Ziele**, neue/geänderte `REQ-<BEREICH>-<NN>` ohne Code-Begriffe und prüfbare fachliche Akzeptanzkriterien
   - **Teil 2 (Technisch):** Betroffene Dateien, DOM-IDs, `localStorage`-Migrationen, Assets und `file://`-Kompatibilität
2. **Freigabe-Gate:** Ändere **keinen Anwendungscode** (`index.html`, `style.css`, `data.js`, `quiz.js`, `app.js`), bevor der Nutzer die Spec freigegeben hat – außer der Nutzer weist explizit an, direkt umzusetzen (z. B. „direkt umsetzen“, „ohne Rückfrage implementieren“).
3. **Punktuelle Umsetzung:** Implementiere strikt innerhalb des abgestimmten Scopes.
4. **Abnahme & Sync (Definition of Done):**
   - Alle Akzeptanzkriterien gegen den Code prüfen.
   - Änderungen sauber getrennt in **Teil 1** (fachlich) und **Teil 2** (technisch) der betroffenen `specs/features/*.md` überführen (und `specs/REQUIREMENTS.md`, falls neue Feature-Spec oder behobener Baseline-Quirk).
   - Change-Spec auf `Status: Abgeschlossen` setzen (oder nach Überführung entfernen).
   - [ARCHITECTURE.md](./ARCHITECTURE.md) aktualisieren, falls Struktur, DOM-IDs, Datenfluss oder Migrationen geändert wurden.

### B) Bugfix (Verstoß gegen bestehende Spec)
1. Prüfe die zugehörige Requirement-ID in `specs/features/*.md` (Teil 1) und den zugehörigen Contract (Teil 2).
2. Behebe den Bug punktuell im Code.
3. Ergänze ggf. den Edge Case / entferne den behobenen Eintrag aus „Bekannte technische Ist-Details / Quirks“ in der betroffenen Spec und `specs/REQUIREMENTS.md`.

### C) Ausnahmen (kein Spec-Update nötig)
- Reine Tippfehler in Kommentaren/Doku oder rein visuelle CSS-Feinjustierungen ohne Verhaltensänderung. Bei PRs muss dies explizit per Label `no-spec-needed` oder Marker `[no-spec]` begründet werden.

---

## 3. Harte technische Leitplanken

- **Keine Frameworks & kein Build-Step:** Reines Vanilla HTML/CSS/JS beibehalten.
- **Dateitrennung respektieren:** `data.js` (Trainings-/Glossardaten) und `quiz.js` (`window.QUIZ_BANKS`) enthalten keine UI-Logik; Laufzeitlogik liegt in `app.js`.
- **Skript-Ladereihenfolge bewahren:** `data.js` → `quiz.js` → `app.js` in `index.html`.
- **Stabile IDs & Keys:** Bestehende DOM-IDs (z. B. `#navTKD`…`#navQUIZ`, `#view-*`, `#gloss*`, `#timer-*`, `#quiz-*`, `#ghSync*`) und `localStorage`-Keys (`martial-repertoire-html-v1`, `:done`, `:timer`, `:assessments`, `:ghsync`) nicht umbenennen oder entfernen ohne expliziten Migrationsplan in der Spec.
- **Abwärtskompatibilität:** Bei Umbenennung oder Zusammenführung von Übungen immer eine Datenmigration in `safeLoad()` ergänzen und in `specs/features/persistence.md` (Teil 2) dokumentieren.
- **`file://`-Kompatibilität:** Keine Änderungen einführen, die lokales Öffnen über `file://` brechen.
- **Keine unaufgeforderten Refactorings:** Nur das ändern, was die Spec verlangt.
