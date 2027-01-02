# Change-Spec: Vergrößerte Bildansicht (Lightbox) im Glossar-Popup

- **Status:** `Abgeschlossen`
- **Datum:** 2027-01-01
- **Typ:** `Erweiterung`
- **Betroffene Baseline-Specs:** [glossary-audio.md](../features/glossary-audio.md)

---

# Teil 1 – Fachliche Änderung (Was & Warum)

> **Freigabe-Basis aus Nutzer- & Produktsicht:** Beschreibt das gewünschte Verhalten in Domänensprache ohne Code-, DOM- oder Dateidetails.

## 1. Ziel & Nutzen
Im kompakten Hero-Kopfbereich des Glossar-Popups sind feine Details auf Erklärungsbildern und Hyong-Diagrammen (z. B. Pfeile, Nummern oder Haltungsdetails) besonders auf Smartphones schwer erkennbar. Ein Tipp oder Klick auf das Bild öffnet es künftig bildschirmfüllend in einer klaren Vergrößerungsansicht (Lightbox), sodass Details jederzeit bequem geprüft werden können.

## 2. Fachlicher Scope (Was ändert sich für den Nutzer?)
- **Klickbares Erklärungsbild:** Ein Tipp oder Klick auf das Erklärungsbild im Kopfbereich des Glossar-Popups (sowie Aktivierung per Tastatur) öffnet das aktuell angezeigte Bild vergrößert über dem Popup. Ein dezenter visueller Hinweis (Lupe / Zoom-Cursor) signalisiert die Vergrößerbarkeit.
- **Unabhängige Bedienelemente im Kopfbereich:** Klicks auf den Schließen-Button (`✕`) oder die Audio-Steuerung im Kopfbereich lösen **keine** Bildvergrößerung aus.
- **Vergrößerungsansicht (Lightbox):** Das Bild wird nahezu bildschirmfüllend und unverzerrt mit hellem, kontrastsicherem Bildhintergrund (wichtig für dunkle Linien-Diagramme und transparente Grafiken) sowie dem Namen des Begriffs und einem Schließen-Button (`✕`) dargestellt.
- **Gezieltes Schließen ohne Kontextverlust:** Ein Tipp auf den abgedunkelten Hintergrund, das vergrößerte Bild, den `✕`-Button oder ein Druck auf `Escape` schließt **nur** die Vergrößerungsansicht – das darunterliegende Glossar-Popup (inkl. gewähltem Reiter, Entwurf der Eigeneinschätzung und laufender Audio-Wiedergabe) bleibt geöffnet. Erst ein erneutes `Escape` schließt das Glossar-Popup.

## 3. Nicht-Ziele (Out of Scope)
- Keine Multi-Touch-Pinch-Zoom- oder Pan-Engine (Standard-Browser-Zoom bleibt unberührt).
- Keine Bildergalerie oder Blättern zwischen Bildern verschiedener Übungen.
- Keine Änderungen an den Bilddateien, der Bildauflösung oder der Fallback-Logik.

## 4. Fachliche Anforderungen (Delta zur Baseline)

| ID | Anforderung | Aktion |
| --- | --- | --- |
| `REQ-GLO-09` | **Vergrößerte Bildansicht (Lightbox) auf Klick/Tipp:** Ein Klick, Tipp oder Tastatur-Aktivieren des Erklärungsbildes im Kopfbereich des Glossar-Popups öffnet das aktuell geladene Bild bildschirmfüllend und unverzerrt mit Begriffstitel und Schließen-Button in einer überlagerten Vollbildansicht, ohne Bedienelemente im Kopfbereich (Schließen, Audio) zu stören. Schließen per `✕`-Button, Tipp auf Hintergrund/Bild oder `Escape` schließt ausschließlich die Bildansicht und lässt das Glossar-Popup (samt aktivem Reiter, ungespeicherter Eigeneinschätzung und laufendem Audio) unverändert geöffnet. | `NEU` |

