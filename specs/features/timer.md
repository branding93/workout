# Feature-Spec: Intervall-Timer & Shadowboxing

- **Bereichs-Präfix:** `REQ-TMR`
- **Primäre Dateien:** [index.html](../../index.html), [app.js](../../app.js), [style.css](../../style.css), `/audio/*`

---

## 1. Zweck & Scope
Stellt in `#view-timer` einen konfigurierbaren Intervall-Timer (Work / Pause / Intervalle) mit SVG-Fortschrittsring, zwei Audio-Modi (**Signal** via WebAudio und **Text** via voraufgenommene MP3-Ansagen) sowie einem visuellen **Shadowboxing**-Modus mit Zielzonen-Silhouette bereit.

---

## 2. Funktionale Anforderungen

| ID | Anforderung |
| --- | --- |
| `REQ-TMR-01` | **Konfigurierbare Intervall-Parameter mit Clamping:** Benutzer konfigurieren `#timer-workSec` (1–3600 s, Default 60), `#timer-restSec` (0–3600 s, Default 30) und `#timer-rounds` (1–200, Default 8). Die Konfiguration inkl. Lautstärke, Audio-Modus und Wort-Auswahl wird unter `TIMER_KEY` (`martial-repertoire-html-v1:timer`) persistiert. |
| `REQ-TMR-02` | **Steuerung & Anzeige:** `#timer-start`, `#timer-pause` und `#timer-reset` steuern den Sekundentakt (`setInterval` 1000 ms). `#timer-display` zeigt `MM:SS`, `#timer-phase` zeigt `WORK`, `PAUSE` oder `-`, `#timer-round` zeigt `<aktuelle Runde> / <Runden>` (bzw. `0 / <Runden>` im Stillstand) und `#timer-ringProgress` visualisiert den Phasenfortschritt als SVG-Kreisring. |
| `REQ-TMR-03` | **Phasen- & Rundenwechsel:** Nach Ablauf von `WORK` wechselt der Timer bei `restSec > 0` in `PAUSE` (`pause_start`); bei `restSec === 0` oder nach Ablauf von `PAUSE` (`pause_end`) wird der Rundenzähler erhöht und ein Runden-Cue ausgelöst. Bei Erreichen von `rounds` stoppt der Timer, spielt `finished` und zeigt den Toast `⏱️ Timer fertig – stark!`. |
| `REQ-TMR-04` | **Audio-Modus „Signal“ (WebAudio):** Bei `#timer-mode-signal` wird `#timer-volWrap` (Lautstärke-Slider `#timer-volume` 0–100 %, Default 25 %, Anzeige `#timer-volumeVal`) eingeblendet und `#timer-ttsWrap` ausgeblendet. Töne werden per WebAudio-Oszillator erzeugt (`round`: 880 Hz square; `pause_start`: 330 Hz sine; `pause_end`: 660 Hz sine; `finished`: 523.25 Hz sawtooth). |
| `REQ-TMR-05` | **Audio-Modus „Text“ (MP3-Ansagen & Callout):** Bei `#timer-mode-text` wird `#timer-ttsWrap` (`#timer-ttsWord`: `Kick!`, `Go!`, `Shadowboxing`) eingeblendet und `#timer-volWrap` ausgeblendet. Beim Runden-Cue spielt `speakWord()` die entsprechende MP3 aus `./audio/<word>.mp3` (`Kick!`, `Hit!`, `Step!`, `Block!`, `Go!`) mit voller Lautstärke (`1.0`), URL-Encoding-Fallback (`%21`) und Überlappungs-Kloning. Einmalig beim Start entsperrt `unlockWordAudio()` die 5 Audio-Dateien für iOS-Browser. Gleichzeitig blendet `showTimerCallout(text)` für 900 ms ein zentriertes Overlay (`#timer-callout`) ein. |
| `REQ-TMR-06` | **Shadowboxing-Modus mit Zielzonen-Silhouette:** Ist `soundMode === 'text'` und `#timer-ttsWord === 'shadow'`, wird `#shadowbox-silhouette-wrap` sichtbar. Bei jedem Runden-Cue wird zufällig ein Kommando aus `['Kick!', 'Block!', 'Step!', 'Hit!']` gewählt und auf `#shadowbox-targetMarker` abgebildet: `Block!` (grün; Zonen `oben`, `mitte`, `unten`, `bein`), `Kick!` (rot; `oben`, `mitte`, `unten`, `bein`), `Hit!` (rot; `oben`, `mitte`, `unten`), `Step!` (kein Marker). Pause, Stop, Reset oder Modus-/Wortwechsel blenden den Marker sofort aus. |
| `REQ-TMR-07` | **Live-Parameter-Vorschau im Stillstand:** Änderungen an `#timer-workSec`, `#timer-restSec` oder `#timer-rounds` im gestoppten/pausierten Zustand aktualisieren sofort die verbleibende Zeit und die Anzeige. |

