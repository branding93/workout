# Feature-Spec: Kraft & Ergänzungstraining

- **Bereichs-Präfix:** `REQ-OTH`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt die Planung von Kraft- und Ergänzungstraining ohne Implementierungsdetails. Technische Contracts, Datenquellen und Migrationen stehen in **Teil 2**.

## 1. Zweck & Nutzen
Ermöglicht das Ergänzen des Kampfsporttrainings um Kraftübungen, Box-Drills, allgemeine Konditionsübungen, Kickbox-Flows und Animal Movements in fünf klar gegliederten Unterbereichen.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-OTH-01` | **Fünf Unterbereiche:** Der Bereich **Kraft** gliedert sich in fünf Reiter: **Krafttraining** (beim Öffnen standardmäßig aktiv), **Boxen/Drills**, **Sonstiges**, **Kickboxen** und **Animal Movements**. |
| `REQ-OTH-02` | **Körperbereichs-Gruppierung im Krafttraining:** Die 12 Kraftübungen werden visuell nach Körperbereichen gegliedert (*Oberkörper – Druck*, *Oberkörper – Zug & Griff*, *Core / Rumpf*, *Beine*), indem jeweils eine Zwischenüberschrift über den zugehörigen Übungen erscheint. |
| `REQ-OTH-03` | **Einheitliche Übungsauswahl trotz Gruppierung:** Die Gruppierung nach Körperbereichen dient rein der Übersicht; jede Kraftübung wird unabhängig davon eindeutig über ihren Namen ausgewählt und gespeichert (sodass eine spätere Umgruppierung keine gespeicherte Auswahl verliert). |
| `REQ-OTH-04` | **Weitere Ergänzungs-Reiter:** Die übrigen Reiter bieten einzeln auswählbare Listen für **Boxen/Drills** (5 Einträge), **Sonstiges** (4 Einträge inkl. *Get-Ups*), **Kickboxen** (3 Flows) und **Animal Movements** (10 Bewegungsformen inkl. *Side Monkey Squat Twist* und *Crawl Position Push-Up*). |
| `REQ-OTH-05` | **Individuelle Übungs-Symbole:** Übungen können ein eigenes Erkennungssymbol besitzen (z. B. passende Tier-Emojis bei *Animal Movements*), das anstelle des allgemeinen Reiter-Symbols angezeigt wird. |
| `REQ-OTH-06` | **Detail-Popup, Eigeneinschätzung & Live-Zähler:** Jede Übung bietet Zugang zum Detail-Popup (Kontextanzeige *Kraft*) und zur persönlichen Eigeneinschätzung. Jede Auswahländerung wird unmittelbar gespeichert und aktualisiert sofort den Kraft-Zähler sowie die Gesamtzahl geplanter Übungen. |

## 3. Fachliche Akzeptanzkriterien
- [ ] **AK-1:** Wenn ich den Reiter **Krafttraining** öffne, erscheinen die vier Zwischenüberschriften (*Oberkörper – Druck*, *Oberkörper – Zug & Griff*, *Core / Rumpf*, *Beine*) über den jeweiligen Übungen.
- [ ] **AK-2:** Wenn ich den Reiter **Animal Movements** öffne, zeigt jede Bewegungsform ihr eigenes Tier-Symbol.
- [ ] **AK-3:** Wenn ich Übungen aus beliebigen der fünf Reiter auswähle, erhöht sich der Kraft-Zähler entsprechend und die Übungen erscheinen in der Ansicht **Training** unter ihrer jeweiligen Unterkategorie.
- [ ] **AK-4:** Wenn ich das Detail-Popup für *Kniebeuge*, *Liegestütz*, *Klimmzüge* oder *Get-Ups* öffne, sehe ich eine strukturierte Variantenliste; bei *Animal Movements* wird das passende Erklärungsbild (oder bei fehlendem Bild das Standardbild) angezeigt.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien & Datenquellen
- **Primäre Dateien:** [index.html](../../index.html), [data.js](../../data.js), [app.js](../../app.js)
- **Datenquellen (`data.js`):** `OTHER_KRAFT` (12 Einträge mit optionalem Feld `g` für Körperbereich), `OTHER_BOXEN` (5), `OTHER_SONST` (4), `OTHER_KICKBOXEN` (3), `OTHER_ANIMALS` (10 Einträge mit individuellem Icon-Feld `i`: 🐱, 🐸, 🐻, 🐒, 🦀, 🐴, 🦆, 🐊, 🦍, 🦎), `OTHER_MOTIVATION`
- **State (`app.js`):** `state.other.{kraft, boxen, sonstiges, kickboxen, animals, note}`

## 5. Stabile DOM-IDs & UI-Hooks
- **View & Tabs:** `#view-other`, Trigger `[data-other-tab]` (`kraft`, `boxen`, `sonst`, `kickboxen`, `animals`), Panels `#other-tab-kraft`, `#other-tab-boxen`, `#other-tab-sonst`, `#other-tab-kickboxen`, `#other-tab-animals`
- **Listen-Container:** `#other-kraftList`, `#other-boxenList`, `#other-sonstList`, `#other-kickboxenList`, `#other-animalsList`
- **Styling-Hooks:** `.listGroupTitle` (Zwischenüberschrift beim Gruppenwechsel in `otherRenderList()`)

## 6. Technische Details, Persistenz & Migrationen
- **Flache Map für Krafttraining:** `state.other.kraft` speichert Auswahlwerte flach unter dem Übungsnamen (`it.t`) ohne Verschachtelung nach `it.g`.
- **Listen-Renderer:** `otherRenderList()` rendert alle 5 Listen, setzt `.listGroupTitle` beim Wechsel von `it.g` und nutzt `it.i` statt des Tab-Default-Icons, sobald vorhanden.
- **Glossar-Kontext & KPIs:** Alle Einträge erzeugen `.js-term`-Trigger (Kontext `'Weiteres'` wird im Popup als `'Kraft'` angezeigt) und aktualisieren bei Änderung `#kpi-other`, `#kpi-all` und `#selectedBadge`.
- **Datenmigrationen (Details siehe [persistence.md](./persistence.md)):**
  - `'Klimmzüge (optional)'` → `'Klimmzüge'`
  - `'Pistol Squat'` → `'Kniebeuge'`
