# Change-Spec: <Kurztitel der Änderung>

- **Status:** `Entwurf` | `Freigegeben` | `In Umsetzung` | `Abgeschlossen`
- **Datum:** YYYY-MM-DD
- **Typ:** `Neues Feature` | `Erweiterung` | `Verhaltensänderung` | `Bugfix`
- **Betroffene Baseline-Specs:** z. B. `specs/features/quiz.md`

---

# Teil 1 – Fachliche Änderung (Was & Warum)

> **Freigabe-Basis aus Nutzer- & Produktsicht:** Ohne `#DOM-IDs`, CSS-Klassen, Funktionsnamen, Dateipfade, Storage-Keys oder API-/HTTP-Details formulieren (Rewrite-Test).

## 1. Ziel & Nutzen
Kurze Beschreibung, welches Problem gelöst oder welcher Nutzen für den Anwender geschaffen wird.

## 2. Fachlicher Scope (Was ändert sich für den Nutzer?)
- Punkt 1
- Punkt 2

## 3. Nicht-Ziele (Out of Scope)
- Explizit festhalten, was **nicht** geändert oder refaktoriert wird.

## 4. Fachliche Anforderungen (Delta zur Baseline)
Neue oder geänderte Anforderungen mit stabilen IDs (in Domänensprache):

| ID | Anforderung | Aktion (`NEU` / `GEÄNDERT` / `ENTFERNT`) |
| --- | --- | --- |
| `REQ-<AREA>-XX` | Konkrete, eindeutige fachliche Anforderung ohne Code-Begriffe | `NEU` |

## 5. Fachliche Akzeptanzkriterien (Prüfbar)
Konkrete „Wenn … dann …“-Kriterien aus Anwendersicht:

- [ ] **AK-1:** Wenn <Nutzeraktion>, dann <erwartetes sichtbares Ergebnis>.
- [ ] **AK-2:** Wenn <Edge Case>, dann <erwartetes Verhalten>.
- [ ] **AK-3:** Bestehendes Verhalten außerhalb des Scopes bleibt unverändert.

---

# Teil 2 – Technischer Umsetzungsplan & Contract (Wie)

> **Engineering-Leitplanken** für Umsetzung, Kompatibilität und spätere Überführung in Teil 2 der betroffenen `specs/features/*.md`.

## 6. Betroffene Dateien & Technische Kompatibilität
- **Betroffene Dateien:** z. B. `index.html`, `app.js`, `style.css`
- **DOM-IDs & UI-Hooks:** Welche IDs/Klassen kommen neu hinzu? Bleiben bestehende IDs unverändert?
- **`localStorage` / Migration:** Sind gespeicherte Daten betroffen? Falls ja: wie migriert `safeLoad()` bzw. die Ladefunktion abwärtskompatibel?
- **Schnittstellen & Assets:** Werden neue Dateien unter `pics/`, `audio/`, `icons/` oder `data/` bzw. API-Aufrufe benötigt? Bleibt `file://`-Kompatibilität gewahrt?
- **`ARCHITECTURE.md`-Update nötig?** `Ja` / `Nein` (falls ja: welche Sektion?)

## 7. Abnahme & Nachbereitung
- [ ] Alle fachlichen Akzeptanzkriterien geprüft (Desktop `>= 901 px` & Mobile `<= 900 px`)
- [ ] Betroffene `specs/features/*.md` aktualisiert (fachliches Delta in **Teil 1**, technischer Contract in **Teil 2**)
- [ ] `specs/REQUIREMENTS.md` aktualisiert (falls neuer Bereich / Quirk behoben)
- [ ] `ARCHITECTURE.md` aktualisiert (falls Struktur, IDs, Datenfluss oder Migrationen geändert)
