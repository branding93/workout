# Change-Spec: Liegestütz-Varianten im Glossar-Popup

- **Status:** `Abgeschlossen`
- **Datum:** 2027-01-02
- **Typ:** `Erweiterung`
- **Betroffene Baseline-Specs:** [glossary-audio.md](../features/glossary-audio.md), [kraft-other.md](../features/kraft-other.md)

---

# Teil 1 – Fachliche Änderung (Was & Warum)

> **Freigabe-Basis aus Nutzer- & Produktsicht:** Beschreibt das gewünschte Verhalten in Domänensprache ohne Code-, DOM- oder Dateidetails.

## 1. Ziel & Nutzen
Analog zur Übung *Kniebeuge* soll die Kraftübung *Liegestütz* im Detail-Popup eine strukturierte Übersicht aller wichtigen Liegestütz-Varianten bieten. Trainierende können direkt beim Planen oder während des Trainings passende Progressionen und Schwerpunkte (Basis, Brust, Trizeps, Regression/Progression, Schnellkraft, einarmige Kraft) nachschlagen, ohne dafür getrennte Übungseinträge in der Trainingsliste pflegen zu müssen.

## 2. Fachlicher Scope (Was ändert sich für den Nutzer?)
- **Vollständiger Fachartikel für *Liegestütz*:** Statt des bisherigen knappen Standard-Kurzeintrags erhält *Liegestütz* einen manuell gepflegten Fachartikel mit allen sechs Erklärungs-Sektionen (*Übersetzung*, *Bewegung*, *Ziel*, *Prinzip*, *Häufige Fehler* und *Coach Hinweise*).
- **Strukturierte Variantenliste unter *2) Bewegung*:** Direkt unterhalb der Basis-Bewegungsbeschreibung erscheint im Reiter *Übersicht* analog zu *Kniebeuge* eine gegliederte Liste mit der Überschrift *Varianten* und folgenden 9 Liegestütz-Varianten:
  1. **Standard-Liegestütze** – Basis: Brust, Schulter, Trizeps.
  2. **Breite Liegestütze** – Fokus: Brust.
  3. **Diamant- / Enge Liegestütze** – Fokus: Trizeps, innere Brust.
  4. **Incline Push-ups / Hände erhöht** – Leichter, untere Brust.
  5. **Decline Push-ups / Füße erhöht** – Schwerer, obere Brust, vordere Schulter.
  6. **Archer Push-ups** – Einarmige Vorstufe.
  7. **Pseudo Planche Push-ups** – Schultern weit nach vorne, Rumpf.
  8. **Explosive / Clap Push-ups** – Schnellkraft.
  9. **Einarmige Liegestütze** – Kraft, Anti-Rotation.

## 3. Nicht-Ziele (Out of Scope)
- Keine Umbenennung oder Aufteilung der Übung *Liegestütz* in der Planungsliste **Krafttraining** (sie bleibt ein einzelner Eintrag unter *Oberkörper – Druck*).
- Keine auswählbaren Einzel-Chips oder separate Eigeneinschätzungen pro Liegestütz-Variante (identisch zu *Kniebeuge*).
- Keine Änderungen am Erklärungsbild von *Liegestütz*, an anderen Übungen oder am Layout des Detail-Popups.

## 4. Fachliche Anforderungen (Delta zur Baseline)

| ID | Anforderung | Aktion |
| --- | --- | --- |
| `REQ-GLO-03` | **Vollständige Erklärungen mit intelligentem Fallback:** Die manuell gepflegten Fachartikel für Kraftübungen umfassen neben *Kniebeuge*, *Get-Ups* und den bestehenden Übungen nun auch *Liegestütz* (inkl. spezifischer *Häufiger Fehler* und *Coach Hinweise*). | `GEÄNDERT` |
| `REQ-GLO-04` | **Drei Inhalts-Reiter für die sechs Erklärungs-Sektionen & Varianten:** Im Reiter *Übersicht* zeigt *2) Bewegung* nun neben *Kniebeuge* und *Get-Ups* auch bei *Liegestütz* eine strukturierte Variantenliste mit allen 9 definierten Liegestütz-Varianten. | `GEÄNDERT` |