---

## 3. Wichtige DOM-IDs, Persistenz & Assets
- **DOM-IDs:** `#view-timer`, `#timerPageCard`, `#timer-phase`, `#timer-round`, `#timer-workSec`, `#timer-restSec`, `#timer-rounds`, `#timer-volWrap`, `#timer-volume`, `#timer-volumeVal`, `#timer-modeWrap`, `#timer-mode-signal`, `#timer-mode-text`, `#timer-ttsWrap`, `#timer-ttsWord`, `#timer-start`, `#timer-pause`, `#timer-reset`, `#timer-ring`, `#timer-ringProgress`, `#timer-display`, `#shadowbox-silhouette-wrap`, `#shadowbox-targetMarker`, dynamisch `#timer-callout`
- **Persistenz:** `TIMER_KEY = 'martial-repertoire-html-v1:timer'` (nicht vom globalen `#resetAllBtn` betroffen)
- **Audio-Assets:** `./audio/Kick!.mp3`, `./audio/Go!.mp3`, `./audio/Hit!.mp3`, `./audio/Step!.mp3`, `./audio/Block!.mp3` (weitere Dateien `top.mp3`, `middle.mp3`, `bottom.mp3`, `leg.mp3` liegen im Ordner, werden derzeit vom Timer nicht abgespielt)

---

## 4. Akzeptanzkriterien
- [ ] Starten, Pausieren, Fortsetzen und Zurücksetzen aktualisieren `#timer-display`, `#timer-phase`, `#timer-round` und den SVG-Ring konsistent.
- [ ] Im Modus `Signal` ist der Lautstärke-Slider sichtbar und `Wort` ausgeblendet; im Modus `Text` ist `Wort` sichtbar und der Lautstärke-Slider ausgeblendet.
- [ ] Bei `Text` + `Shadowboxing` erscheint die Silhouette und markiert bei `Kick!`/`Hit!`/`Block!` eine passende Zielzone in Rot/Grün; bei `Step!`, Pause oder Reset verschwindet der Marker.
- [ ] Timer-Einstellungen überleben ein Neuladen der Seite und bleiben nach Klick auf `#resetAllBtn` im Header erhalten.

---

## 5. Bekannte Ist-Details / Quirks
- **Erste Sekunde beim Start:** `timerTick()` dekrementiert `_timer.remaining` erst am Ende des Ticks, wodurch die Startzeit in der ersten Sekunde doppelt angezeigt wird.
- **Doppel-Cue am Rundenende bei `restSec > 0`:** Am Ende der letzten Pause feuern `pause_end` + Runden-Cue direkt vor `finished`.
- **Synchrone Doppel-Beeps:** `pause_start` und `pause_end` rufen `beep()` zweimal unmittelbar hintereinander ohne Verzögerung auf.
- **Shadowboxing-Pulse-Offset (`style.css`):** `@keyframes shadowboxPulse` (bei `prefers-reduced-motion: no-preference`) wendet `translateX(-50%)` zusätzlich zu `margin-left: -14px` an.
- **Statischer HTML-Initialwert:** `#timer-volumeVal` enthält im statischen HTML `25%\` (wird beim Laden durch `timerLoad()` überschrieben).
- **Nicht implementiert:** Keine Stoppuhr, kein Wake Lock, keine Vibration, keine Push-Benachrichtigungen.
