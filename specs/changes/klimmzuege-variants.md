# Change-Spec: Klimmzüge-Varianten im Glossar-Popup

- **Status:** `Abgeschlossen`
- **Datum:** 2027-01-02
- **Typ:** `Erweiterung`
- **Betroffene Baseline-Specs:** [glossary-audio.md](../features/glossary-audio.md), [kraft-other.md](../features/kraft-other.md)

---

# Teil 1 – Fachliche Änderung (Was & Warum)

> **Freigabe-Basis aus Nutzer- & Produktsicht:** Beschreibt das gewünschte Verhalten in Domänensprache ohne Code-, DOM- oder Dateidetails.

## 1. Ziel & Nutzen
Analog zu *Kniebeuge* und *Liegestütz* soll die Kraftübung *Klimmzüge* im Detail-Popup eine strukturierte Übersicht aller wichtigen Klimmzug-Varianten bieten. Trainierende können direkt beim Planen oder während des Trainings passende Griffarten und Progressionen (Standard, Untergriff, Parallelgriff, Griffbreite, Anti-Rotation, Schnellkraft, Core, einarmige Kraft) nachschlagen, ohne getrennte Einträge in der Trainingsliste pflegen zu müssen.

## 2. Fachlicher Scope (Was ändert sich für den Nutzer?)
- **Vollständiger Fachartikel für *Klimmzüge*:** Statt des bisherigen knappen Kurzeintrags erhält *Klimmzüge* einen manuell gepflegten Fachartikel mit allen sechs Erklärungs-Sektionen (*Übersetzung*, *Bewegung*, *Ziel*, *Prinzip*, *Häufige Fehler* und *Coach Hinweise*).
- **Strukturierte Variantenliste unter *2) Bewegung*:** Direkt unterhalb der Basis-Bewegungsbeschreibung erscheint im Reiter *Übersicht* analog zu *Kniebeuge* eine gegliederte Liste mit der Überschrift *Varianten* und folgenden 10 Klimmzug-Varianten:
  1. **Standard-Klimmzüge / Pull-ups** – Obergriff, schulterbreit+: Rückenbreite, Latissimus.
  2. **Chin-ups** – Untergriff, schulterbreit: Bizeps, unterer/mittlerer Latissimus.
  3. **Neutral-Grip Pull-ups** – Parallelgriff: gelenkschonend, Brachialis, Rücken.
  4. **Weite Klimmzüge** – Starker Fokus: äußerer Latissimus, Teres major.
  5. **Enge Klimmzüge** – Fokus: Arme, Rumpf, untere Fasern.
  6. **Commando Pull-ups** – Seitlich zur Stange, wechselnde Seite: Anti-Rotation, Rücken/Arme.
  7. **Archer Pull-ups** – Gewicht einseitig verlagern: Vorstufe zu einarmigen Klimmzügen.
  8. **Explosive / Chest-to-Bar Pull-ups** – Brust an die Stange: Zugkraft, Schnellkraft.
  9. **L-Sit Pull-ups** – Beine gestreckt vorn: Core, Hüftbeuger, Zugkraft.
  10. **Einarmige Klimmzüge** – Maximalkraft, Rumpfspannung.

## 3. Nicht-Ziele (Out of Scope)
- Keine Umbenennung oder Aufteilung der Übung *Klimmzüge* in der Planungsliste **Krafttraining** (sie bleibt ein einzelner Eintrag unter *Oberkörper – Zug & Griff*).
- Keine auswählbaren Einzel-Chips oder separate Eigeneinschätzungen pro Klimmzug-Variante (identisch zu *Kniebeuge* und *Liegestütz*).
- Keine Änderungen am bestehenden Erklärungsbild, an Migrationen oder am Layout des Detail-Popups.

## 4. Fachliche Anforderungen (Delta zur Baseline)

| ID | Anforderung | Aktion |
| --- | --- | --- |
| `REQ-GLO-03` | **Vollständige Erklärungen mit intelligentem Fallback:** Die manuell gepflegten Fachartikel für Kraftübungen umfassen nun auch *Klimmzüge* (inkl. spezifischer *Häufiger Fehler* und *Coach Hinweise*). | `GEÄNDERT` |
| `REQ-GLO-04` | **Drei Inhalts-Reiter für die sechs Erklärungs-Sektionen & Varianten:** Im Reiter *Übersicht* zeigt *2) Bewegung* nun neben *Kniebeuge*, *Liegestütz* und *Get-Ups* auch bei *Klimmzüge* eine strukturierte Variantenliste mit allen 10 definierten Klimmzug-Varianten. | `GEÄNDERT` |