## 5. Fachliche Akzeptanzkriterien (Prüfbar)
- [x] **AK-1:** Wenn ich im Bereich **Kraft** (oder in **Training**) das Detail-Popup für *Liegestütz* öffne, erscheint im Reiter *Übersicht* unter *2) Bewegung* die kurze Basis-Beschreibung gefolgt von der Überschrift *Varianten* und allen 9 genannten Liegestütz-Varianten mit ihrem jeweiligen Fokus.
- [x] **AK-2:** Wenn ich im Detail-Popup von *Liegestütz* auf *Ziel & Prinzip* sowie *Fehler & Coach* wechsle, werden passende, übungsspezifische Inhalte (statt generischer Platzhaltertexte) angezeigt.
- [x] **AK-3:** Auf Desktop (`>= 901 px`) und Mobilgeräten (`<= 900 px`) bleibt die Darstellung der Variantenliste vollständig lesbar und innerhalb des Popups sauber scrollbar; das bestehende Erklärungsbild, die Eigeneinschätzung und die Auswahl von *Liegestütz* in der Planungsliste bleiben unverändert.

---

# Teil 2 – Technischer Umsetzungsplan & Contract (Wie)

> **Engineering-Leitplanken** für punktuelle Umsetzung und spätere Überführung in Teil 2 von [glossary-audio.md](../features/glossary-audio.md) und [kraft-other.md](../features/kraft-other.md).

## 6. Betroffene Dateien & Technische Kompatibilität
- **Betroffene Dateien:** [app.js](../../app.js) (keine Änderungen an `index.html`, `style.css`, `data.js` oder `quiz.js` erforderlich)
- **Geplante Änderungen in `app.js`:**
  - Neuer expliziter Eintrag `addGloss('Liegestütz', { ctx: 'Weiteres', t, m, variants: [...], z, p })` im Abschnitt `// --- Krafttraining (Weiteres) ---` (analog zu `addGloss('Kniebeuge', ...)`, Nutzung des bestehenden Renderers für `entry.variants` mit Standard-Überschrift `Varianten` und `.glossMoveIntro` / `.glossVariantsHead` / `.glossVariantList`).
  - Neuer Eintrag `'Liegestütz': { f: '...', c: '...' }` in `ENTRY_EXTRAS` (analog zu `'Kniebeuge'`).
  - Der bestehende `autoEntry()`-Fallback `if (/Liegestütz/i.test(canon))` bleibt als Fallback für eventuelle andere Begriffe mit „Liegestütz“ erhalten; für den kanonischen Begriff `'Liegestütz'` greift gemäß `ensureGlossary()`-Priorität (1) automatisch die explizite `addGloss()`-Definition.
- **DOM-IDs & UI-Hooks:** Keine neuen DOM-IDs oder CSS-Klassen; bestehende Hooks (`#glossM`, `.glossMoveIntro`, `.glossVariantsHead`, `.glossVariantList`, `#glossF`, `#glossC`) werden unverändert wiederverwendet.
- **`localStorage` / Migration:** Keine Änderungen oder Migrationen nötig, da der Übungsname `'Liegestütz'` in `OTHER_KRAFT` unverändert bleibt (`state.other.kraft['Liegestütz']` und `ASSESS_KEY` bleiben 100 % kompatibel).
- **Schnittstellen & Assets:** Keine neuen Assets nötig (`./pics/liegestuetz.png` existiert bereits). Volle `file://`-Kompatibilität bleibt gewahrt.
- **`ARCHITECTURE.md`-Update nötig?** `Nein` (keine Änderungen an Dateistruktur, DOM-IDs, Datenfluss oder Migrationen).

## 7. Abnahme & Nachbereitung
- [x] Alle fachlichen Akzeptanzkriterien (AK-1 bis AK-3) auf Desktop (`>= 901 px`) & Mobile (`<= 900 px`) geprüft
- [x] [specs/features/glossary-audio.md](../features/glossary-audio.md) aktualisiert (`REQ-GLO-03` & `REQ-GLO-04` in Teil 1)
- [x] [specs/features/kraft-other.md](../features/kraft-other.md) aktualisiert (`AK-4` in Teil 1)
- [x] Change-Spec auf `Status: Abgeschlossen` gesetzt
