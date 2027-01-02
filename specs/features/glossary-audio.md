# Feature-Spec: Glossar-Popup, Bilder & Audio

- **Bereichs-Präfix:** `REQ-GLO`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt das zentrale Detail-Popup für Fachbegriffe, Übungen, Bilder und Audio ohne Implementierungsdetails. Technische Contracts, DOM-IDs und Asset-Pfade stehen in **Teil 2**.

## 1. Zweck & Nutzen
Bietet aus jeder Planungs- und Trainingsansicht direkten Zugriff auf ein strukturiertes Detail-Popup zu jedem Fachbegriff, jeder Technik, Hyong, Form und Übung – mit sechs klaren Erklärungs-Sektionen, optionaler Audio-Ansage, Erklärungsbild und persönlicher Eigeneinschätzung.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-GLO-01` | **Direktes Öffnen ohne Fehlklick:** Ein Tipp auf einen Fachbegriff oder dessen Info-Symbol öffnet jederzeit das Detail-Popup für diesen Begriff im passenden Disziplin-Kontext, ohne dabei eine umliegende Auswahl-Checkbox der Übung versehentlich umzuschalten. |
| `REQ-GLO-02` | **Tolerante Begriffserkennung:** Dekorative Symbole, Aufzählungszeichen, römische Nummerierungen (`I`–`X`) sowie Metadaten-Zusätze werden beim Zuordnen ignoriert, während romanisierte Zweitnamen (z. B. koreanische/chinesische Bezeichnungen in Klammern) erhalten bleiben – sodass derselbe Begriff aus allen Ansichten zuverlässig gefunden wird. |
| `REQ-GLO-03` | **Vollständige Erklärungen mit intelligentem Fallback:** Existiert ein manuell gepflegter Fachartikel (u. a. für Chi Sao, 18 Ilbo-Unterscheidungen, 10 Animal Movements, 12 Kraftübungen inkl. *Liegestütz* und *Klimmzüge*), wird dieser angezeigt; andernfalls erzeugt die App automatisch eine kontextbezogene Erklärung (z. B. für TKD-Kicks oder Wing-Chun-Techniken) bzw. einen sinnvollen Standardtext, sodass kein Begriff leer bleibt. |
| `REQ-GLO-04` | **Drei Inhalts-Reiter für die sechs Erklärungs-Sektionen & Varianten:** Das Popup gliedert die sechs Erklärungsbereiche in drei umschaltbare Reiter: *Übersicht* (*1) Übersetzung* in der Disziplinfarbe akzentuiert und *2) Bewegung* inkl. strukturierter Variantenliste bei Übungen wie *Kniebeuge*, *Liegestütz*, *Klimmzüge* oder *Get-Ups*), *Ziel & Prinzip* (*3) Ziel* und *4) Prinzip*) sowie *Fehler & Coach* (*5) Häufige Fehler* rot akzentuiert und *6) Coach Hinweise* grün akzentuiert). Beim Öffnen ist immer *Übersicht* aktiv; die Reiter lassen sich per Tipp/Klick sowie Tastatur (Pfeiltasten) wechseln. Übungen aus dem Ergänzungsbereich zeigen im Kontext-Badge *Kraft*. |
| `REQ-GLO-05` | **Erklärungsbild als visueller Hero-Kopfbereich mit Ausfallschutz:** Am oberen Rand des Popups erscheint das passende Erklärungsbild (inkl. Diagrammen für die 10 Hyongs) als Hero-Kopfbereich mit Disziplin-Badge, Schließen-Button und Titel über einem lesbaren Abdunklungsverlauf. Ist kein spezifisches Bild vorhanden oder ein externes Bild nicht erreichbar, wird automatisch ein sauberes Standardbild statt eines fehlerhaften Bild-Symbols angezeigt. |
| `REQ-GLO-06` | **Optionale Audio-Steuerung im Hero-Kopfbereich:** Existiert eine passende Audio-Datei zum geöffneten Begriff (z. B. für Hyong-Ansagen), erscheint eine kompakte Wiedergabe-Steuerung (Start/Pause, Zeitangabe und feine Fortschrittslinie) direkt im Hero-Kopfbereich. Existiert keine Audio-Datei, bleibt der Audio-Bereich vollständig ausgeblendet. |
| `REQ-GLO-07` | **Sauberes Schließen & sofortiger Audio-Stopp:** Das Popup lässt sich über die Schließen-Buttons, einen Tipp auf den abgedunkelten Hintergrund oder die `Escape`-Taste schließen. Eine eventuell laufende Audio-Wiedergabe wird dabei sofort gestoppt und zurückgesetzt. |
| `REQ-GLO-08` | **Unveränderte Eigeneinschätzung zwischen Hero-Kopf und Reitern:** Direkt unterhalb des Hero-Kopfbereichs und oberhalb der drei Inhalts-Reiter liegt der zunächst zugeklappte Bereich für die persönliche Eigeneinschätzung (`0–4`), der bereits im zugeklappten Zustand die aktuelle Stufe zeigt und aufgeklappt eine Änderung und Speicherung erlaubt (Details siehe [self-assessment.md](./self-assessment.md)). |
| `REQ-GLO-09` | **Vergrößerte Bildansicht (Lightbox) auf Klick/Tipp:** Ein Klick, Tipp oder Tastatur-Aktivieren des Erklärungsbildes im Kopfbereich öffnet das aktuell geladene Bild bildschirmfüllend und unverzerrt mit Begriffstitel und Schließen-Button in einer überlagerten Vollbildansicht, ohne andere Bedienelemente im Kopfbereich (Schließen, Audio) zu stören. Schließen per `✕`-Button, Tipp auf Hintergrund/Bild oder `Escape` schließt ausschließlich die Bildansicht und lässt das Glossar-Popup (samt aktivem Reiter, ungespeicherter Eigeneinschätzung und laufendem Audio) unverändert geöffnet. |

## 3. Fachliche Akzeptanzkriterien
- [x] **AK-1:** Wenn ich auf einen Fachbegriff oder das Info-Symbol einer Übung tippe, öffnet sich das Detail-Popup, ohne dass sich der Auswahlstatus der zugehörigen Checkbox ändert.
- [x] **AK-2:** Wenn sich das Popup öffnet, ist der Reiter *Übersicht* (*1) Übersetzung* und *2) Bewegung*) aktiv; über *Ziel & Prinzip* und *Fehler & Coach* lassen sich die übrigen Sektionen per Klick oder Pfeiltasten anzeigen, und beim erneuten Öffnen startet wieder *Übersicht*.
- [x] **AK-3:** Wenn zu einem Begriff (z. B. *Chon-Ji Hyong*) eine Audio-Datei existiert, erscheint die kompakte Audio-Steuerung im Hero-Kopfbereich samt Fortschrittslinie; existiert keine Audio-Datei, ist keine Audio-Steuerung sichtbar.
- [x] **AK-4:** Wenn kein eigenes Bild für eine Übung vorliegt, erscheint automatisch das Standardbild im Hero-Kopfbereich ohne defektes Bild-Icon.
- [x] **AK-5:** Wenn ich das Popup per `Escape`, Schließen-Button, *OK* oder Klick auf den Hintergrund schließe, bricht eine laufende Audio-Wiedergabe sofort ab und Fortschritt sowie Zeit werden zurückgesetzt.
- [x] **AK-6:** Wenn ich im Hero-Kopfbereich auf das Erklärungsbild klicke oder tippe, öffnet sich das Bild vergrößert in einer Vollbildansicht; ein Schließen per `✕`, Tipp auf Bild/Hintergrund oder `Escape` schließt nur die Bildansicht und erhält das darunterliegende Glossar-Popup unverändert.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien & Assets
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [style.css](../../style.css)
- **Bilder (`/pics/*`):** `./pics/<slug>.png` + Fallback `DEFAULT_INFO_IMAGE = './pics/default.png'` sowie externe `.avif`-Diagramm-URLs in `TERM_IMAGES[canon]` für die 10 Hyongs
- **Audio (`/audio/*`):** `./audio/<slug>.mp3` (z. B. `chon_ji_hyong.mp3` … `gwang_gae_hyong.mp3`)

## 5. Stabile DOM-IDs & UI-Hooks
- **Modal & Hero-Header:** `#glossaryBack` (`.show`, `aria-hidden="true" | "false"`), `.modal.glossModal` (mit `data-ctx-theme="tkd"|"wc"|"kraft"`), `.glossHero`, `.glossMedia`, `#glossImg`, `#glossImgZoomBtn` (`.glossHeroZoomBtn` inkl. `.glossZoomHint`), `#glossSub`, `#glossTitle`, `#glossClose`, `.modalBody`, `#glossOk`
- **Bild-Lightbox:** `#glossLightboxBack` (`.modalBack.glossLightboxBack`, `z-index: 260`), `.glossLightboxDialog` (`role="dialog"`), `#glossLightboxTitle`, `#glossLightboxClose`, `#glossLightboxImg`
- **Eigeneinschätzung im Modal:** `#glossAssessDetails` (`<details class="miniCard glossAssessCard">`), `#glossAssessHeadRing`, `#glossAssessBadge`, `#glossAssessDirtyDot`, `#glossAssessLiveRing`, `#glossAssessTitle`, `#glossAssessDesc`, `#glossAssessPicker`, `#glossAssessStatusDot`, `#glossAssessSyncHint`, `#glossAssessSave`
- **3 Reiter & Inhalts-Karten:** `#glossTabs` (`.glossTabs`, `role="tablist"`) mit `.glossTab[data-gloss-tab="overview"|"tech"|"coach"]` (`#glossTabOverview`, `#glossTabTech`, `#glossTabCoach`), Panels `.glossTabPanel[data-gloss-panel="overview"|"tech"|"coach"]` (`#glossPanelOverview`, `#glossPanelTech`, `#glossPanelCoach`) mit `.glossCard` für `#glossT`, `#glossM` (Varianten-Struktur `.glossMoveIntro`, `.glossVariantsHead`, `<ul class="glossVariantList">`), `#glossZ`, `#glossP`, `#glossF` (`.glossCard--mistake`), `#glossC` (`.glossCard--coach`)
- **Hero-Audio-Steuerung:** `#glossAudioWrap`, `#glossAudioToggle`, `#glossAudioIcon`, `#glossAudioTime`, `#glossAudio` (`.glossAudioNative`), `#glossAudioTrack`, `#glossAudioProgress`
- **Trigger-Hooks:** `.js-term` (erzeugt durch `makeTermUI()`) mit `data-term` und `data-ctx`

## 6. Technische Details & Schnittstellen
- **Klick-Delegation:** Capture-Listener auf `document` reagiert auf `.js-term`, stoppt Event-Propagation und öffnet `#glossaryBack` via `openGlossary()` anhand von `data-term` und `data-ctx` (`'Weiteres'` → Anzeige `'Kraft'` in `#glossSub` und `data-ctx-theme="kraft"`).
- **Normalisierung & Slugs:** `canonicalTerm(term)` entfernt führende Emojis/Symbole, Aufzählungszeichen, römische Ziffern (`I`–`X`) und Metadaten-Klammern, behält aber romanisierte Zweitnamen wie `(jeongul seogi)`. `slugifyForPic(term)` erzeugt Dateinamen-Slugs (Kleinschreibung, `ä→ae`, `ö→oe`, `ü→ue`, `ß→ss`, Leerzeichen → `_`).
- **Tab-Steuerung:** `setGlossaryTab(tabId)` schaltet `.glossTab` (`active`, `aria-selected`, `tabindex`) und `.glossTabPanel` (`hidden`); `bindGlossaryControls()` unterstützt Klicks sowie `ArrowLeft`/`ArrowRight`/`Home`/`End`. `openGlossary()` setzt den Tab immer auf `'overview'` und `.modalBody.scrollTop = 0`.
- **Inhaltsauflösung (`ensureGlossary()` / `prefillGlossary()`):** Priorität: (1) explizite `addGloss()`-Definitionen, (2) `autoEntry()`-Heuristiken (`tkdKickEntry`, `wcTechEntry`, Kontext-Patterns), (3) generischer Fallback. Fehlende Felder `f` und `c` werden über `ENTRY_EXTRAS` oder Standardtexte ergänzt; `variants` + `variantsTitle` steuern die Variantenliste in `#glossM`.
- **Bildauflösung (`termImageUrl()`) & Lightbox:** Priorität: (1) `entry.img`, (2) `TERM_IMAGES[canon]`, (3) `./pics/<slug>.png`, (4) `./pics/default.png` inkl. einmaligem `onerror`-Handler. `#glossImgZoomBtn` liegt über `.glossMedia` (unterhalb von `#glossClose` / `#glossAudioToggle`) und öffnet via `openGlossLightbox()` `#glossLightboxBack` mit der aktuell geladenen Bildquelle. Der globale `Escape`-Listener priorisiert `closeGlossLightbox()` vor `closeGlossary()`; `closeGlossary()` ruft defensiv `closeGlossLightbox()` auf.
- **Audio-Auflösung (`termAudioUrl(term)`):** Bildet `./audio/<slug>.mp3` unabhängig von `#glossImg`. Beim Öffnen `resetGlossAudio()`; Einblendung von `#glossAudioWrap` und `#glossAudioTrack` erst bei `loadedmetadata`; `#glossAudioToggle` steuert `#glossAudio` (`play`/`pause`), während `play`/`pause`/`timeupdate`/`ended` Icon, Zeit (`#glossAudioTime`) und Fortschrittslinie (`#glossAudioProgress`) aktualisieren. `closeGlossary()` ruft `resetGlossAudio()` auf.

## 7. Bekannte technische Ist-Details / Quirks
- Die 10 Hyong-Diagramme in `TERM_IMAGES` verweisen auf externe URLs (online erforderlich; offline greift `onerror` → `./pics/default.png`).