## 5. Fachliche Akzeptanzkriterien (Prüfbar)
- [x] **AK-1:** Wenn ich im Bereich **Kraft** (oder in **Training**) das Detail-Popup für *Klimmzüge* öffne, erscheint im Reiter *Übersicht* unter *2) Bewegung* die kurze Basis-Beschreibung gefolgt von der Überschrift *Varianten* und allen 10 genannten Klimmzug-Varianten mit ihrem jeweiligen Fokus.
- [x] **AK-2:** Wenn ich im Detail-Popup von *Klimmzüge* auf *Ziel & Prinzip* sowie *Fehler & Coach* wechsle, werden passende, übungsspezifische Inhalte (statt generischer Platzhaltertexte) angezeigt.
- [x] **AK-3:** Auf Desktop (`>= 901 px`) und Mobilgeräten (`<= 900 px`) bleibt die Darstellung der Variantenliste vollständig lesbar und innerhalb des Popups sauber scrollbar; das bestehende Erklärungsbild, die Eigeneinschätzung und die Auswahl von *Klimmzüge* in der Planungsliste bleiben unverändert.

---

# Teil 2 – Technischer Umsetzungsplan & Contract (Wie)

> **Engineering-Leitplanken** für punktuelle Umsetzung und Überführung in Teil 2 von [glossary-audio.md](../features/glossary-audio.md) und [kraft-other.md](../features/kraft-other.md).

## 6. Betroffene Dateien & Technische Kompatibilität
- **Betroffene Dateien:** [app.js](../../app.js) (keine Änderungen an `index.html`, `style.css`, `data.js` oder `quiz.js` erforderlich)
- **Änderungen in `app.js`:**
  - Neuer expliziter Eintrag `addGloss('Klimmzüge', { ctx: 'Weiteres', t, m, variants: [...], z, p })` im Abschnitt `// --- Krafttraining (Weiteres) ---` (analog zu `addGloss('Kniebeuge', ...)` und `addGloss('Liegestütz', ...)`).
  - Neuer Eintrag `'Klimmzüge': { f: '...', c: '...' }` in `ENTRY_EXTRAS`.
  - Der bestehende `autoEntry()`-Fallback `if (/Klimmzüge/i.test(canon))` bleibt als Fallback für etwaige andere Begriffe erhalten; für den kanonischen Begriff `'Klimmzüge'` greift gemäß `ensureGlossary()`-Priorität (1) die explizite `addGloss()`-Definition.
- **DOM-IDs & UI-Hooks:** Keine neuen DOM-IDs oder CSS-Klassen; bestehende Hooks (`#glossM`, `.glossMoveIntro`, `.glossVariantsHead`, `.glossVariantList`, `#glossF`, `#glossC`) werden unverändert wiederverwendet.
- **`localStorage` / Migration:** Keine neuen Migrationen nötig; bestehende Migration `'Klimmzüge (optional)' → 'Klimmzüge'` sowie `state.other.kraft['Klimmzüge']` und `ASSESS_KEY` bleiben 100 % unverändert.
- **Schnittstellen & Assets:** Keine neuen Assets nötig (`./pics/klimmzuege.png` existiert bereits). Volle `file://`-Kompatibilität bleibt gewahrt.
- **`ARCHITECTURE.md`-Update nötig?** `Nein` (keine Änderungen an Dateistruktur, DOM-IDs, Datenfluss oder Migrationen).

## 7. Abnahme & Nachbereitung
- [x] Alle fachlichen Akzeptanzkriterien (AK-1 bis AK-3) auf Desktop (`>= 901 px`) & Mobile (`<= 900 px`) geprüft
- [x] [specs/features/glossary-audio.md](../features/glossary-audio.md) aktualisiert (`REQ-GLO-03` & `REQ-GLO-04` in Teil 1)
- [x] [specs/features/kraft-other.md](../features/kraft-other.md) aktualisiert (`AK-4` in Teil 1)
- [x] Change-Spec auf `Status: Abgeschlossen` gesetzt
