# Feature-Spec: Intervall-Timer & Shadowboxing

- **Bereichs-Präfix:** `REQ-TMR`
- **Struktur:** Teil 1 (Fachliche Spezifikation / Produkt-Doku) · Teil 2 (Technischer Contract für Entwicklung & KI)

---

# Teil 1 – Fachliche Spezifikation (Was & Warum)

> **Nutzer- und Produktperspektive:** Beschreibt Intervall-Steuerung, Audio-Modi und visuelles Shadowboxing ohne Implementierungsdetails. Technische Contracts, DOM-IDs, Frequenzen und Audio-Assets stehen in **Teil 2**.

## 1. Zweck & Nutzen
Stellt einen konfigurierbaren Intervall-Timer für Arbeits- und Pausenphasen bereit – mit visuellem Fortschrittsring, wahlweise akustischen Signaltönen oder gesprochenen Kommando-Ansagen sowie einem visuellen Shadowboxing-Modus mit Zielzonen-Silhouette.

## 2. Fachliche Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-TMR-01` | **Konfigurierbare Intervall-Parameter:** Der Nutzer stellt Arbeitszeit (`1–3.600 s`, Standard `60 s`), Pausenzeit (`0–3.600 s`, Standard `30 s`) und Rundenanzahl (`1–200`, Standard `8`) ein; Eingaben außerhalb der Grenzen werden sicher auf den gültigen Bereich begrenzt. Alle Timer-Einstellungen (inkl. Lautstärke, Audio-Modus und Wort-Auswahl) bleiben über ein Neuladen sowie einen globalen Trainingsplan-Reset hinweg erhalten. |
| `REQ-TMR-02` | **Steuerung & Fortschrittsanzeige:** Über **Start**, **Pause** und **Reset** steuert der Nutzer den Sekundentakt. Angezeigt werden die verbleibende Zeit (`MM:SS`), die aktuelle Phase (*WORK*, *PAUSE* oder *-*, im Stillstand), die aktuelle Runde im Verhältnis zur Gesamtzahl sowie ein kreisförmiger Fortschrittsring für die laufende Phase. |
| `REQ-TMR-03` | **Automatische Phasen- & Rundenwechsel:** Nach Ablauf einer Arbeitsphase wechselt der Timer bei konfigurierter Pausenzeit (`> 0 s`) in die Pause; bei `0 s` Pause oder nach Ablauf der Pause startet die nächste Runde mit einem akustischen Runden-Signal. Nach der letzten Runde stoppt der Timer automatisch, spielt ein Abschlusssignal und zeigt den Hinweis *„⏱️ Timer fertig – stark!“*. |
| `REQ-TMR-04` | **Audio-Modus „Signal“:** Im Modus *Signal* ist der Lautstärkeregler (`0–100 %`, Standard `25 %`) sichtbar und die Wort-Auswahl ausgeblendet. Rundenstart, Pausenbeginn, Pausenende und Trainingsende werden durch klar unterscheidbare Signaltöne angekündigt. |
| `REQ-TMR-05` | **Audio-Modus „Text“ (Ansagen & Einblendung):** Im Modus *Text* ist die Kommando-Auswahl (*Kick!*, *Go!*, *Shadowboxing*) sichtbar und der Lautstärkeregler ausgeblendet. Zu jedem Runden-Cue ertönt eine klare Sprachansage in voller Lautstärke (auch zuverlässig auf mobilen iOS-Browsern) und das gerufene Kommando wird kurzzeitig groß in der Bildschirmmitte eingeblendet. |
| `REQ-TMR-06` | **Shadowboxing-Modus mit Zielzonen-Silhouette:** Ist im Modus *Text* die Option *Shadowboxing* gewählt, erscheint eine Körper-Silhouette. Bei jedem Runden-Cue wählt die App zufällig ein Kommando aus *Kick!*, *Block!*, *Step!* oder *Hit!* und markiert bei Treffer- und Blockkommandos eine passende Zielzone auf der Silhouette (*Block!* in Grün auf oben/mitte/unten/bein; *Kick!* in Rot auf oben/mitte/unten/bein; *Hit!* in Rot auf oben/mitte/unten; *Step!* ohne Marker). Bei Pause, Stop, Reset oder Modus-/Wortwechsel verschwindet der Marker sofort. |
| `REQ-TMR-07` | **Sofortige Vorschau im Stillstand:** Ändert der Nutzer Arbeitszeit, Pausenzeit oder Rundenanzahl im gestoppten oder pausierten Zustand, aktualisieren sich Restzeit, Rundenanzeige und Fortschrittsring unmittelbar. |

