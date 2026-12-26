# Change-Spec: <Kurztitel der Änderung>

- **Status:** `Entwurf` | `Freigegeben` | `In Umsetzung` | `Abgeschlossen`
- **Datum:** YYYY-MM-DD
- **Typ:** `Neues Feature` | `Erweiterung` | `Verhaltensänderung` | `Bugfix`
- **Betroffene Baseline-Specs:** z. B. `specs/features/quiz.md`
- **Betroffene Dateien:** z. B. `index.html`, `app.js`, `style.css`

---

## 1. Ziel & Kontext
Kurze Beschreibung, welches Problem gelöst oder welcher Nutzen geschaffen wird.

## 2. Scope (Was wird geändert?)
- Punkt 1
- Punkt 2

## 3. Nicht-Ziele (Out of Scope)
- Explizit festhalten, was **nicht** geändert oder refaktoriert wird.

## 4. Anforderungen (Delta zur Baseline)
Neue oder geänderte Anforderungen mit stabilen IDs:

| ID | Beschreibung | Aktion (`NEU` / `GEÄNDERT` / `ENTFERNT`) |
| --- | --- | --- |
| `REQ-<AREA>-XX` | Konkrete, eindeutige Anforderung | `NEU` |

## 5. Akzeptanzkriterien (Prüfbar)
Konkrete „Wenn … dann …“-Kriterien:

- [ ] **AK-1:** Wenn <Aktion>, dann <erwartetes sichtbares Ergebnis>.
- [ ] **AK-2:** Wenn <Edge Case>, dann <erwartetes Verhalten>.
- [ ] **AK-3:** Bestehende Funktionen & DOM-IDs bleiben unberührt.

## 6. Technische Leitplanken & Kompatibilität
- **DOM-IDs:** Welche IDs kommen neu hinzu? Bestehende IDs unverändert?
- **`localStorage` / Migration:** Sind gespeicherte Daten betroffen? Falls ja: wie migriert `safeLoad()` bzw. die Ladefunktion abwärtskompatibel?
- **Assets / Pfade:** Werden neue Dateien unter `pics/`, `audio/` oder `icons/` benötigt?
- **`ARCHITECTURE.md`-Update nötig?** `Ja` / `Nein` (falls ja: welche Sektion?)

## 7. Abnahme & Nachbereitung
- [ ] Alle Akzeptanzkriterien manuell (Desktop & Mobile) bzw. automatisiert geprüft
- [ ] Betroffene `specs/features/*.md` aktualisiert
- [ ] `specs/REQUIREMENTS.md` aktualisiert (falls neuer Bereich / Quirk behoben)
- [ ] `ARCHITECTURE.md` aktualisiert (falls Struktur/IDs/Datenfluss geändert)
