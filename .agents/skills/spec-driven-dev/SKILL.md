---
name: spec-driven-dev
description: >-
  Runbook for Spec-Driven Development (SDD) in the Martial Repertoire workout app.
  Use this skill whenever the user requests a new feature, enhancement, behavioral change,
  bugfix, or specification update affecting index.html, style.css, data.js, quiz.js, app.js,
  or files under specs/.
---

# Spec-Driven Development Runbook

Befolge diesen Ablauf für jede fachliche oder funktionale Änderung im Repository, um Code, `specs/` und `ARCHITECTURE.md` dauerhaft synchron zu halten.

## 1. Kontext & Baseline laden

1. Lies `ARCHITECTURE.md` und `specs/REQUIREMENTS.md`.
2. Identifiziere alle betroffenen Fachbereiche und lies die entsprechenden Dateien unter `specs/features/`:
   - `navigation-ui.md` (`REQ-NAV`)
   - `tkd-training.md` (`REQ-TKD`)
   - `wing-chun.md` (`REQ-WC`)
   - `kraft-other.md` (`REQ-OTH`)
   - `training-overview.md` (`REQ-TRN`)
   - `glossary-audio.md` (`REQ-GLO`)
   - `timer.md` (`REQ-TMR`)
   - `quiz.md` (`REQ-QUIZ`)
   - `persistence.md` (`REQ-PER`)

## 2. Änderungsart klassifizieren

- **Neues Feature / Erweiterung / Verhaltensänderung:** Fahre mit **Schritt 3 (Spec-First)** fort.
- **Bugfix gegen bestehende `REQ-*`:** Überspringe das Erstellen einer neuen Change-Spec, wenn das Soll-Verhalten bereits eindeutig in `specs/features/*.md` steht; behebe den Bug und aktualisiere anschließend Edge Cases / Quirks in der Spec.
- **Rein redaktionell / trivialer CSS-Tweak ohne Verhaltensänderung:** Kein Spec-Delta erforderlich (bei PR `[no-spec]` oder Label `no-spec-needed` setzen).

## 3. Spec-First: Change-Spec erstellen & abstimmen

1. Lege eine neue Datei `specs/changes/<kurzer-kebab-name>.md` anhand von `specs/changes/TEMPLATE.md` an.
2. Vergib neue, fortlaufende Requirement-IDs (`REQ-<BEREICH>-<NN>`) ohne bestehende IDs umzunummerieren.
3. Definiere konkrete, prüfbare Akzeptanzkriterien (`Wenn … dann …`) sowie explizite **Nicht-Ziele**.
4. Prüfe verpflichtend:
   - Werden bestehende DOM-IDs beibehalten?
   - Werden Übungsnamen oder `localStorage`-Strukturen geändert → ist eine Migration in `safeLoad()` definiert?
   - Bleibt `file://`-Kompatibilität gewahrt?
5. **Freigabe-Gate:** Präsentiere die Change-Spec dem Nutzer und warte auf Freigabe, **bevor** Code geändert wird (außer der Nutzer hat explizit eine direkte Umsetzung ohne Rückfrage verlangt).

## 4. Punktuelle Implementierung

1. Setze ausschließlich die in der freigegebenen Spec definierten Änderungen um (`index.html`, `style.css`, `data.js`, `quiz.js`, `app.js`).
2. Vermeide unaufgeforderte Refactorings und erhalte die Skript-Ladereihenfolge `data.js` → `quiz.js` → `app.js`.
3. Bei Quiz-Änderungen in `quiz.js`: prüfe, dass jede Frage genau 4 eindeutige Optionen, nicht-leeres `q`, eindeutiges `q` innerhalb der Bank und `a ∈ {0, 1, 2, 3}` besitzt.

## 5. Verifikation & Spec-Synchronisation (Pflicht vor Abschluss)

1. Prüfe alle Akzeptanzkriterien der Change-Spec (Desktop `>= 901 px` & Mobile `<= 900 px`, `localStorage`-Persistenz, keine Konsolenfehler).
2. Überführe neue/geänderte Anforderungen aus der Change-Spec dauerhaft in die jeweilige `specs/features/*.md`.
3. Aktualisiere `specs/REQUIREMENTS.md`, falls:
   - eine neue Feature-Spec hinzugekommen ist, oder
   - ein Eintrag unter „Dokumentierte Ist-Lücken / Bekannte Quirks“ behoben wurde.
4. Aktualisiere `ARCHITECTURE.md`, falls Dateistruktur, DOM-IDs, Datenfluss oder Migrationen geändert wurden.
5. Markiere die Change-Spec als `Status: Abgeschlossen` (oder entferne sie nach vollständiger Übernahme, sofern gewünscht).
6. Verifiziere, dass alle Markdown-Links unter `specs/` gültig sind.