## 3. Fachliche Akzeptanzkriterien
- [ ] **AK-1:** Wenn ich den Timer starte, pausiere, fortsetze und zurücksetze, bleiben Zeit, Phase, Rundenzähler und Fortschrittsring jederzeit konsistent.
- [ ] **AK-2:** Wenn ich auf den Modus *Signal* schalte, ist der Lautstärkeregler sichtbar und die Wort-Auswahl ausgeblendet; schalte ich auf *Text*, ist die Wort-Auswahl sichtbar und der Lautstärkeregler ausgeblendet.
- [ ] **AK-3:** Wenn ich *Text* + *Shadowboxing* wähle, erscheint die Silhouette und markiert bei *Kick!*, *Hit!* und *Block!* eine passende Zielzone in Rot bzw. Grün; bei *Step!*, Pause oder Reset verschwindet die Markierung sofort.
- [ ] **AK-4:** Wenn ich meine Timer-Einstellungen ändere, bleiben sie nach einem Neuladen der App und auch nach einem globalen Reset des Trainingsplans erhalten.

---

# Teil 2 – Technischer Contract (Wie)

> **Verbindliche technische Leitplanken** für Umsetzung, Wartung und KI-Agenten (siehe auch [ARCHITECTURE.md](../../ARCHITECTURE.md)).

## 4. Betroffene Dateien, Persistenz & Assets
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [style.css](../../style.css)
- **Persistenz:** `TIMER_KEY = 'martial-repertoire-html-v1:timer'` (vom globalen `#resetAllBtn` ausgenommen)
- **Audio-Assets (`/audio/*`):** `./audio/Kick!.mp3`, `./audio/Go!.mp3`, `./audio/Hit!.mp3`, `./audio/Step!.mp3`, `./audio/Block!.mp3` (weitere Dateien `top.mp3`, `middle.mp3`, `bottom.mp3`, `leg.mp3` liegen im Ordner, werden derzeit vom Timer nicht abgespielt)

## 5. Stabile DOM-IDs & UI-Hooks
- **Container & Status:** `#view-timer`, `#timerPageCard`, `#timer-phase`, `#timer-round`, `#timer-ring`, `#timer-ringProgress`, `#timer-display`
- **Konfiguration & Steuerung:** `#timer-workSec`, `#timer-restSec`, `#timer-rounds`, `#timer-volWrap`, `#timer-volume`, `#timer-volumeVal`, `#timer-modeWrap`, `#timer-mode-signal`, `#timer-mode-text`, `#timer-ttsWrap`, `#timer-ttsWord`, `#timer-start`, `#timer-pause`, `#timer-reset`
- **Shadowboxing & Callout:** `#shadowbox-silhouette-wrap`, `#shadowbox-targetMarker`, dynamisch erzeugtes Overlay `#timer-callout`

## 6. Technische Details & Audio-Synthese
- **Takt & Clamping:** Sekundentakt via `setInterval` (`1000 ms`). Clamping: `#timer-workSec` (`1–3600`, Default `60`), `#timer-restSec` (`0–3600`, Default `30`), `#timer-rounds` (`1–200`, Default `8`). Im Stillstand zeigt `#timer-round` `0 / <Runden>`.
- **Signal-Modus (WebAudio-Oszillator):**
  - `round`: `880 Hz` (`square`)
  - `pause_start`: `330 Hz` (`sine`)
  - `pause_end`: `660 Hz` (`sine`)
  - `finished`: `523.25 Hz` (`sawtooth`)
- **Text-Modus (MP3 & iOS-Unlock):** `speakWord()` spielt `./audio/<word>.mp3` mit Lautstärke `1.0`, URL-Encoding-Fallback (`%21`) und Überlappungs-Kloning. Einmalig beim Start entsperrt `unlockWordAudio()` alle 5 Audio-Dateien für iOS-Browser. `showTimerCallout(text)` blendet `#timer-callout` für `900 ms` ein.
- **Shadowboxing-Logik:** Aktiv bei `soundMode === 'text'` und `#timer-ttsWord === 'shadow'`. Zufallswahl aus `['Kick!', 'Block!', 'Step!', 'Hit!']`.

## 7. Bekannte technische Ist-Details / Quirks
- **Erste Sekunde beim Start:** `timerTick()` dekrementiert `_timer.remaining` erst am Ende des Ticks, wodurch die Startzeit in der ersten Sekunde doppelt angezeigt wird.
- **Doppel-Cue am Rundenende bei `restSec > 0`:** Am Ende der letzten Pause feuern `pause_end` + Runden-Cue direkt vor `finished`.
- **Synchrone Doppel-Beeps:** `pause_start` und `pause_end` rufen `beep()` zweimal unmittelbar hintereinander ohne Verzögerung auf.
- **Shadowboxing-Pulse-Offset (`style.css`):** `@keyframes shadowboxPulse` (bei `prefers-reduced-motion: no-preference`) wendet `translateX(-50%)` zusätzlich zu `margin-left: -14px` an.
- **Statischer HTML-Initialwert:** `#timer-volumeVal` enthält im statischen HTML `25%` (wird beim Laden durch `timerLoad()` überschrieben).
- **Nicht implementiert:** Keine Stoppuhr, kein Wake Lock, keine Vibration, keine Push-Benachrichtigungen.