## 5. Fachliche Akzeptanzkriterien (Prüfbar)
- [x] **AK-1:** Wenn ich im Glossar-Popup auf das Erklärungsbild im Hero-Kopfbereich tippe oder klicke, öffnet sich das Bild vergrößert und unverzerrt mit dem Titel des Begriffs.
- [x] **AK-2:** Wenn ich im Hero-Kopfbereich auf `✕` oder auf die Audio-Steuerung tippe, öffnet sich die Bildvergrößerung **nicht** (die jeweilige Aktion wird normal ausgeführt).
- [x] **AK-3:** Wenn die vergrößerte Bildansicht offen ist und ich `Escape` drücke (oder auf `✕` / den Hintergrund / das Bild tippe), schließt sich nur die Bildansicht – das Glossar-Popup darunter bleibt im bisherigen Zustand (Reiter, Eigeneinschätzung, laufendes Audio) offen.
- [x] **AK-4:** Ein zweiter Druck auf `Escape` (bei geschlossener Bildansicht) schließt wie gewohnt das Glossar-Popup.
- [x] **AK-5:** Auch wenn kein eigenes Bild vorhanden ist und das Standardbild geladen wurde, lässt sich dieses fehlerfrei vergrößern; sowohl auf Desktop (`>= 901 px`) als auch auf Mobilgeräten (`<= 900 px`) bleibt das Bild vollständig innerhalb des Viewports ohne Abschneiden.

---

# Teil 2 – Technischer Umsetzungsplan & Contract (Wie)

> **Engineering-Leitplanken** für punktuelle Umsetzung und spätere Überführung in Teil 2 von [glossary-audio.md](../features/glossary-audio.md).

## 6. Betroffene Dateien & Technische Kompatibilität
- **Betroffene Dateien:** [index.html](../../index.html), [style.css](../../style.css), [app.js](../../app.js)
- **Bestehende DOM-IDs (unverändert):** `#glossaryBack`, `#glossImg`, `#glossClose`, `#glossAudioWrap`, `#glossAudioToggle`, `#glossTitle`, `#glossSub`
- **Neue DOM-IDs & UI-Hooks:**
  - Trigger im Hero: `#glossImgZoomBtn` (semantischer `<button type="button" class="glossHeroZoomBtn">` innerhalb von `.glossHero` über `.glossMedia`, `z-index: 1`, unterhalb von `.glossHeroTop` und `.glossHeroBottom` mit `z-index: 2`, sodass `#glossClose` und `#glossAudioToggle` sauber Vorrang haben) inkl. dezenter Zoom-Anzeige `.glossZoomHint` (`🔍`).
  - Lightbox-Overlay: `#glossLightboxBack` (`.modalBack.glossLightboxBack`, `z-index: 260`, `aria-hidden="true"|"false"`), Dialog `.glossLightboxDialog` (`role="dialog"`, `aria-modal="true"`, `aria-labelledby="glossLightboxTitle"`), `#glossLightboxTitle`, `#glossLightboxClose`, `#glossLightboxImg`.
- **Logik in `app.js`:**
  - `openGlossLightbox()`: liest `imgEl.currentSrc || imgEl.src` und `#glossTitle.textContent`, setzt `#glossLightboxImg` (inkl. `onerror`-Fallback auf `DEFAULT_INFO_IMAGE`) und `#glossLightboxTitle`, öffnet `#glossLightboxBack` (`.show`, `aria-hidden="false"`).
  - `closeGlossLightbox()`: schließt `#glossLightboxBack` (`.show` entfernen, `aria-hidden="true"`).
  - `Escape`-Handler in `app.js` priorisieren: Wenn `#glossLightboxBack` geöffnet ist (`.classList.contains('show')`), ruft `Escape` ausschließlich `closeGlossLightbox()` auf und kehrt zurück; ansonsten schließt `Escape` wie bisher `closeGlossary()` und `closeGhSyncModal()`.
  - `closeGlossary()` ruft defensiv zusätzlich `closeGlossLightbox()` auf.
- **`localStorage` / Migration:** Keine Änderungen erforderlich.
- **Assets & `file://`:** Keine neuen Assets nötig; funktioniert identisch über `http:`, `https:` und `file://`.
- **`ARCHITECTURE.md`-Update nötig?** `Ja` – kurzen Hinweis zur Bild-Lightbox (`#glossLightboxBack`) in Abschnitt 4 ergänzen.

## 7. Abnahme & Nachbereitung
- [x] Alle fachlichen Akzeptanzkriterien (AK-1 bis AK-5) auf Desktop (`>= 901 px`) & Mobile (`<= 900 px`) geprüft
- [x] [specs/features/glossary-audio.md](../features/glossary-audio.md) aktualisiert (`REQ-GLO-09` in Teil 1, `#glossLightboxBack` & Trigger in Teil 2)
- [x] [ARCHITECTURE.md](../../ARCHITECTURE.md) Abschnitt 4 aktualisiert
- [x] Change-Spec auf `Status: Abgeschlossen` gesetzt
