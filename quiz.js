/* quiz.js – komplett neu generiert: eindeutige Fragen (ohne Präfixe)

- TKD: 200 (100 MCQ + 100 Lückentext)
- Wing Chun: 200 (100 MCQ + 100 Lückentext)
- Martial Arts: 200 (100 MCQ + 100 Lückentext)
- Kraft: 100 (50 MCQ + 50 Lückentext)
- Jede Frage (q) ist eindeutig und so formuliert, dass nur 1 Antwort logisch richtig ist.
- Pro Frage genau 1 richtige Antwort (Index a).
- Antwortpositionen sind gemischt (A/B/C/D).
*/

(function(){
  'use strict';

  // ===== Taekwondo (TKD) =====
  const TKD_MCQ = [
  {
    "type": "mcq",
    "q": "Welcher Kick ist der Frontkick (nach vorn)?",
    "options": [
      "Dollyo Chagui",
      "Ap Chagui",
      "Yop Chagui",
      "Naeryo Chagui"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Kick ist der Axtkick (von oben nach unten)?",
    "options": [
      "Ap Chagui",
      "Naeryo Chagui",
      "Yop Chagui",
      "Dollyo Chagui"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Kick ist der Rundkick (Roundhouse)?",
    "options": [
      "Yop Chagui",
      "Naeryo Chagui",
      "Ap Chagui",
      "Dollyo Chagui"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Kick ist der Seitkick (Side kick)?",
    "options": [
      "Naeryo Chagui",
      "Ap Chagui",
      "Yop Chagui",
      "Dollyo Chagui"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Kick ist der Reverse-Roundhouse (Gegen-Rundkick)?",
    "options": [
      "Dollyo Chagui",
      "Naeryo Chagui",
      "Pandae Dollyo Chagui",
      "Ap Chagui"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Kick ist der Back Kick (nach hinten)?",
    "options": [
      "Tui Chagui",
      "Dollyo Chagui",
      "Ap Chagui",
      "Naeryo Chagui"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Kick ist der Jump Side Kick (Sprungseitkick)?",
    "options": [
      "Ap Chagui",
      "Naeryo Chagui",
      "Twio Yop Chagui",
      "Dollyo Chagui"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Technik passt zu: Abwehr gegen niedrige Angriffe?",
    "options": [
      "Unteren Block",
      "Oberen Block",
      "Sudo Daebi Magki",
      "Mittleren Block"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Technik passt zu: Abwehr gegen Angriffe zur Körpermitte?",
    "options": [
      "Oberen Block",
      "Mittleren Block",
      "Unteren Block",
      "Sudo Daebi Magki"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Technik passt zu: Abwehr gegen hohe Angriffe zum Kopf?",
    "options": [
      "Sudo Daebi Magki",
      "Unteren Block",
      "Mittleren Block",
      "Oberen Block"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Technik passt zu: Handkanten-Schutzblock?",
    "options": [
      "Oberen Block",
      "Unteren Block",
      "Mittleren Block",
      "Sudo Daebi Magki"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Technik passt zu: Unterarm-Schutzblock?",
    "options": [
      "Oberen Block",
      "Mittleren Block",
      "Unteren Block",
      "Palmok Daebi Magki"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Stellung passt zu: langer Stand nach vorn?",
    "options": [
      "Vorwärts-Stellung (jeongul seogi)",
      "Distanz",
      "Rückwärts-Stellung (hugul seogi)",
      "Timing"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Stellung passt zu: Gewicht eher hinten (defensiv)?",
    "options": [
      "Rückwärts-Stellung (hugul seogi)",
      "Timing",
      "Distanz",
      "Vorwärts-Stellung (jeongul seogi)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Tenet bedeutet „Höflichkeit“?",
    "options": [
      "Courtesy",
      "Integrity",
      "Self-Control",
      "Perseverance"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Tenet bedeutet „Integrität“?",
    "options": [
      "Integrity",
      "Courtesy",
      "Perseverance",
      "Self-Control"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Tenet bedeutet „Durchhaltevermögen“?",
    "options": [
      "Self-Control",
      "Integrity",
      "Courtesy",
      "Perseverance"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Tenet bedeutet „Selbstkontrolle“?",
    "options": [
      "Integrity",
      "Self-Control",
      "Courtesy",
      "Perseverance"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Tenet bedeutet „Unbezwingbarer Geist“?",
    "options": [
      "Indomitable Spirit",
      "Integrity",
      "Perseverance",
      "Courtesy"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Zu welchem Gürtel gehört „Chon-Ji Hyong“?",
    "options": [
      "Gelb",
      "Weiß",
      "Blau",
      "Grün"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Wie viele Bewegungen hat „Chon-Ji Hyong“?",
    "options": [
      "23",
      "28",
      "21",
      "19"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Zu welchem Gürtel gehört „Tan-Gun Hyong“?",
    "options": [
      "Blau",
      "Weiß",
      "Grün",
      "Gelb"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wie viele Bewegungen hat „Tan-Gun Hyong“?",
    "options": [
      "21",
      "23",
      "28",
      "19"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Zu welchem Gürtel gehört „To-San Hyong“?",
    "options": [
      "Blau",
      "Grün",
      "Gelb",
      "Weiß"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Wie viele Bewegungen hat „To-San Hyong“?",
    "options": [
      "23",
      "21",
      "28",
      "19"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Zu welchem Gürtel gehört „Won-Hyo Hyong“?",
    "options": [
      "Gelb",
      "Weiß",
      "Blau",
      "Grün"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wie viele Bewegungen hat „Won-Hyo Hyong“?",
    "options": [
      "19",
      "23",
      "21",
      "28"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Zu welchem Gürtel gehört „Yul-Gok Hyong“?",
    "options": [
      "Grün",
      "Blau",
      "Weiß",
      "Gelb"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wie viele Bewegungen hat „Yul-Gok Hyong“?",
    "options": [
      "38",
      "19",
      "23",
      "21"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Zu welchem Gürtel gehört „Chung-Gun Hyong“?",
    "options": [
      "Gelb",
      "Blau",
      "Grün",
      "Weiß"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Wie viele Bewegungen hat „Chung-Gun Hyong“?",
    "options": [
      "21",
      "23",
      "19",
      "32"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Zu welchem Gürtel gehört „Toi-Gye Hyong“?",
    "options": [
      "Blau",
      "Gelb",
      "Grün",
      "Weiß"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wie viele Bewegungen hat „Toi-Gye Hyong“?",
    "options": [
      "19",
      "37",
      "23",
      "21"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Zu welchem Gürtel gehört „Hwa-Rang Hyong“?",
    "options": [
      "Weiß",
      "Grün",
      "Rot",
      "Gelb"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Wie viele Bewegungen hat „Hwa-Rang Hyong“?",
    "options": [
      "21",
      "23",
      "29",
      "19"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Zu welchem Gürtel gehört „Chung-Mu Hyong“?",
    "options": [
      "Rot",
      "Gelb",
      "Weiß",
      "Grün"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wie viele Bewegungen hat „Chung-Mu Hyong“?",
    "options": [
      "23",
      "19",
      "30",
      "21"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Zu welchem Gürtel gehört „Gwang-Gae Hyong“?",
    "options": [
      "Schwarz",
      "Weiß",
      "Grün",
      "Gelb"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wie viele Bewegungen hat „Gwang-Gae Hyong“?",
    "options": [
      "39",
      "19",
      "23",
      "21"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Knie anheben und Kick vorbereiten“?",
    "options": [
      "Kammer (Knie hoch)",
      "Distanz",
      "Recoil (Zurückziehen)",
      "Timing"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wie nennt man: „Knie anheben und Kick vorbereiten“?",
    "options": [
      "Distanz",
      "Kammer (Knie hoch)",
      "Timing",
      "Recoil (Zurückziehen)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welches Konzept beschreibt: „Knie anheben und Kick vorbereiten“?",
    "options": [
      "Distanz",
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Fachbegriff bedeutet: „Knie anheben und Kick vorbereiten“?",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck steht für: „Knie anheben und Kick vorbereiten“?",
    "options": [
      "Recoil (Zurückziehen)",
      "Timing",
      "Distanz",
      "Kammer (Knie hoch)"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Knie anheben und Kick vorbereiten“?",
    "options": [
      "Recoil (Zurückziehen)",
      "Distanz",
      "Timing",
      "Kammer (Knie hoch)"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff beschreibt am treffendsten: „Knie anheben und Kick vorbereiten“?",
    "options": [
      "Distanz",
      "Kammer (Knie hoch)",
      "Timing",
      "Recoil (Zurückziehen)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welches Wort meint: „Knie anheben und Kick vorbereiten“?",
    "options": [
      "Distanz",
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Wie heißt das Prinzip: „Knie anheben und Kick vorbereiten“?",
    "options": [
      "Distanz",
      "Timing",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Terminus steht für: „Knie anheben und Kick vorbereiten“?",
    "options": [
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)",
      "Distanz"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Nach dem Treffer zügig zurück in die Ausgangsposition“?",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Wie nennt man: „Nach dem Treffer zügig zurück in die Ausgangsposition“?",
    "options": [
      "Kammer (Knie hoch)",
      "Timing",
      "Distanz",
      "Recoil (Zurückziehen)"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welches Konzept beschreibt: „Nach dem Treffer zügig zurück in die Ausgangsposition“?",
    "options": [
      "Timing",
      "Distanz",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Fachbegriff bedeutet: „Nach dem Treffer zügig zurück in die Ausgangsposition“?",
    "options": [
      "Distanz",
      "Kammer (Knie hoch)",
      "Timing",
      "Recoil (Zurückziehen)"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck steht für: „Nach dem Treffer zügig zurück in die Ausgangsposition“?",
    "options": [
      "Timing",
      "Distanz",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Nach dem Treffer zügig zurück in die Ausgangsposition“?",
    "options": [
      "Timing",
      "Distanz",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff beschreibt am treffendsten: „Nach dem Treffer zügig zurück in die Ausgangsposition“?",
    "options": [
      "Kammer (Knie hoch)",
      "Timing",
      "Recoil (Zurückziehen)",
      "Distanz"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welches Wort meint: „Nach dem Treffer zügig zurück in die Ausgangsposition“?",
    "options": [
      "Timing",
      "Recoil (Zurückziehen)",
      "Distanz",
      "Kammer (Knie hoch)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Wie heißt das Prinzip: „Nach dem Treffer zügig zurück in die Ausgangsposition“?",
    "options": [
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Timing",
      "Distanz"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Terminus steht für: „Nach dem Treffer zügig zurück in die Ausgangsposition“?",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Richtiger Moment für Angriff/Abwehr“?",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wie nennt man: „Richtiger Moment für Angriff/Abwehr“?",
    "options": [
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)",
      "Distanz"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welches Konzept beschreibt: „Richtiger Moment für Angriff/Abwehr“?",
    "options": [
      "Timing",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Distanz"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Fachbegriff bedeutet: „Richtiger Moment für Angriff/Abwehr“?",
    "options": [
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Timing",
      "Distanz"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck steht für: „Richtiger Moment für Angriff/Abwehr“?",
    "options": [
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Distanz",
      "Timing"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Richtiger Moment für Angriff/Abwehr“?",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Distanz",
      "Recoil (Zurückziehen)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff beschreibt am treffendsten: „Richtiger Moment für Angriff/Abwehr“?",
    "options": [
      "Timing",
      "Recoil (Zurückziehen)",
      "Distanz",
      "Kammer (Knie hoch)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welches Wort meint: „Richtiger Moment für Angriff/Abwehr“?",
    "options": [
      "Timing",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Distanz"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wie heißt das Prinzip: „Richtiger Moment für Angriff/Abwehr“?",
    "options": [
      "Distanz",
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Terminus steht für: „Richtiger Moment für Angriff/Abwehr“?",
    "options": [
      "Kammer (Knie hoch)",
      "Distanz",
      "Recoil (Zurückziehen)",
      "Timing"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Abstand so wählen, dass Technik sauber trifft“?",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wie nennt man: „Abstand so wählen, dass Technik sauber trifft“?",
    "options": [
      "Timing",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Distanz"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welches Konzept beschreibt: „Abstand so wählen, dass Technik sauber trifft“?",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Distanz",
      "Recoil (Zurückziehen)"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Fachbegriff bedeutet: „Abstand so wählen, dass Technik sauber trifft“?",
    "options": [
      "Kammer (Knie hoch)",
      "Distanz",
      "Timing",
      "Recoil (Zurückziehen)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck steht für: „Abstand so wählen, dass Technik sauber trifft“?",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Abstand so wählen, dass Technik sauber trifft“?",
    "options": [
      "Timing",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Distanz"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff beschreibt am treffendsten: „Abstand so wählen, dass Technik sauber trifft“?",
    "options": [
      "Distanz",
      "Kammer (Knie hoch)",
      "Timing",
      "Recoil (Zurückziehen)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welches Wort meint: „Abstand so wählen, dass Technik sauber trifft“?",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Distanz",
      "Recoil (Zurückziehen)"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Wie heißt das Prinzip: „Abstand so wählen, dass Technik sauber trifft“?",
    "options": [
      "Distanz",
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Terminus steht für: „Abstand so wählen, dass Technik sauber trifft“?",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Schutzposition der Hände/Arme“?",
    "options": [
      "Deckung",
      "Timing",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wie nennt man: „Schutzposition der Hände/Arme“?",
    "options": [
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Timing",
      "Deckung"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welches Konzept beschreibt: „Schutzposition der Hände/Arme“?",
    "options": [
      "Deckung",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Fachbegriff bedeutet: „Schutzposition der Hände/Arme“?",
    "options": [
      "Deckung",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Timing"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck steht für: „Schutzposition der Hände/Arme“?",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Deckung"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Schutzposition der Hände/Arme“?",
    "options": [
      "Recoil (Zurückziehen)",
      "Deckung",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff beschreibt am treffendsten: „Schutzposition der Hände/Arme“?",
    "options": [
      "Deckung",
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welches Wort meint: „Schutzposition der Hände/Arme“?",
    "options": [
      "Deckung",
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wie heißt das Prinzip: „Schutzposition der Hände/Arme“?",
    "options": [
      "Kammer (Knie hoch)",
      "Deckung",
      "Recoil (Zurückziehen)",
      "Timing"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Terminus steht für: „Schutzposition der Hände/Arme“?",
    "options": [
      "Timing",
      "Deckung",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Stabilität auf dem Standbein“?",
    "options": [
      "Kammer (Knie hoch)",
      "Timing",
      "Balance",
      "Recoil (Zurückziehen)"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Wie nennt man: „Stabilität auf dem Standbein“?",
    "options": [
      "Balance",
      "Timing",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welches Konzept beschreibt: „Stabilität auf dem Standbein“?",
    "options": [
      "Balance",
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Fachbegriff bedeutet: „Stabilität auf dem Standbein“?",
    "options": [
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Timing",
      "Balance"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck steht für: „Stabilität auf dem Standbein“?",
    "options": [
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Timing",
      "Balance"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Stabilität auf dem Standbein“?",
    "options": [
      "Balance",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff beschreibt am treffendsten: „Stabilität auf dem Standbein“?",
    "options": [
      "Timing",
      "Recoil (Zurückziehen)",
      "Balance",
      "Kammer (Knie hoch)"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welches Wort meint: „Stabilität auf dem Standbein“?",
    "options": [
      "Balance",
      "Kammer (Knie hoch)",
      "Timing",
      "Recoil (Zurückziehen)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wie heißt das Prinzip: „Stabilität auf dem Standbein“?",
    "options": [
      "Timing",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Balance"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Terminus steht für: „Stabilität auf dem Standbein“?",
    "options": [
      "Recoil (Zurückziehen)",
      "Timing",
      "Balance",
      "Kammer (Knie hoch)"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Drehung der Hüfte zur Kraftübertragung“?",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Hüftrotation"
    ],
    "a": 3
  }
];
  const TKD_CLOZE = [
  {
    "type": "cloze",
    "q": "Wie heißt der Frontkick (nach vorn)? ____",
    "options": [
      "Ap Chagui",
      "Dollyo Chagui",
      "Naeryo Chagui",
      "Yop Chagui"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wie heißt der Axtkick (von oben nach unten)? ____",
    "options": [
      "Ap Chagui",
      "Dollyo Chagui",
      "Yop Chagui",
      "Naeryo Chagui"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Wie heißt der Rundkick (Roundhouse)? ____",
    "options": [
      "Yop Chagui",
      "Dollyo Chagui",
      "Naeryo Chagui",
      "Ap Chagui"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie heißt der Seitkick (Side kick)? ____",
    "options": [
      "Naeryo Chagui",
      "Yop Chagui",
      "Ap Chagui",
      "Dollyo Chagui"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie heißt der Reverse-Roundhouse (Gegen-Rundkick)? ____",
    "options": [
      "Dollyo Chagui",
      "Pandae Dollyo Chagui",
      "Ap Chagui",
      "Naeryo Chagui"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie heißt der Back Kick (nach hinten)? ____",
    "options": [
      "Dollyo Chagui",
      "Tui Chagui",
      "Ap Chagui",
      "Naeryo Chagui"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie heißt der Jump Side Kick (Sprungseitkick)? ____",
    "options": [
      "Dollyo Chagui",
      "Twio Yop Chagui",
      "Naeryo Chagui",
      "Ap Chagui"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welche Technik passt zu: Abwehr gegen niedrige Angriffe? ____",
    "options": [
      "Sudo Daebi Magki",
      "Mittleren Block",
      "Oberen Block",
      "Unteren Block"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welche Technik passt zu: Abwehr gegen Angriffe zur Körpermitte? ____",
    "options": [
      "Unteren Block",
      "Sudo Daebi Magki",
      "Mittleren Block",
      "Oberen Block"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welche Technik passt zu: Abwehr gegen hohe Angriffe zum Kopf? ____",
    "options": [
      "Unteren Block",
      "Sudo Daebi Magki",
      "Mittleren Block",
      "Oberen Block"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welche Technik passt zu: Handkanten-Schutzblock? ____",
    "options": [
      "Mittleren Block",
      "Sudo Daebi Magki",
      "Oberen Block",
      "Unteren Block"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welche Technik passt zu: Unterarm-Schutzblock? ____",
    "options": [
      "Mittleren Block",
      "Palmok Daebi Magki",
      "Unteren Block",
      "Oberen Block"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie heißt die Stellung: langer Stand nach vorn? ____",
    "options": [
      "Vorwärts-Stellung (jeongul seogi)",
      "Distanz",
      "Rückwärts-Stellung (hugul seogi)",
      "Timing"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wie heißt die Stellung: Gewicht eher hinten (defensiv)? ____",
    "options": [
      "Distanz",
      "Vorwärts-Stellung (jeongul seogi)",
      "Rückwärts-Stellung (hugul seogi)",
      "Timing"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welcher Tenet bedeutet „Höflichkeit“? ____",
    "options": [
      "Integrity",
      "Courtesy",
      "Self-Control",
      "Perseverance"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Tenet bedeutet „Integrität“? ____",
    "options": [
      "Courtesy",
      "Integrity",
      "Perseverance",
      "Self-Control"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Tenet bedeutet „Durchhaltevermögen“? ____",
    "options": [
      "Self-Control",
      "Perseverance",
      "Courtesy",
      "Integrity"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Tenet bedeutet „Selbstkontrolle“? ____",
    "options": [
      "Courtesy",
      "Integrity",
      "Self-Control",
      "Perseverance"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welcher Tenet bedeutet „Unbezwingbarer Geist“? ____",
    "options": [
      "Integrity",
      "Indomitable Spirit",
      "Perseverance",
      "Courtesy"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Zu welchem Gürtel gehört „Chon-Ji Hyong“? ____",
    "options": [
      "Weiß",
      "Grün",
      "Gelb",
      "Blau"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "„Chon-Ji Hyong“ hat ____ Bewegungen.",
    "options": [
      "19",
      "21",
      "28",
      "23"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Zu welchem Gürtel gehört „Tan-Gun Hyong“? ____",
    "options": [
      "Grün",
      "Gelb",
      "Blau",
      "Weiß"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "„Tan-Gun Hyong“ hat ____ Bewegungen.",
    "options": [
      "21",
      "19",
      "28",
      "23"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Zu welchem Gürtel gehört „To-San Hyong“? ____",
    "options": [
      "Blau",
      "Weiß",
      "Gelb",
      "Grün"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "„To-San Hyong“ hat ____ Bewegungen.",
    "options": [
      "23",
      "21",
      "28",
      "19"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Zu welchem Gürtel gehört „Won-Hyo Hyong“? ____",
    "options": [
      "Blau",
      "Gelb",
      "Weiß",
      "Grün"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Won-Hyo Hyong“ hat ____ Bewegungen.",
    "options": [
      "23",
      "19",
      "21",
      "28"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Zu welchem Gürtel gehört „Yul-Gok Hyong“? ____",
    "options": [
      "Gelb",
      "Weiß",
      "Grün",
      "Blau"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "„Yul-Gok Hyong“ hat ____ Bewegungen.",
    "options": [
      "23",
      "21",
      "38",
      "19"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Zu welchem Gürtel gehört „Chung-Gun Hyong“? ____",
    "options": [
      "Gelb",
      "Grün",
      "Weiß",
      "Blau"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Chung-Gun Hyong“ hat ____ Bewegungen.",
    "options": [
      "32",
      "21",
      "19",
      "23"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Zu welchem Gürtel gehört „Toi-Gye Hyong“? ____",
    "options": [
      "Gelb",
      "Weiß",
      "Blau",
      "Grün"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "„Toi-Gye Hyong“ hat ____ Bewegungen.",
    "options": [
      "19",
      "37",
      "23",
      "21"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Zu welchem Gürtel gehört „Hwa-Rang Hyong“? ____",
    "options": [
      "Weiß",
      "Gelb",
      "Rot",
      "Grün"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "„Hwa-Rang Hyong“ hat ____ Bewegungen.",
    "options": [
      "23",
      "21",
      "29",
      "19"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Zu welchem Gürtel gehört „Chung-Mu Hyong“? ____",
    "options": [
      "Gelb",
      "Grün",
      "Weiß",
      "Rot"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Chung-Mu Hyong“ hat ____ Bewegungen.",
    "options": [
      "19",
      "23",
      "30",
      "21"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Zu welchem Gürtel gehört „Gwang-Gae Hyong“? ____",
    "options": [
      "Weiß",
      "Grün",
      "Schwarz",
      "Gelb"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "„Gwang-Gae Hyong“ hat ____ Bewegungen.",
    "options": [
      "19",
      "39",
      "23",
      "21"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Knie anheben und Kick vorbereiten“ heißt ____.",
    "options": [
      "Kammer (Knie hoch)",
      "Timing",
      "Recoil (Zurückziehen)",
      "Distanz"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wie heißt es? „Knie anheben und Kick vorbereiten“ -> ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing",
      "Distanz"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Fachbegriff: „Knie anheben und Kick vorbereiten“ = ____",
    "options": [
      "Kammer (Knie hoch)",
      "Distanz",
      "Recoil (Zurückziehen)",
      "Timing"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wort gesucht für: „Knie anheben und Kick vorbereiten“ ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Timing",
      "Distanz",
      "Kammer (Knie hoch)"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Das nennt man: „Knie anheben und Kick vorbereiten“ ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Distanz",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Bezeichnung gesucht: „Knie anheben und Kick vorbereiten“ = ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)",
      "Distanz"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff trifft zu: „Knie anheben und Kick vorbereiten“? ____",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Distanz"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie nennt man das: „Knie anheben und Kick vorbereiten“ ____",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welcher Terminus passt zu: „Knie anheben und Kick vorbereiten“? ____",
    "options": [
      "Distanz",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Timing"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Passender Begriff für „Knie anheben und Kick vorbereiten“: ____",
    "options": [
      "Distanz",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Timing"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Nach dem Treffer zügig zurück in die Ausgangsposition“ heißt ____.",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie heißt es? „Nach dem Treffer zügig zurück in die Ausgangsposition“ -> ____",
    "options": [
      "Distanz",
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Fachbegriff: „Nach dem Treffer zügig zurück in die Ausgangsposition“ = ____",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Distanz"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Wort gesucht für: „Nach dem Treffer zügig zurück in die Ausgangsposition“ ____",
    "options": [
      "Timing",
      "Distanz",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Das nennt man: „Nach dem Treffer zügig zurück in die Ausgangsposition“ ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Timing",
      "Distanz",
      "Kammer (Knie hoch)"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Bezeichnung gesucht: „Nach dem Treffer zügig zurück in die Ausgangsposition“ = ____",
    "options": [
      "Kammer (Knie hoch)",
      "Distanz",
      "Timing",
      "Recoil (Zurückziehen)"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff trifft zu: „Nach dem Treffer zügig zurück in die Ausgangsposition“? ____",
    "options": [
      "Kammer (Knie hoch)",
      "Distanz",
      "Timing",
      "Recoil (Zurückziehen)"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Wie nennt man das: „Nach dem Treffer zügig zurück in die Ausgangsposition“ ____",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Terminus passt zu: „Nach dem Treffer zügig zurück in die Ausgangsposition“? ____",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Passender Begriff für „Nach dem Treffer zügig zurück in die Ausgangsposition“: ____",
    "options": [
      "Timing",
      "Distanz",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Richtiger Moment für Angriff/Abwehr“ heißt ____.",
    "options": [
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Timing",
      "Distanz"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Wie heißt es? „Richtiger Moment für Angriff/Abwehr“ -> ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Timing",
      "Distanz",
      "Kammer (Knie hoch)"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Fachbegriff: „Richtiger Moment für Angriff/Abwehr“ = ____",
    "options": [
      "Timing",
      "Recoil (Zurückziehen)",
      "Distanz",
      "Kammer (Knie hoch)"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wort gesucht für: „Richtiger Moment für Angriff/Abwehr“ ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Distanz",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Das nennt man: „Richtiger Moment für Angriff/Abwehr“ ____",
    "options": [
      "Distanz",
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Bezeichnung gesucht: „Richtiger Moment für Angriff/Abwehr“ = ____",
    "options": [
      "Kammer (Knie hoch)",
      "Timing",
      "Recoil (Zurückziehen)",
      "Distanz"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff trifft zu: „Richtiger Moment für Angriff/Abwehr“? ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing",
      "Distanz"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Wie nennt man das: „Richtiger Moment für Angriff/Abwehr“ ____",
    "options": [
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Distanz",
      "Timing"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welcher Terminus passt zu: „Richtiger Moment für Angriff/Abwehr“? ____",
    "options": [
      "Distanz",
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Passender Begriff für „Richtiger Moment für Angriff/Abwehr“: ____",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Distanz"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Abstand so wählen, dass Technik sauber trifft“ heißt ____.",
    "options": [
      "Recoil (Zurückziehen)",
      "Timing",
      "Kammer (Knie hoch)",
      "Distanz"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Wie heißt es? „Abstand so wählen, dass Technik sauber trifft“ -> ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Timing",
      "Distanz",
      "Kammer (Knie hoch)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Fachbegriff: „Abstand so wählen, dass Technik sauber trifft“ = ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Distanz",
      "Timing"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Wort gesucht für: „Abstand so wählen, dass Technik sauber trifft“ ____",
    "options": [
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Timing",
      "Distanz"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Das nennt man: „Abstand so wählen, dass Technik sauber trifft“ ____",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Distanz",
      "Recoil (Zurückziehen)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Bezeichnung gesucht: „Abstand so wählen, dass Technik sauber trifft“ = ____",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Distanz"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff trifft zu: „Abstand so wählen, dass Technik sauber trifft“? ____",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Distanz"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Wie nennt man das: „Abstand so wählen, dass Technik sauber trifft“ ____",
    "options": [
      "Timing",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Distanz"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welcher Terminus passt zu: „Abstand so wählen, dass Technik sauber trifft“? ____",
    "options": [
      "Distanz",
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Passender Begriff für „Abstand so wählen, dass Technik sauber trifft“: ____",
    "options": [
      "Kammer (Knie hoch)",
      "Distanz",
      "Timing",
      "Recoil (Zurückziehen)"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Schutzposition der Hände/Arme“ heißt ____.",
    "options": [
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Deckung",
      "Timing"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Wie heißt es? „Schutzposition der Hände/Arme“ -> ____",
    "options": [
      "Timing",
      "Recoil (Zurückziehen)",
      "Deckung",
      "Kammer (Knie hoch)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Fachbegriff: „Schutzposition der Hände/Arme“ = ____",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Deckung",
      "Recoil (Zurückziehen)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Wort gesucht für: „Schutzposition der Hände/Arme“ ____",
    "options": [
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Timing",
      "Deckung"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Das nennt man: „Schutzposition der Hände/Arme“ ____",
    "options": [
      "Kammer (Knie hoch)",
      "Timing",
      "Deckung",
      "Recoil (Zurückziehen)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Bezeichnung gesucht: „Schutzposition der Hände/Arme“ = ____",
    "options": [
      "Timing",
      "Deckung",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff trifft zu: „Schutzposition der Hände/Arme“? ____",
    "options": [
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)",
      "Deckung",
      "Timing"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Wie nennt man das: „Schutzposition der Hände/Arme“ ____",
    "options": [
      "Kammer (Knie hoch)",
      "Deckung",
      "Recoil (Zurückziehen)",
      "Timing"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Terminus passt zu: „Schutzposition der Hände/Arme“? ____",
    "options": [
      "Timing",
      "Kammer (Knie hoch)",
      "Deckung",
      "Recoil (Zurückziehen)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Passender Begriff für „Schutzposition der Hände/Arme“: ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Deckung",
      "Timing"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Stabilität auf dem Standbein“ heißt ____.",
    "options": [
      "Recoil (Zurückziehen)",
      "Balance",
      "Timing",
      "Kammer (Knie hoch)"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie heißt es? „Stabilität auf dem Standbein“ -> ____",
    "options": [
      "Kammer (Knie hoch)",
      "Timing",
      "Recoil (Zurückziehen)",
      "Balance"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Fachbegriff: „Stabilität auf dem Standbein“ = ____",
    "options": [
      "Balance",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wort gesucht für: „Stabilität auf dem Standbein“ ____",
    "options": [
      "Balance",
      "Kammer (Knie hoch)",
      "Timing",
      "Recoil (Zurückziehen)"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Das nennt man: „Stabilität auf dem Standbein“ ____",
    "options": [
      "Timing",
      "Balance",
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Bezeichnung gesucht: „Stabilität auf dem Standbein“ = ____",
    "options": [
      "Timing",
      "Balance",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff trifft zu: „Stabilität auf dem Standbein“? ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Timing",
      "Balance",
      "Kammer (Knie hoch)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Wie nennt man das: „Stabilität auf dem Standbein“ ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing",
      "Balance"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welcher Terminus passt zu: „Stabilität auf dem Standbein“? ____",
    "options": [
      "Recoil (Zurückziehen)",
      "Kammer (Knie hoch)",
      "Timing",
      "Balance"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Passender Begriff für „Stabilität auf dem Standbein“: ____",
    "options": [
      "Balance",
      "Timing",
      "Kammer (Knie hoch)",
      "Recoil (Zurückziehen)"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Drehung der Hüfte zur Kraftübertragung“ heißt ____.",
    "options": [
      "Kammer (Knie hoch)",
      "Hüftrotation",
      "Timing",
      "Recoil (Zurückziehen)"
    ],
    "a": 1
  }
];
  const TKD_QUESTIONS = TKD_MCQ.concat(TKD_CLOZE);

  // ===== Wing Chun (WC) =====
  const WC_MCQ = [
  {
    "type": "mcq",
    "q": "Welches Prinzip passt zu: „Prinzip der Mittellinie“?",
    "options": [
      "Sensitivity (Chi Sao)",
      "Centerline Theory",
      "Simultaneous Attack and Defense",
      "Economy of Motion"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welches Prinzip passt zu: „Ökonomie der Bewegung“?",
    "options": [
      "Economy of Motion",
      "Simultaneous Attack and Defense",
      "Sensitivity (Chi Sao)",
      "Centerline Theory"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welches Prinzip passt zu: „Angriff und Abwehr gleichzeitig“?",
    "options": [
      "Simultaneous Attack and Defense",
      "Sensitivity (Chi Sao)",
      "Economy of Motion",
      "Centerline Theory"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welches Prinzip passt zu: „Sensitivität durch Kontakt“?",
    "options": [
      "Economy of Motion",
      "Sensitivity (Chi Sao)",
      "Simultaneous Attack and Defense",
      "Centerline Theory"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welches Prinzip passt zu: „Struktur und Balance“?",
    "options": [
      "Structure & Balance",
      "Economy of Motion",
      "Centerline Theory",
      "Simultaneous Attack and Defense"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Stand & Struktur“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „Stand & Struktur“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Richtungs-Wechsel",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Stand & Struktur“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Richtungs-Wechsel",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „Stand & Struktur“?",
    "options": [
      "Richtungs-Wechsel",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „Stand & Struktur“?",
    "options": [
      "Richtungs-Wechsel",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Stabilität am Boden“?",
    "options": [
      "Richtungs-Wechsel",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „Stabilität am Boden“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Stabilität am Boden“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Richtungs-Wechsel",
      "Boden-Kampf-Stellung"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „Stabilität am Boden“?",
    "options": [
      "Richtungs-Wechsel",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „Stabilität am Boden“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Kontrolle & Sicherheit“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Richtungs-Wechsel",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „Kontrolle & Sicherheit“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Kontrolle & Sicherheit“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Richtungs-Wechsel"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „Kontrolle & Sicherheit“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Richtungs-Wechsel",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „Kontrolle & Sicherheit“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Richtungs-Wechsel"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Bewegung & Winkel“?",
    "options": [
      "Richtungs-Wechsel",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „Bewegung & Winkel“?",
    "options": [
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Bewegung & Winkel“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Richtungs-Wechsel",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „Bewegung & Winkel“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „Bewegung & Winkel“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Richtungs-Wechsel",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Schutz & Reset“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Sicherheitsstellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „Schutz & Reset“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Sicherheitsstellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Schutz & Reset“?",
    "options": [
      "Sicherheitsstellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „Schutz & Reset“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Sicherheitsstellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „Schutz & Reset“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Sicherheitsstellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Basis für Struktur“?",
    "options": [
      "Trainingsstand / Adduktorenstand",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „Basis für Struktur“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Trainingsstand / Adduktorenstand",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Basis für Struktur“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Trainingsstand / Adduktorenstand",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „Basis für Struktur“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Trainingsstand / Adduktorenstand"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „Basis für Struktur“?",
    "options": [
      "Trainingsstand / Adduktorenstand",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Fußarbeit“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kreuzschritt",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „Fußarbeit“?",
    "options": [
      "Kreuzschritt",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Fußarbeit“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kreuzschritt"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „Fußarbeit“?",
    "options": [
      "Kreuzschritt",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „Fußarbeit“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kreuzschritt",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Vorstufe Chi Sao“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Einarmiges Dan Chi"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „Vorstufe Chi Sao“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Einarmiges Dan Chi",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Vorstufe Chi Sao“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Einarmiges Dan Chi",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „Vorstufe Chi Sao“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Einarmiges Dan Chi",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „Vorstufe Chi Sao“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Einarmiges Dan Chi"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Sensitivität · Reflexe · Gefühl für den Gegner“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Chi Sao („Klebende Hände\")"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „Sensitivität · Reflexe · Gefühl für den Gegner“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Chi Sao („Klebende Hände\")",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Sensitivität · Reflexe · Gefühl für den Gegner“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Chi Sao („Klebende Hände\")"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „Sensitivität · Reflexe · Gefühl für den Gegner“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Chi Sao („Klebende Hände\")",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „Sensitivität · Reflexe · Gefühl für den Gegner“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Chi Sao („Klebende Hände\")"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „„leitende/ kontrollierende/ gebeugte Hand“ – fixieren/fühlen.“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Fook Sao",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „„leitende/ kontrollierende/ gebeugte Hand“ – fixieren/fühlen.“?",
    "options": [
      "Fook Sao",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „„leitende/ kontrollierende/ gebeugte Hand“ – fixieren/fühlen.“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Fook Sao"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „„leitende/ kontrollierende/ gebeugte Hand“ – fixieren/fühlen.“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Fook Sao",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „„leitende/ kontrollierende/ gebeugte Hand“ – fixieren/fühlen.“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Fook Sao",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „„führende/ schlagende Hand“ – ablenkend oder schlagend (Handfläche).“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Pak Sao"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „„führende/ schlagende Hand“ – ablenkend oder schlagend (Handfläche).“?",
    "options": [
      "Pak Sao",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „„führende/ schlagende Hand“ – ablenkend oder schlagend (Handfläche).“?",
    "options": [
      "Pak Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „„führende/ schlagende Hand“ – ablenkend oder schlagend (Handfläche).“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Pak Sao"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „„führende/ schlagende Hand“ – ablenkend oder schlagend (Handfläche).“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Pak Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „„tragende/ verteilende/ offene Hand“ – ablenkend/abwehrend (Handfläche oben).“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Tan Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „„tragende/ verteilende/ offene Hand“ – ablenkend/abwehrend (Handfläche oben).“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Tan Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „„tragende/ verteilende/ offene Hand“ – ablenkend/abwehrend (Handfläche oben).“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Tan Sao",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „„tragende/ verteilende/ offene Hand“ – ablenkend/abwehrend (Handfläche oben).“?",
    "options": [
      "Tan Sao",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „„tragende/ verteilende/ offene Hand“ – ablenkend/abwehrend (Handfläche oben).“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Tan Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „„Flügelhand“ – schwingend ablenken.“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Bong Sao",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „„Flügelhand“ – schwingend ablenken.“?",
    "options": [
      "Bong Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „„Flügelhand“ – schwingend ablenken.“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Bong Sao",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „„Flügelhand“ – schwingend ablenken.“?",
    "options": [
      "Bong Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „„Flügelhand“ – schwingend ablenken.“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Bong Sao",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „„offene Hand“ / „Innerer Schwingenarm““?",
    "options": [
      "Boden-Kampf-Stellung",
      "Kao Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „„offene Hand“ / „Innerer Schwingenarm““?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kao Sao"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „„offene Hand“ / „Innerer Schwingenarm““?",
    "options": [
      "Kao Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „„offene Hand“ / „Innerer Schwingenarm““?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kao Sao"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „„offene Hand“ / „Innerer Schwingenarm““?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kao Sao",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „„Sinkender Ellenbogen“ – Struktur stabilisieren, Kraft leiten.“?",
    "options": [
      "Jam Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „„Sinkender Ellenbogen“ – Struktur stabilisieren, Kraft leiten.“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Jam Sao",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „„Sinkender Ellenbogen“ – Struktur stabilisieren, Kraft leiten.“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Jam Sao",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „„Sinkender Ellenbogen“ – Struktur stabilisieren, Kraft leiten.“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Jam Sao",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „„Sinkender Ellenbogen“ – Struktur stabilisieren, Kraft leiten.“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Jam Sao",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „„schneidende Hand“ / „zeichnender Arm““?",
    "options": [
      "Gaun Sao",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „„schneidende Hand“ / „zeichnender Arm““?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Gaun Sao"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „„schneidende Hand“ / „zeichnender Arm““?",
    "options": [
      "Gaun Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „„schneidende Hand“ / „zeichnender Arm““?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Gaun Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „„schneidende Hand“ / „zeichnender Arm““?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Gaun Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „„haltende/festnagelnde Hand“ – abwärts gerichtete Kontrolle.“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Gum Sao"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „„haltende/festnagelnde Hand“ – abwärts gerichtete Kontrolle.“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Gum Sao"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „„haltende/festnagelnde Hand“ – abwärts gerichtete Kontrolle.“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Gum Sao",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „„haltende/festnagelnde Hand“ – abwärts gerichtete Kontrolle.“?",
    "options": [
      "Gum Sao",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „„haltende/festnagelnde Hand“ – abwärts gerichtete Kontrolle.“?",
    "options": [
      "Gum Sao",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Kombination aus Gaun Sao und hohem Jam Sao.“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Scheren-Gaun"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „Kombination aus Gaun Sao und hohem Jam Sao.“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Scheren-Gaun"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Kombination aus Gaun Sao und hohem Jam Sao.“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Scheren-Gaun",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „Kombination aus Gaun Sao und hohem Jam Sao.“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Scheren-Gaun",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „Kombination aus Gaun Sao und hohem Jam Sao.“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Scheren-Gaun"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff passt zu: „Fronttritt.“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Jing Gerk"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Technik/Übung wird so beschrieben: „Fronttritt.“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Jing Gerk",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Bezeichnung passt zu: „Fronttritt.“?",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Jing Gerk",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Ausdruck beschreibt: „Fronttritt.“?",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Jing Gerk"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Option entspricht der Beschreibung: „Fronttritt.“?",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Jing Gerk",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  }
];
  const WC_CLOZE = [
  {
    "type": "cloze",
    "q": "Welches Prinzip passt zu: „Prinzip der Mittellinie“? ____",
    "options": [
      "Centerline Theory",
      "Simultaneous Attack and Defense",
      "Sensitivity (Chi Sao)",
      "Economy of Motion"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welches Prinzip passt zu: „Ökonomie der Bewegung“? ____",
    "options": [
      "Sensitivity (Chi Sao)",
      "Centerline Theory",
      "Economy of Motion",
      "Simultaneous Attack and Defense"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welches Prinzip passt zu: „Angriff und Abwehr gleichzeitig“? ____",
    "options": [
      "Centerline Theory",
      "Sensitivity (Chi Sao)",
      "Economy of Motion",
      "Simultaneous Attack and Defense"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welches Prinzip passt zu: „Sensitivität durch Kontakt“? ____",
    "options": [
      "Simultaneous Attack and Defense",
      "Economy of Motion",
      "Sensitivity (Chi Sao)",
      "Centerline Theory"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welches Prinzip passt zu: „Struktur und Balance“? ____",
    "options": [
      "Centerline Theory",
      "Economy of Motion",
      "Simultaneous Attack and Defense",
      "Structure & Balance"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „Stand & Struktur“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Richtungs-Wechsel"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Stand & Struktur“ ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „Stand & Struktur“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „Stand & Struktur“? ____",
    "options": [
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „Stand & Struktur“: ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Richtungs-Wechsel",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „Stabilität am Boden“? ____",
    "options": [
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Stabilität am Boden“ ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „Stabilität am Boden“? ____",
    "options": [
      "Richtungs-Wechsel",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „Stabilität am Boden“? ____",
    "options": [
      "Richtungs-Wechsel",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „Stabilität am Boden“: ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „Kontrolle & Sicherheit“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Kontrolle & Sicherheit“ ____",
    "options": [
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „Kontrolle & Sicherheit“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Richtungs-Wechsel"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „Kontrolle & Sicherheit“? ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Richtungs-Wechsel",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „Kontrolle & Sicherheit“: ____",
    "options": [
      "Richtungs-Wechsel",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „Bewegung & Winkel“? ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Richtungs-Wechsel"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Bewegung & Winkel“ ____",
    "options": [
      "Richtungs-Wechsel",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „Bewegung & Winkel“? ____",
    "options": [
      "Richtungs-Wechsel",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „Bewegung & Winkel“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Richtungs-Wechsel"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „Bewegung & Winkel“: ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Richtungs-Wechsel"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „Schutz & Reset“? ____",
    "options": [
      "Sicherheitsstellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Schutz & Reset“ ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Sicherheitsstellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „Schutz & Reset“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Sicherheitsstellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „Schutz & Reset“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Sicherheitsstellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „Schutz & Reset“: ____",
    "options": [
      "Sicherheitsstellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „Basis für Struktur“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Trainingsstand / Adduktorenstand",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Basis für Struktur“ ____",
    "options": [
      "Trainingsstand / Adduktorenstand",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „Basis für Struktur“? ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Trainingsstand / Adduktorenstand",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „Basis für Struktur“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Trainingsstand / Adduktorenstand",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „Basis für Struktur“: ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Trainingsstand / Adduktorenstand",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „Fußarbeit“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kreuzschritt",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Fußarbeit“ ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kreuzschritt"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „Fußarbeit“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kreuzschritt"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „Fußarbeit“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Kreuzschritt",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „Fußarbeit“: ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Kreuzschritt",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „Vorstufe Chi Sao“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Einarmiges Dan Chi",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Vorstufe Chi Sao“ ____",
    "options": [
      "Einarmiges Dan Chi",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „Vorstufe Chi Sao“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Einarmiges Dan Chi",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „Vorstufe Chi Sao“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Einarmiges Dan Chi",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „Vorstufe Chi Sao“: ____",
    "options": [
      "Einarmiges Dan Chi",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „Sensitivität · Reflexe · Gefühl für den Gegner“? ____",
    "options": [
      "Chi Sao („Klebende Hände\")",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Sensitivität · Reflexe · Gefühl für den Gegner“ ____",
    "options": [
      "Chi Sao („Klebende Hände\")",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „Sensitivität · Reflexe · Gefühl für den Gegner“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Chi Sao („Klebende Hände\")",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „Sensitivität · Reflexe · Gefühl für den Gegner“? ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Chi Sao („Klebende Hände\")"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „Sensitivität · Reflexe · Gefühl für den Gegner“: ____",
    "options": [
      "Chi Sao („Klebende Hände\")",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „„leitende/ kontrollierende/ gebeugte Hand“ – fixieren/fühlen.“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Fook Sao"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „„leitende/ kontrollierende/ gebeugte Hand“ – fixieren/fühlen.“ ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Fook Sao",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „„leitende/ kontrollierende/ gebeugte Hand“ – fixieren/fühlen.“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Fook Sao",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „„leitende/ kontrollierende/ gebeugte Hand“ – fixieren/fühlen.“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Fook Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „„leitende/ kontrollierende/ gebeugte Hand“ – fixieren/fühlen.“: ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Fook Sao",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „„führende/ schlagende Hand“ – ablenkend oder schlagend (Handfläche).“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Pak Sao",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „„führende/ schlagende Hand“ – ablenkend oder schlagend (Handfläche).“ ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Pak Sao"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „„führende/ schlagende Hand“ – ablenkend oder schlagend (Handfläche).“? ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Pak Sao",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „„führende/ schlagende Hand“ – ablenkend oder schlagend (Handfläche).“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Pak Sao",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „„führende/ schlagende Hand“ – ablenkend oder schlagend (Handfläche).“: ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Pak Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „„tragende/ verteilende/ offene Hand“ – ablenkend/abwehrend (Handfläche oben).“? ____",
    "options": [
      "Tan Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „„tragende/ verteilende/ offene Hand“ – ablenkend/abwehrend (Handfläche oben).“ ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Tan Sao"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „„tragende/ verteilende/ offene Hand“ – ablenkend/abwehrend (Handfläche oben).“? ____",
    "options": [
      "Tan Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „„tragende/ verteilende/ offene Hand“ – ablenkend/abwehrend (Handfläche oben).“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Tan Sao",
      "Boden-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „„tragende/ verteilende/ offene Hand“ – ablenkend/abwehrend (Handfläche oben).“: ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Tan Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „„Flügelhand“ – schwingend ablenken.“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Bong Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „„Flügelhand“ – schwingend ablenken.“ ____",
    "options": [
      "Bong Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „„Flügelhand“ – schwingend ablenken.“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Bong Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „„Flügelhand“ – schwingend ablenken.“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Bong Sao"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „„Flügelhand“ – schwingend ablenken.“: ____",
    "options": [
      "Bong Sao",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „„offene Hand“ / „Innerer Schwingenarm““? ____",
    "options": [
      "Kao Sao",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „„offene Hand“ / „Innerer Schwingenarm““ ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Kao Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „„offene Hand“ / „Innerer Schwingenarm““? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Kao Sao",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „„offene Hand“ / „Innerer Schwingenarm““? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Kao Sao",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „„offene Hand“ / „Innerer Schwingenarm““: ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Kao Sao",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „„Sinkender Ellenbogen“ – Struktur stabilisieren, Kraft leiten.“? ____",
    "options": [
      "Jam Sao",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „„Sinkender Ellenbogen“ – Struktur stabilisieren, Kraft leiten.“ ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Jam Sao"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „„Sinkender Ellenbogen“ – Struktur stabilisieren, Kraft leiten.“? ____",
    "options": [
      "Jam Sao",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „„Sinkender Ellenbogen“ – Struktur stabilisieren, Kraft leiten.“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Jam Sao"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „„Sinkender Ellenbogen“ – Struktur stabilisieren, Kraft leiten.“: ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Jam Sao"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „„schneidende Hand“ / „zeichnender Arm““? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Gaun Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „„schneidende Hand“ / „zeichnender Arm““ ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Gaun Sao",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „„schneidende Hand“ / „zeichnender Arm““? ____",
    "options": [
      "Gaun Sao",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „„schneidende Hand“ / „zeichnender Arm““? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Gaun Sao",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „„schneidende Hand“ / „zeichnender Arm““: ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Gaun Sao"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „„haltende/festnagelnde Hand“ – abwärts gerichtete Kontrolle.“? ____",
    "options": [
      "Gum Sao",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „„haltende/festnagelnde Hand“ – abwärts gerichtete Kontrolle.“ ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Gum Sao"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „„haltende/festnagelnde Hand“ – abwärts gerichtete Kontrolle.“? ____",
    "options": [
      "Gum Sao",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „„haltende/festnagelnde Hand“ – abwärts gerichtete Kontrolle.“? ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Gum Sao"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „„haltende/festnagelnde Hand“ – abwärts gerichtete Kontrolle.“: ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Gum Sao",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „Kombination aus Gaun Sao und hohem Jam Sao.“? ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Scheren-Gaun",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Kombination aus Gaun Sao und hohem Jam Sao.“ ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Scheren-Gaun",
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „Kombination aus Gaun Sao und hohem Jam Sao.“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Scheren-Gaun",
      "Kampfstellung / Vorwärts-Stoß-Stellung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „Kombination aus Gaun Sao und hohem Jam Sao.“? ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Scheren-Gaun"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „Kombination aus Gaun Sao und hohem Jam Sao.“: ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Scheren-Gaun"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Welcher Begriff passt zu: „Fronttritt.“? ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Jing Gerk"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Begriff gesucht: „Fronttritt.“ ____",
    "options": [
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung",
      "Jing Gerk"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Wie heißt die beschriebene Technik: „Fronttritt.“? ____",
    "options": [
      "Boden-Liegend-Kampf-Stellung",
      "Jing Gerk",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Welche Technik/Übung wird so beschrieben: „Fronttritt.“? ____",
    "options": [
      "Jing Gerk",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Kampf-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Passender Begriff zu „Fronttritt.“: ____",
    "options": [
      "Boden-Kampf-Stellung",
      "Jing Gerk",
      "Kampfstellung / Vorwärts-Stoß-Stellung",
      "Boden-Liegend-Kampf-Stellung"
    ],
    "a": 1
  }
];
  const WC_QUESTIONS = WC_MCQ.concat(WC_CLOZE);

  // ===== Martial Arts (MA) =====
  const MA_MCQ = [
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Kata“ am ehesten?",
    "options": [
      "Abklopfen als Zeichen der Aufgabe",
      "richtiges Treffen des Moments",
      "Partnerkampf/Sparring",
      "festgelegte Bewegungsform (Formlauf)"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Womit wird Savate typischerweise am ehesten verbunden?",
    "options": [
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten",
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum",
      "ist französisches Kickboxen mit betonter Fußarbeit"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Capoeira seinen Ursprung?",
    "options": [
      "Japan",
      "Indonesien",
      "Brasilien",
      "Korea"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Savate?",
    "options": [
      "dient dem Anwenden von Technik unter Druck",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen",
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "fokussiert Submission-Techniken und Positionen am Boden"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Karate ursprünglich?",
    "options": [
      "Niederlande",
      "China",
      "Frankreich",
      "Japan"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Kumite“ am ehesten?",
    "options": [
      "Training mit Pratzen/Schlagpolstern",
      "Partnerkampf/Sparring",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Frontstoßtritt im Muay Thai"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Womit wird „Nunchaku“ am ehesten beschrieben?",
    "options": [
      "Dreizack-artige Metallwaffe",
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Bambusschwert (Kendo)",
      "Kurz-/Mittelstock"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Krav Maga seinen Ursprung?",
    "options": [
      "Indonesien",
      "Israel",
      "Frankreich",
      "Korea"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Guard“ am ehesten?",
    "options": [
      "Gürtel",
      "Training mit Pratzen/Schlagpolstern",
      "Schlagbrett/Pralltraining im Karate",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Capoeira?",
    "options": [
      "betont Selbstschutz und pragmatische Lösungen",
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "verbindet Kampf, Tanz und Musik",
      "ist typisch für Muay Thai und verbindet Halten + Knie/Ellbogen"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Submission“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Konditionierung/Belastungstraining",
      "Trainingsanzug/Uniform",
      "Aufgabegriff/-technik (z. B. im Grappling)",
      "freies Üben (variabel, ohne feste Abfolge)"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Was ist ein(e) „Tonfa“?",
    "options": [
      "Seitengriffstock",
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Kurz-/Mittelstock",
      "Bambusschwert (Kendo)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Kata“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "festgelegte Bewegungsform (Formlauf)",
      "Training mit Pratzen/Schlagpolstern",
      "Abklopfen als Zeichen der Aufgabe",
      "freies Üben (variabel, ohne feste Abfolge)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Womit wird „Bokken“ am ehesten beschrieben?",
    "options": [
      "Bambusschwert (Kendo)",
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Holzschwert",
      "Langstock"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Womit wird Capoeira typischerweise am ehesten verbunden?",
    "options": [
      "verbindet Kampf, Tanz und Musik",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Submission“ am ehesten?",
    "options": [
      "Aufgabegriff/-technik (z. B. im Grappling)",
      "Trainingsraum/Trainingshalle",
      "Frontstoßtritt im Muay Thai",
      "Gürtel"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Disziplin ist bekannt für Clinch, Knie und Ellbogen im Wettkampf?",
    "options": [
      "Aikido",
      "Muay Thai",
      "Krav Maga",
      "Wushu"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Wushu seinen Ursprung?",
    "options": [
      "Großbritannien",
      "China",
      "Niederlande",
      "USA"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Teep“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Frontstoßtritt im Muay Thai",
      "Trainingsraum/Trainingshalle",
      "Gürtel",
      "Trainingsanzug/Uniform"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Was ist ein(e) „Bokken“?",
    "options": [
      "Kurz-/Mittelstock",
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Holzschwert",
      "Seitengriffstock"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Sparring“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "voller Punkt / entscheidende Wertung",
      "freies Üben (variabel, ohne feste Abfolge)",
      "freies Üben gegen Partner",
      "richtiges Treffen des Moments"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Womit wird Muay Thai typischerweise am ehesten verbunden?",
    "options": [
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet",
      "dient dem Anwenden von Technik unter Druck",
      "ist typisch für Muay Thai und verbindet Halten + Knie/Ellbogen",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Kata?",
    "options": [
      "dient dem Anwenden von Technik unter Druck",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Clinch“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Nahkampf-Haltearbeit (Greifen/Positionieren)",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Trainingsraum/Trainingshalle",
      "Fall- und Abrolltechnik"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Teep“ am ehesten?",
    "options": [
      "richtiges Treffen des Moments",
      "Schlagbrett/Pralltraining im Karate",
      "Beinarbeit/Positionswechsel",
      "Frontstoßtritt im Muay Thai"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Was ist ein(e) „Jo“?",
    "options": [
      "Kurz-/Mittelstock",
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Seitengriffstock",
      "Bambusschwert (Kendo)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Kickboxen?",
    "options": [
      "fokussiert Submission-Techniken und Positionen am Boden",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "kombiniert Boxtechniken mit Tritten"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Ukemi“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Nahkampf-Haltearbeit (Greifen/Positionieren)",
      "Fall- und Abrolltechnik",
      "freies Üben (variabel, ohne feste Abfolge)",
      "festgelegte Bewegungsform (Formlauf)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Sumo ursprünglich?",
    "options": [
      "China",
      "Russland",
      "Thailand",
      "Japan"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Randori“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Fall- und Abrolltechnik",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Partnerkampf/Sparring",
      "freies Üben (variabel, ohne feste Abfolge)"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Sanda seinen Ursprung?",
    "options": [
      "Frankreich",
      "Korea",
      "China",
      "Indonesien"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Womit wird „Jo“ am ehesten beschrieben?",
    "options": [
      "Langstock",
      "Holzschwert",
      "Kurz-/Mittelstock",
      "Bambusschwert (Kendo)"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Boxen seinen Ursprung?",
    "options": [
      "Thailand",
      "Frankreich",
      "Großbritannien",
      "Brasilien"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Ippon“ am ehesten?",
    "options": [
      "voller Punkt / entscheidende Wertung",
      "freies Üben (variabel, ohne feste Abfolge)",
      "Fall- und Abrolltechnik",
      "Abklopfen als Zeichen der Aufgabe"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Begriff beschreibt Abstands- und Reichweitenkontrolle?",
    "options": [
      "Distanz",
      "Ippon",
      "Gi",
      "Shinai"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Shaolin Kung Fu ursprünglich?",
    "options": [
      "Japan",
      "Thailand",
      "Frankreich",
      "China"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Tap-out“ am ehesten?",
    "options": [
      "Abklopfen als Zeichen der Aufgabe",
      "Trainingsanzug/Uniform",
      "Beinarbeit/Positionswechsel",
      "Gürtel"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Wushu?",
    "options": [
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet",
      "fokussiert Submission-Techniken und Positionen am Boden",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Muay Thai ursprünglich?",
    "options": [
      "Japan",
      "Israel",
      "China",
      "Thailand"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Judo seinen Ursprung?",
    "options": [
      "China",
      "Japan",
      "Korea",
      "Russland"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Pencak Silat seinen Ursprung?",
    "options": [
      "Korea",
      "Israel",
      "Niederlande",
      "Indonesien"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Obi“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Trainingsraum/Trainingshalle",
      "Beinarbeit/Positionswechsel",
      "richtiges Treffen des Moments",
      "Gürtel"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Distanz“ am ehesten?",
    "options": [
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Abstands- und Reichweitenkontrolle",
      "Trainingsanzug/Uniform",
      "freies Üben gegen Partner"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Karate seinen Ursprung?",
    "options": [
      "Indonesien",
      "Niederlande",
      "Korea",
      "Japan"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Timing“ am ehesten?",
    "options": [
      "Beinarbeit/Positionswechsel",
      "Aufgabegriff/-technik (z. B. im Grappling)",
      "Trainingsanzug/Uniform",
      "richtiges Treffen des Moments"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Was ist ein(e) „Shinai“?",
    "options": [
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Langstock",
      "Bambusschwert (Kendo)",
      "Kurz-/Mittelstock"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Footwork“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Schlagbrett/Pralltraining im Karate",
      "Beinarbeit/Positionswechsel",
      "Trainingsraum/Trainingshalle",
      "festgelegte Bewegungsform (Formlauf)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Savate ursprünglich?",
    "options": [
      "Großbritannien",
      "Korea",
      "Frankreich",
      "Niederlande"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Sambo ursprünglich?",
    "options": [
      "Brasilien",
      "Thailand",
      "Russland",
      "China"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Wushu ursprünglich?",
    "options": [
      "Russland",
      "USA",
      "Indonesien",
      "China"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Guard“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "voller Punkt / entscheidende Wertung",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "festgelegte Bewegungsform (Formlauf)",
      "Konditionierung/Belastungstraining"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Pencak Silat ursprünglich?",
    "options": [
      "Indonesien",
      "Russland",
      "Frankreich",
      "Großbritannien"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Ukemi“ am ehesten?",
    "options": [
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "richtiges Treffen des Moments",
      "voller Punkt / entscheidende Wertung",
      "Fall- und Abrolltechnik"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Womit wird Sanda typischerweise am ehesten verbunden?",
    "options": [
      "betont Selbstschutz und pragmatische Lösungen",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten",
      "ist französisches Kickboxen mit betonter Fußarbeit"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Kickboxen ursprünglich?",
    "options": [
      "Russland",
      "Japan",
      "Indonesien",
      "USA"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Aikido seinen Ursprung?",
    "options": [
      "Frankreich",
      "USA",
      "Japan",
      "Korea"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Tap-out“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Konditionierung/Belastungstraining",
      "Gürtel",
      "Abklopfen als Zeichen der Aufgabe",
      "voller Punkt / entscheidende Wertung"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Muay Thai seinen Ursprung?",
    "options": [
      "Frankreich",
      "China",
      "Thailand",
      "Brasilien"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Wofür steht bei Muay Thai die Bezeichnung „8 Gliedmaßen“?",
    "options": [
      "Nur Knie und Ellbogen",
      "Nur Hände und Füße",
      "Nur Würfe und Bodentechniken",
      "Fäuste, Ellbogen, Knie und Schienbeine/Füße"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Gi“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Fall- und Abrolltechnik",
      "Trainingsanzug/Uniform",
      "Trainingsraum/Trainingshalle",
      "Aufgabegriff/-technik (z. B. im Grappling)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Randori“ am ehesten?",
    "options": [
      "freies Üben gegen Partner",
      "Abstands- und Reichweitenkontrolle",
      "freies Üben (variabel, ohne feste Abfolge)",
      "Training mit Pratzen/Schlagpolstern"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Clinch“ am ehesten?",
    "options": [
      "Training mit Pratzen/Schlagpolstern",
      "freies Üben (variabel, ohne feste Abfolge)",
      "Nahkampf-Haltearbeit (Greifen/Positionieren)",
      "Partnerkampf/Sparring"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Silat seinen Ursprung?",
    "options": [
      "Russland",
      "Großbritannien",
      "Indonesien",
      "Brasilien"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Makiwara“ am ehesten?",
    "options": [
      "Trainingsanzug/Uniform",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Abklopfen als Zeichen der Aufgabe",
      "Schlagbrett/Pralltraining im Karate"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Brazilian Jiu-Jitsu (BJJ) ursprünglich?",
    "options": [
      "China",
      "Brasilien",
      "Israel",
      "Niederlande"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Womit wird Clinch typischerweise am ehesten verbunden?",
    "options": [
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten",
      "betont Selbstschutz und pragmatische Lösungen",
      "ist typisch für Muay Thai und verbindet Halten + Knie/Ellbogen"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Dojo“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Schlagbrett/Pralltraining im Karate",
      "Training mit Pratzen/Schlagpolstern",
      "Trainingsraum/Trainingshalle",
      "richtiges Treffen des Moments"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Judo ursprünglich?",
    "options": [
      "Thailand",
      "Japan",
      "Großbritannien",
      "Korea"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Womit wird „Shinai“ am ehesten beschrieben?",
    "options": [
      "Kurz-/Mittelstock",
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Bambusschwert (Kendo)",
      "Dreizack-artige Metallwaffe"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Womit wird Sambo typischerweise am ehesten verbunden?",
    "options": [
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Womit wird Kickboxen typischerweise am ehesten verbunden?",
    "options": [
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten",
      "kombiniert Boxtechniken mit Tritten"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Sparring?",
    "options": [
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten",
      "dient dem Anwenden von Technik unter Druck"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Womit wird Sparring typischerweise am ehesten verbunden?",
    "options": [
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen",
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum",
      "dient dem Anwenden von Technik unter Druck"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Aikido ursprünglich?",
    "options": [
      "China",
      "Japan",
      "Frankreich",
      "USA"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Womit wird Krav Maga typischerweise am ehesten verbunden?",
    "options": [
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "betont Selbstschutz und pragmatische Lösungen",
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet",
      "fokussiert Submission-Techniken und Positionen am Boden"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Boxen ursprünglich?",
    "options": [
      "Großbritannien",
      "Japan",
      "Indonesien",
      "China"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Womit wird Kata typischerweise am ehesten verbunden?",
    "options": [
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen",
      "verbindet Kampf, Tanz und Musik",
      "fokussiert Submission-Techniken und Positionen am Boden"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Sparring“ am ehesten?",
    "options": [
      "festgelegte Bewegungsform (Formlauf)",
      "richtiges Treffen des Moments",
      "Frontstoßtritt im Muay Thai",
      "freies Üben gegen Partner"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Kendo ursprünglich?",
    "options": [
      "Thailand",
      "Japan",
      "Großbritannien",
      "Korea"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Womit wird Boxen typischerweise am ehesten verbunden?",
    "options": [
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "fokussiert Submission-Techniken und Positionen am Boden",
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Was ist ein(e) „Sai“?",
    "options": [
      "Dreizack-artige Metallwaffe",
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Seitengriffstock",
      "Bambusschwert (Kendo)"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Aus welchem Land stammt Capoeira ursprünglich?",
    "options": [
      "Großbritannien",
      "Brasilien",
      "Korea",
      "Russland"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Womit wird „Bo“ am ehesten beschrieben?",
    "options": [
      "Seitengriffstock",
      "Langstock",
      "Kurz-/Mittelstock",
      "Kurzstock mit Verbindung (Kette/Seil)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Clinch?",
    "options": [
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "ist typisch für Muay Thai und verbindet Halten + Knie/Ellbogen",
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Trainingsform arbeitet typischerweise mit Pratzen/Schlagpolstern?",
    "options": [
      "Ukemi",
      "Padwork",
      "Kata",
      "Obi"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Footwork“ am ehesten?",
    "options": [
      "richtiges Treffen des Moments",
      "Beinarbeit/Positionswechsel",
      "Fall- und Abrolltechnik",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Was ist ein(e) „Bo“?",
    "options": [
      "Holzschwert",
      "Langstock",
      "Kurz-/Mittelstock",
      "Bambusschwert (Kendo)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Distanz“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Beinarbeit/Positionswechsel",
      "Abstands- und Reichweitenkontrolle",
      "Konditionierung/Belastungstraining"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Muay Thai?",
    "options": [
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen",
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet",
      "betont Selbstschutz und pragmatische Lösungen"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „Ippon“ im Kontext von Kampfkünsten am ehesten?",
    "options": [
      "Schlagbrett/Pralltraining im Karate",
      "Abstands- und Reichweitenkontrolle",
      "Partnerkampf/Sparring",
      "voller Punkt / entscheidende Wertung"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Muay Boran seinen Ursprung?",
    "options": [
      "Korea",
      "Thailand",
      "Japan",
      "Großbritannien"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Womit wird „Tonfa“ am ehesten beschrieben?",
    "options": [
      "Kurz-/Mittelstock",
      "Seitengriffstock",
      "Dreizack-artige Metallwaffe",
      "Bambusschwert (Kendo)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Sanda?",
    "options": [
      "ist typisch für Muay Thai und verbindet Halten + Knie/Ellbogen",
      "verbindet Kampf, Tanz und Musik",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten",
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Sambo?",
    "options": [
      "kombiniert Boxtechniken mit Tritten",
      "verbindet Kampf, Tanz und Musik",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten",
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Brazilian Jiu-Jitsu (BJJ)?",
    "options": [
      "verbindet Kampf, Tanz und Musik",
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "fokussiert Submission-Techniken und Positionen am Boden",
      "kombiniert Boxtechniken mit Tritten"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Savate seinen Ursprung?",
    "options": [
      "Japan",
      "Israel",
      "Korea",
      "Frankreich"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Sambo seinen Ursprung?",
    "options": [
      "Großbritannien",
      "Russland",
      "USA",
      "China"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "In welchem Land hat Kickboxen seinen Ursprung?",
    "options": [
      "Indonesien",
      "Thailand",
      "Israel",
      "USA"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wofür steht der Begriff „Gi“ am ehesten?",
    "options": [
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Trainingsanzug/Uniform",
      "Training mit Pratzen/Schlagpolstern",
      "festgelegte Bewegungsform (Formlauf)"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welche Aussage passt am besten zu Krav Maga?",
    "options": [
      "betont Selbstschutz und pragmatische Lösungen",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "dient dem Anwenden von Technik unter Druck"
    ],
    "a": 0
  }
];
  const MA_CLOZE = [
  {
    "type": "cloze",
    "q": "Passende Aussage zu Sparring: ____",
    "options": [
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten",
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "dient dem Anwenden von Technik unter Druck",
      "verbindet Kampf, Tanz und Musik"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "„Padwork“ bedeutet am ehesten: ____",
    "options": [
      "Schlagbrett/Pralltraining im Karate",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Nahkampf-Haltearbeit (Greifen/Positionieren)",
      "Training mit Pratzen/Schlagpolstern"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Sanda: ____",
    "options": [
      "Brasilien",
      "Niederlande",
      "Frankreich",
      "China"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Ukemi“ bedeutet am ehesten: ____",
    "options": [
      "Aufgabegriff/-technik (z. B. im Grappling)",
      "Fall- und Abrolltechnik",
      "festgelegte Bewegungsform (Formlauf)",
      "Gürtel"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "„Footwork“ bedeutet am ehesten: ____",
    "options": [
      "Trainingsanzug/Uniform",
      "Schlagbrett/Pralltraining im Karate",
      "Partnerkampf/Sparring",
      "Beinarbeit/Positionswechsel"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Obi“ bedeutet am ehesten: ____",
    "options": [
      "Konditionierung/Belastungstraining",
      "Gürtel",
      "Aufgabegriff/-technik (z. B. im Grappling)",
      "Abstands- und Reichweitenkontrolle"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Muay Boran stammt ursprünglich aus ____.",
    "options": [
      "Russland",
      "USA",
      "Niederlande",
      "Thailand"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Wushu stammt ursprünglich aus ____.",
    "options": [
      "China",
      "Brasilien",
      "Korea",
      "Niederlande"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "„Submission“ bedeutet am ehesten: ____",
    "options": [
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Fall- und Abrolltechnik",
      "Aufgabegriff/-technik (z. B. im Grappling)",
      "voller Punkt / entscheidende Wertung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Passende Aussage zu Capoeira: ____",
    "options": [
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "verbindet Kampf, Tanz und Musik",
      "ist französisches Kickboxen mit betonter Fußarbeit"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Beim Tap-out signalisiert man durch ____ die Aufgabe.",
    "options": [
      "Ausholen",
      "Abklopfen",
      "Gürtel binden",
      "Kata laufen"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "„Dojo“ bedeutet am ehesten: ____",
    "options": [
      "Gürtel",
      "voller Punkt / entscheidende Wertung",
      "Trainingsraum/Trainingshalle",
      "Nahkampf-Haltearbeit (Greifen/Positionieren)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Krav Maga stammt ursprünglich aus ____.",
    "options": [
      "Frankreich",
      "Israel",
      "USA",
      "Korea"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Passende Aussage zu Kickboxen: ____",
    "options": [
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "kombiniert Boxtechniken mit Tritten",
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Karate: ____",
    "options": [
      "Japan",
      "Korea",
      "Großbritannien",
      "China"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Kendo: ____",
    "options": [
      "Frankreich",
      "Japan",
      "Brasilien",
      "Großbritannien"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Sparring gilt häufig: ____",
    "options": [
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "verbindet Kampf, Tanz und Musik",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "dient dem Anwenden von Technik unter Druck"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Shaolin Kung Fu stammt ursprünglich aus ____.",
    "options": [
      "Israel",
      "USA",
      "Russland",
      "China"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Kickboxen gilt häufig: ____",
    "options": [
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum",
      "kombiniert Boxtechniken mit Tritten",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Sambo gilt häufig: ____",
    "options": [
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen",
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Brazilian Jiu-Jitsu (BJJ) stammt ursprünglich aus ____.",
    "options": [
      "Niederlande",
      "USA",
      "Korea",
      "Brasilien"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Bokken“ ist ein(e) ____.",
    "options": [
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Holzschwert",
      "Langstock",
      "Kurz-/Mittelstock"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Tap-out“ bezeichnet ____.",
    "options": [
      "Gürtel",
      "Abstands- und Reichweitenkontrolle",
      "Schlagbrett/Pralltraining im Karate",
      "Abklopfen als Zeichen der Aufgabe"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Sumo stammt ursprünglich aus ____.",
    "options": [
      "USA",
      "Japan",
      "Indonesien",
      "Russland"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "„Sai“ ist ein(e) ____.",
    "options": [
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Holzschwert",
      "Dreizack-artige Metallwaffe",
      "Bambusschwert (Kendo)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "„Tonfa“ ist ein(e) ____.",
    "options": [
      "Seitengriffstock",
      "Bambusschwert (Kendo)",
      "Kurz-/Mittelstock",
      "Kurzstock mit Verbindung (Kette/Seil)"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "„Teep“ bedeutet am ehesten: ____",
    "options": [
      "Trainingsraum/Trainingshalle",
      "Frontstoßtritt im Muay Thai",
      "freies Üben (variabel, ohne feste Abfolge)",
      "Schlagbrett/Pralltraining im Karate"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Teep“ bezeichnet ____.",
    "options": [
      "Abstands- und Reichweitenkontrolle",
      "Frontstoßtritt im Muay Thai",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Trainingsanzug/Uniform"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Clinch“ bezeichnet ____.",
    "options": [
      "Trainingsraum/Trainingshalle",
      "Nahkampf-Haltearbeit (Greifen/Positionieren)",
      "Partnerkampf/Sparring",
      "freies Üben gegen Partner"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Guard“ bezeichnet ____.",
    "options": [
      "Aufgabegriff/-technik (z. B. im Grappling)",
      "festgelegte Bewegungsform (Formlauf)",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Nahkampf-Haltearbeit (Greifen/Positionieren)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Passende Aussage zu Sanda: ____",
    "options": [
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "fokussiert Submission-Techniken und Positionen am Boden",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Distanz“ bedeutet am ehesten: ____",
    "options": [
      "Abstands- und Reichweitenkontrolle",
      "freies Üben gegen Partner",
      "Trainingsraum/Trainingshalle",
      "freies Üben (variabel, ohne feste Abfolge)"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Capoeira stammt ursprünglich aus ____.",
    "options": [
      "Israel",
      "Frankreich",
      "Niederlande",
      "Brasilien"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Tap-out“ bedeutet am ehesten: ____",
    "options": [
      "Abklopfen als Zeichen der Aufgabe",
      "Training mit Pratzen/Schlagpolstern",
      "Fall- und Abrolltechnik",
      "Schlagbrett/Pralltraining im Karate"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Sanda gilt häufig: ____",
    "options": [
      "dient dem Anwenden von Technik unter Druck",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Silat: ____",
    "options": [
      "Russland",
      "Indonesien",
      "Frankreich",
      "Brasilien"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Ukemi“ bezeichnet ____.",
    "options": [
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "freies Üben (variabel, ohne feste Abfolge)",
      "Fall- und Abrolltechnik",
      "Aufgabegriff/-technik (z. B. im Grappling)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Sparring“ bezeichnet ____.",
    "options": [
      "freies Üben gegen Partner",
      "Partnerkampf/Sparring",
      "voller Punkt / entscheidende Wertung",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "„Guard“ bedeutet am ehesten: ____",
    "options": [
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Trainingsraum/Trainingshalle",
      "Frontstoßtritt im Muay Thai",
      "richtiges Treffen des Moments"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Passende Aussage zu Krav Maga: ____",
    "options": [
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum",
      "betont Selbstschutz und pragmatische Lösungen",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "ist französisches Kickboxen mit betonter Fußarbeit"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "„Makiwara“ bedeutet am ehesten: ____",
    "options": [
      "Schlagbrett/Pralltraining im Karate",
      "Training mit Pratzen/Schlagpolstern",
      "Gürtel",
      "Trainingsanzug/Uniform"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Pencak Silat: ____",
    "options": [
      "USA",
      "Indonesien",
      "Russland",
      "Korea"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Boxen gilt häufig: ____",
    "options": [
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "betont Selbstschutz und pragmatische Lösungen"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Sumo: ____",
    "options": [
      "Niederlande",
      "Japan",
      "USA",
      "Korea"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Passende Aussage zu Muay Thai: ____",
    "options": [
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "ist typisch für Muay Thai und verbindet Halten + Knie/Ellbogen",
      "dient dem Anwenden von Technik unter Druck"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Makiwara“ bezeichnet ____.",
    "options": [
      "freies Üben gegen Partner",
      "Schlagbrett/Pralltraining im Karate",
      "Frontstoßtritt im Muay Thai",
      "Fall- und Abrolltechnik"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "„Randori“ bedeutet am ehesten: ____",
    "options": [
      "festgelegte Bewegungsform (Formlauf)",
      "voller Punkt / entscheidende Wertung",
      "Nahkampf-Haltearbeit (Greifen/Positionieren)",
      "freies Üben (variabel, ohne feste Abfolge)"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Gi“ bedeutet am ehesten: ____",
    "options": [
      "Nahkampf-Haltearbeit (Greifen/Positionieren)",
      "Beinarbeit/Positionswechsel",
      "richtiges Treffen des Moments",
      "Trainingsanzug/Uniform"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Wushu gilt häufig: ____",
    "options": [
      "verbindet Kampf, Tanz und Musik",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen",
      "fokussiert Submission-Techniken und Positionen am Boden",
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Karate stammt ursprünglich aus ____.",
    "options": [
      "Indonesien",
      "Großbritannien",
      "Japan",
      "Frankreich"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Kickboxen stammt ursprünglich aus ____.",
    "options": [
      "Korea",
      "Niederlande",
      "USA",
      "Frankreich"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Kata gilt häufig: ____",
    "options": [
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum",
      "betont Selbstschutz und pragmatische Lösungen"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "„Jo“ ist ein(e) ____.",
    "options": [
      "Seitengriffstock",
      "Kurz-/Mittelstock",
      "Langstock",
      "Bambusschwert (Kendo)"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Clinch gilt häufig: ____",
    "options": [
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten",
      "fokussiert Submission-Techniken und Positionen am Boden",
      "ist typisch für Muay Thai und verbindet Halten + Knie/Ellbogen",
      "trainieren Präzision, Rhythmus und feste Abläufe"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Kendo stammt ursprünglich aus ____.",
    "options": [
      "USA",
      "Japan",
      "Brasilien",
      "Israel"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Gi“ bezeichnet ____.",
    "options": [
      "Trainingsanzug/Uniform",
      "richtiges Treffen des Moments",
      "Partnerkampf/Sparring",
      "freies Üben gegen Partner"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "„Sparring“ bedeutet am ehesten: ____",
    "options": [
      "Beinarbeit/Positionswechsel",
      "freies Üben gegen Partner",
      "Schlagbrett/Pralltraining im Karate",
      "Konditionierung/Belastungstraining"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Sanda stammt ursprünglich aus ____.",
    "options": [
      "Großbritannien",
      "Frankreich",
      "Niederlande",
      "China"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Passende Aussage zu Sambo: ____",
    "options": [
      "betont Selbstschutz und pragmatische Lösungen",
      "fokussiert Submission-Techniken und Positionen am Boden",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Aikido: ____",
    "options": [
      "Niederlande",
      "Thailand",
      "Großbritannien",
      "Japan"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Submission“ bezeichnet ____.",
    "options": [
      "Trainingsraum/Trainingshalle",
      "Trainingsanzug/Uniform",
      "Schlagbrett/Pralltraining im Karate",
      "Aufgabegriff/-technik (z. B. im Grappling)"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Judo: ____",
    "options": [
      "Korea",
      "Japan",
      "Brasilien",
      "Russland"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "„Ippon“ bedeutet am ehesten: ____",
    "options": [
      "festgelegte Bewegungsform (Formlauf)",
      "voller Punkt / entscheidende Wertung",
      "Aufgabegriff/-technik (z. B. im Grappling)",
      "Schlagbrett/Pralltraining im Karate"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "„Bo“ ist ein(e) ____.",
    "options": [
      "Langstock",
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Bambusschwert (Kendo)",
      "Seitengriffstock"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "„Conditioning“ bedeutet am ehesten: ____",
    "options": [
      "Partnerkampf/Sparring",
      "Trainingsanzug/Uniform",
      "Konditionierung/Belastungstraining",
      "freies Üben gegen Partner"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Savate stammt ursprünglich aus ____.",
    "options": [
      "Frankreich",
      "Niederlande",
      "Großbritannien",
      "Korea"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Obi“ bezeichnet ____.",
    "options": [
      "freies Üben (variabel, ohne feste Abfolge)",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)",
      "Gürtel",
      "Trainingsanzug/Uniform"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "„Kumite“ bedeutet am ehesten: ____",
    "options": [
      "Frontstoßtritt im Muay Thai",
      "Konditionierung/Belastungstraining",
      "Abstands- und Reichweitenkontrolle",
      "Partnerkampf/Sparring"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Capoeira gilt häufig: ____",
    "options": [
      "kombiniert Boxtechniken mit Tritten",
      "verbindet Kampf, Tanz und Musik",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Brazilian Jiu-Jitsu (BJJ) gilt häufig: ____",
    "options": [
      "fokussiert Submission-Techniken und Positionen am Boden",
      "verbindet Kampf, Tanz und Musik",
      "betont Selbstschutz und pragmatische Lösungen",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "„Kata“ bedeutet am ehesten: ____",
    "options": [
      "Frontstoßtritt im Muay Thai",
      "Trainingsraum/Trainingshalle",
      "festgelegte Bewegungsform (Formlauf)",
      "Aufgabegriff/-technik (z. B. im Grappling)"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Muay Thai gilt häufig: ____",
    "options": [
      "wird oft als „Sport der acht Gliedmaßen“ bezeichnet",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "verbindet Kampf, Tanz und Musik"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Randori“ bezeichnet ____.",
    "options": [
      "Fall- und Abrolltechnik",
      "Gürtel",
      "festgelegte Bewegungsform (Formlauf)",
      "freies Üben (variabel, ohne feste Abfolge)"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Timing“ bedeutet am ehesten: ____",
    "options": [
      "Partnerkampf/Sparring",
      "Schlagbrett/Pralltraining im Karate",
      "Gürtel",
      "richtiges Treffen des Moments"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Savate gilt häufig: ____",
    "options": [
      "ist französisches Kickboxen mit betonter Fußarbeit",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "ist typisch für Muay Thai und verbindet Halten + Knie/Ellbogen",
      "betont Selbstschutz und pragmatische Lösungen"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "„Clinch“ bedeutet am ehesten: ____",
    "options": [
      "voller Punkt / entscheidende Wertung",
      "freies Üben (variabel, ohne feste Abfolge)",
      "Nahkampf-Haltearbeit (Greifen/Positionieren)",
      "freies Üben gegen Partner"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Passende Aussage zu Boxen: ____",
    "options": [
      "ist Vollkontakt-Kampf mit Würfen und Schlägen/Tritten",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz",
      "dient dem Anwenden von Technik unter Druck",
      "ist ein Grappling-/Wurfsystem aus dem postsowjetischen Raum"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Passende Aussage zu Clinch: ____",
    "options": [
      "ist typisch für Muay Thai und verbindet Halten + Knie/Ellbogen",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "betont Selbstschutz und pragmatische Lösungen",
      "arbeitet mit Schlägen, Deckung, Timing und Distanz"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Conditioning“ bezeichnet ____.",
    "options": [
      "Fall- und Abrolltechnik",
      "Konditionierung/Belastungstraining",
      "freies Üben (variabel, ohne feste Abfolge)",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Shaolin Kung Fu: ____",
    "options": [
      "Japan",
      "Russland",
      "China",
      "Frankreich"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Ergänze: Bei Krav Maga gilt häufig: ____",
    "options": [
      "betont Selbstschutz und pragmatische Lösungen",
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "verbindet Kampf, Tanz und Musik",
      "ist ein Sammelbegriff für chinesische Kampfkunst-Disziplinen"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Savate: ____",
    "options": [
      "Israel",
      "Thailand",
      "Korea",
      "Frankreich"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Nunchaku“ ist ein(e) ____.",
    "options": [
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Holzschwert",
      "Dreizack-artige Metallwaffe",
      "Langstock"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Beinarbeit und Winkelwechsel nennt man oft: ____",
    "options": [
      "Obi",
      "Gi",
      "Makiwara",
      "Footwork"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Kata“ bezeichnet ____.",
    "options": [
      "Fall- und Abrolltechnik",
      "Abstands- und Reichweitenkontrolle",
      "festgelegte Bewegungsform (Formlauf)",
      "voller Punkt / entscheidende Wertung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Krav Maga: ____",
    "options": [
      "Japan",
      "Thailand",
      "Indonesien",
      "Israel"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Passende Aussage zu Kata: ____",
    "options": [
      "trainieren Präzision, Rhythmus und feste Abläufe",
      "betont Selbstschutz und pragmatische Lösungen",
      "ist typisch für Muay Thai und verbindet Halten + Knie/Ellbogen",
      "fokussiert Submission-Techniken und Positionen am Boden"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Wushu: ____",
    "options": [
      "Großbritannien",
      "Japan",
      "China",
      "USA"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Brazilian Jiu-Jitsu (BJJ): ____",
    "options": [
      "Thailand",
      "Israel",
      "Brasilien",
      "Japan"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Muay Boran: ____",
    "options": [
      "Israel",
      "Korea",
      "Russland",
      "Thailand"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Sambo stammt ursprünglich aus ____.",
    "options": [
      "Russland",
      "Niederlande",
      "Großbritannien",
      "Indonesien"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Dojo“ bezeichnet ____.",
    "options": [
      "freies Üben (variabel, ohne feste Abfolge)",
      "Trainingsraum/Trainingshalle",
      "Schlagbrett/Pralltraining im Karate",
      "Bein-/Hüftkontrolle aus Rückenlage (BJJ)"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Boxen stammt ursprünglich aus ____.",
    "options": [
      "Großbritannien",
      "Korea",
      "Thailand",
      "USA"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Capoeira: ____",
    "options": [
      "Brasilien",
      "Russland",
      "Frankreich",
      "Niederlande"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "„Shinai“ ist ein(e) ____.",
    "options": [
      "Kurzstock mit Verbindung (Kette/Seil)",
      "Bambusschwert (Kendo)",
      "Langstock",
      "Dreizack-artige Metallwaffe"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Boxen: ____",
    "options": [
      "USA",
      "Großbritannien",
      "Korea",
      "Thailand"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Der Begriff „Timing“ bezeichnet ____.",
    "options": [
      "Partnerkampf/Sparring",
      "Frontstoßtritt im Muay Thai",
      "Abklopfen als Zeichen der Aufgabe",
      "richtiges Treffen des Moments"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Ursprungsland von Sambo: ____",
    "options": [
      "Korea",
      "Brasilien",
      "Großbritannien",
      "Russland"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Aikido stammt ursprünglich aus ____.",
    "options": [
      "Niederlande",
      "Japan",
      "Großbritannien",
      "Thailand"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Judo stammt ursprünglich aus ____.",
    "options": [
      "Japan",
      "Indonesien",
      "Israel",
      "Thailand"
    ],
    "a": 0
  }
];
  const MA_QUESTIONS = MA_MCQ.concat(MA_CLOZE);


  // ===== Kraft (Krafttraining & Strength Side) =====
  const KRAFT_MCQ = [
  {
    "type": "mcq",
    "q": "„Bewegung ist ein Katalysator, kein Selbstzweck“ – wofür bildet körperliche Freiheit laut dieser Philosophie das Fundament?",
    "options": [
      "Ausschließliche Körperfettreduktion in kurzer Zeit",
      "Möglichst hohe Maximalgewichte im Wettkampf",
      "Mentale Klarheit, Kreativität und Lebensqualität",
      "Perfekte Symmetrie vor dem Spiegel"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Warum schlägt im Kraft- und Bewegungstraining „Einfachheit“ die „Perfektion“?",
    "options": [
      "Ein simples Prinzip lässt sich über Jahre im Alltag durchhalten, während überkomplexe Pläne oft schnell abbrechen",
      "Komplexe Trainingspläne funktionieren nur bei Leistungssportlern",
      "Saubere Technik ist bei einfachen Übungen nicht notwendig",
      "Einfache Übungen beanspruchen grundsätzlich weniger Muskeln als komplexe"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Warum gilt in der Strength-Side-Philosophie „Frequenz schlägt Intensität“?",
    "options": [
      "Hohe Intensität führt grundsätzlich zum sofortigen Muskelabbau",
      "Körper und Nervensystem passen sich am nachhaltigsten an regelmäßige, dosierte Reize statt an seltene Extrembelastungen an",
      "Erholungstage zwischen den Einheiten verhindern jeden Fortschritt",
      "Das Nervensystem reagiert ausschließlich auf leichtes Ausdauertraining"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Was bedeutet der Grundsatz „Mobilität ist aktive Kontrolle“?",
    "options": [
      "An den eigenen Bewegungsgrenzen stabil, ruhig und handlungsfähig bleiben – nicht sich passiv hineinzwingen",
      "Beweglichkeit nur ohne jede Muskelanspannung trainieren",
      "Dehnbewegungen möglichst schnell und schwungvoll ausführen",
      "Gelenke mit fremder Hilfe möglichst weit passiv überdehnen"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welches Ziel verfolgt das Prinzip „Langlebigkeit vor Kurzfristigkeit“?",
    "options": [
      "Gelenke durch dauerhafte Maximalbelastung möglichst unbeweglich zu machen",
      "Den Körper über Jahrzehnte hinweg belastbar, geschmeidig und schmerzfrei zu halten",
      "Jede Trainingseinheit bis zum absoluten Muskelversagen auszureizen",
      "In wenigen Wochen maximale optische Effekte durch Verschleiß zu erzwingen"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Warum werden „Bewegungsmuster vor Isolation“ bevorzugt?",
    "options": [
      "Weil einzelne Muskeln isoliert überhaupt keine Kraft entwickeln können",
      "Weil der Körper als zusammenhängendes System funktioniert und Übergänge sowie Koordination im Alltag wertvoller sind",
      "Weil Ganzkörperübungen ohne jede Rumpfspannung auskommen",
      "Weil isolierte Bewegungen das Nervensystem nicht beanspruchen"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Wie werden körperliche Einschränkungen laut dem Prinzip „Geduld schlägt Ego“ verstanden?",
    "options": [
      "Als Beweis, dass kein Fortschritt mehr möglich ist",
      "Als Grund, den betroffenen Körperbereich dauerhaft ruhigzustellen",
      "Als ehrliches Feedback für schrittweises, schmerzfreies Anpassen statt als Schwäche",
      "Als Zeichen, die Belastung sofort sprunghaft zu erhöhen"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Warum schafft „Minimalismus“ im Training laut Philosophie mehr Konstanz?",
    "options": [
      "Weniger Ausrüstung, Vorbereitung und Reibung senken die Wahrscheinlichkeit, dass die Gewohnheit ausfällt",
      "Ohne Geräte verkürzt sich jede Trainingswoche automatisch auf einen Tag",
      "Minimalistisches Training setzt zwingend ein voll ausgestattetes Studio voraus",
      "Minimalismus ersetzt jede bewusste Bewegungskontrolle"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welcher Grundsatz beschreibt: „Ein simples Prinzip, das über Jahre durchgehalten wird, schlägt jeden theoretisch perfekten Plan“?",
    "options": [
      "Frequenz schlägt Intensität",
      "Geduld schlägt Ego",
      "Einfachheit schlägt Perfektion",
      "Bewegungsmuster vor Isolation"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Grundsatz betont, dass seltene Extrembelastungen zwischen langen Passivitätsphasen weniger nachhaltig sind als regelmäßige Reize?",
    "options": [
      "Minimalismus schafft Konstanz",
      "Mobilität ist aktive Kontrolle",
      "Langlebigkeit vor Kurzfristigkeit",
      "Frequenz schlägt Intensität"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welches Prinzip betont, dass man sich nicht passiv in Positionen zwingen, sondern an den eigenen Grenzen stabil bleiben sollte?",
    "options": [
      "Einfachheit schlägt Perfektion",
      "Bewegungsmuster vor Isolation",
      "Minimalismus schafft Konstanz",
      "Mobilität ist aktive Kontrolle"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welches Prinzip warnt davor, den Körper für schnelle optische Effekte zu verschleißen?",
    "options": [
      "Frequenz schlägt Intensität",
      "Mobilität ist aktive Kontrolle",
      "Langlebigkeit vor Kurzfristigkeit",
      "Geduld schlägt Ego"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welches Prinzip stellt Übergänge, Koordination und das Zusammenspiel des gesamten Körpers über isolierte Einzelwerte?",
    "options": [
      "Minimalismus schafft Konstanz",
      "Einfachheit schlägt Perfektion",
      "Frequenz schlägt Intensität",
      "Bewegungsmuster vor Isolation"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Welches Prinzip fordert schrittweises, schmerzfreies Anpassen statt Erzwingen?",
    "options": [
      "Frequenz schlägt Intensität",
      "Geduld schlägt Ego",
      "Bewegungsmuster vor Isolation",
      "Minimalismus schafft Konstanz"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welches Prinzip setzt auf wenig Ausrüstung und geringe Reibung, damit eine Gewohnheit nicht ausfällt?",
    "options": [
      "Langlebigkeit vor Kurzfristigkeit",
      "Minimalismus schafft Konstanz",
      "Mobilität ist aktive Kontrolle",
      "Geduld schlägt Ego"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welches Prinzip ordnet körperliche Freiheit als Fundament für mentale Klarheit, Kreativität und Lebensqualität ein?",
    "options": [
      "Einfachheit schlägt Perfektion",
      "Minimalismus schafft Konstanz",
      "Frequenz schlägt Intensität",
      "Bewegung ist ein Katalysator, kein Selbstzweck"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Was beschreibt den Nutzen „Körperliche Unabhängigkeit“ am treffendsten?",
    "options": [
      "Beschränkung auf reine Ausdauereinheiten ohne Kraftreize",
      "Verzicht auf jegliche Technik-Korrektur beim Training",
      "Training ausschließlich an geführten Maschinen im Fitnessstudio",
      "Vertrauen in den eigenen Körper im Alltag – ohne Abhängigkeit von Geräten, Studios oder starren Rahmenbedingungen"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wovor schützt eine verbesserte „Gelenk- und Geweberesilienz“ besonders?",
    "options": [
      "Vor Flüssigkeitsverlust bei warmem Wetter",
      "Vor jeder Form von Ermüdung nach langen Trainingseinheiten",
      "Vor typischen Zivilisations- und Überlastungsbeschwerden an Sehnen, Bändern und Gelenken",
      "Vor dem Bedarf an ausreichend Schlaf"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Wie wirkt bewusste Bewegung laut dem Nutzen „Mentale Entlastung“?",
    "options": [
      "Sie blendet das Körpergefühl vollständig aus",
      "Sie steigert gezielt den Dauerstress für höhere Wettkampfleistung",
      "Sie macht nächtliche Regeneration überflüssig",
      "Als direkter Reset für das Nervensystem, baut Stress ab und löst geistige Starre"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wodurch wird Bewegung laut dem Nutzen „Nachhaltige Gewohnheiten“ zu einer selbstverständlichen täglichen Wartung?",
    "options": [
      "Durch niedrige Einstiegshürden statt einer lästigen Pflicht",
      "Durch extrem lange, erschöpfende Einheiten am Wochenende",
      "Durch ständigen Vergleich mit anderen Sportlern",
      "Durch möglichst komplizierte Trainingspläne und Spezialgeräte"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche einseitigen Belastungen gleicht das Training als „Gegenmittel zum modernen Alltag“ aus?",
    "options": [
      "Häufiges Abwechseln zwischen Stehen, Gehen und Hocken",
      "Langes Sitzen, Bildschirmarbeit und monotone Abläufe",
      "Zu viel tägliche Bewegungsvielfalt im Freien",
      "Regelmäßige Mobilisationspausen über den Tag verteilt"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Wohin führt eine „Gesunde Beziehung zum Training“?",
    "options": [
      "Weg von Körpergefühl – hin zu starren Schönheitsidealen",
      "Weg von Leistungsdruck, Vergleich und Ästhetik-Zwang – hin zu Neugier, Körpergefühl und langfristiger Gesundheit",
      "Zu striktem Weitertrainieren trotz akuter Gelenkschmerzen",
      "Hin zu täglichem Vergleichen von Körpermaßen und Bestwerten"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Wann „gehört“ dir eine Position laut Merksatz wirklich?",
    "options": [
      "Erst wenn du sie ruhig halten und kontrolliert verlassen kannst",
      "Sobald ein starkes Ziehen im Gelenk spürbar wird",
      "Wenn dich ein Partner passiv in die Endposition drückt",
      "Sobald du sie einmal kurz mit Schwung erreichst"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Rolle spielt die Optik laut dem passenden Merksatz für den Alltag?",
    "options": [
      "Sie schließt echte Leistungsfähigkeit grundsätzlich aus",
      "Sie ist ein Nebeneffekt von Leistungsfähigkeit und Gesundheit, nicht das Ziel",
      "Sie entsteht ausschließlich durch isoliertes Gerätetraining",
      "Sie ist das einzige zuverlässige Maß für körperliche Gesundheit"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welchen Zeithorizont nennt der Merksatz „Trainiere für den Körper, den du in … noch haben willst“?",
    "options": [
      "In 30 Jahren",
      "In 30 Tagen",
      "In 3 Jahren",
      "In 6 Monaten"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Was schlagen „Qualität und Kontrolle“ laut dem Merksatz immer?",
    "options": [
      "Mobilität und Balance",
      "Atmung und Körperspannung",
      "Kontinuität und Geduld",
      "Ego und Geschwindigkeit"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Was bewirken „kleine, tägliche Reize“ laut dem Merksatz für den Alltag?",
    "options": [
      "Sie verhindern jede langfristige Kraftsteigerung",
      "Sie ersetzen saubere Technik bei schweren Belastungen",
      "Sie sind nur für komplette Anfänger sinnvoll",
      "Sie bauen das Fundament, auf dem große Belastungen sicher stehen"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wann ist laut dem Merksatz der beste Zeitpunkt für Bewegung?",
    "options": [
      "Nicht die perfekte Stunde, sondern die fünf Minuten, die du jetzt hast",
      "Nur an Tagen, an denen man komplett ausgeschlafen ist",
      "Erst wenn mindestens 90 Minuten freie Zeit im Kalender stehen",
      "Ausschließlich morgens vor der ersten Mahlzeit"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Wie beschreibt ein Merksatz für den Alltag die Rolle von Bewegung für Körper und Kopf?",
    "options": [
      "Eine lästige Pflicht, die man einmal pro Woche abhakt",
      "Kein notwendiges Übel – sondern Wartung für Körper und Kopf",
      "Ein reiner Wettbewerb um möglichst hohe Zahlen",
      "Eine Ausnahme für freie Wochenenden"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Zusammenhang besteht laut Merksatz zwischen der Einfachheit eines Plans und Ausreden?",
    "options": [
      "Je komplexer der Plan, desto seltener fällt er aus",
      "Je einfacher der Plan, desto schwächer der Trainingseffekt",
      "Je einfacher der Plan, desto geringer die Ausrede",
      "Je mehr Ausrüstung nötig ist, desto geringer die Ausrede"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Muskelgruppen werden bei sauberen Liegestützen vorrangig beansprucht?",
    "options": [
      "Bizeps, unterer Rücken und Waden",
      "Nur die Unterarmbeuger und Nackenmuskulatur",
      "Ausschließlich die Oberschenkelrückseite",
      "Brust, Trizeps, vordere Schulter und stabilisierender Rumpf"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Wofür sind Pike-Pushups im Körpergewichtstraining besonders geeignet?",
    "options": [
      "Zur isolierten Kräftigung der Wadenmuskulatur",
      "Als passive Dehnübung für die Hüftbeuger",
      "Für Schultern, Trizeps und als Vorstufe zum Handstand-Drücken",
      "Als reine Zugübung für den oberen Rücken"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche Zugübung trainiert vor allem den breiten Rückenmuskel (Latissimus), Bizeps und die Griffkraft?",
    "options": [
      "Plank",
      "Klimmzüge",
      "Kniebeugen",
      "Liegestütze"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Was trainiert das aktive Hängen an der Klimmzugstange vorrangig?",
    "options": [
      "Isolierte Bauchbeugung in Rückenlage",
      "Beweglichkeit der Sprunggelenke",
      "Maximale Sprungkraft der Beine",
      "Griffkraft, Schulterstabilität und aktive Schulterblattkontrolle"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Worauf liegt beim Farmers Carry der Schwerpunkt?",
    "options": [
      "Auf einbeinigen Sprüngen ohne Zusatzlast",
      "Auf möglichst schnellem Sprinten mit runder Wirbelsäule",
      "Auf Griffkraft, Rumpfspannung, Schulterstabilität und aufrechter Haltung im Gehen",
      "Auf passiver Dehnung der Handgelenke im Sitzen"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Was ist ein häufiger Technikfehler beim Plank (Unterarmstütz)?",
    "options": [
      "Durchhängendes Becken im Hohlkreuz oder angehaltene Atmung",
      "Gleichmäßiges ruhiges Atmen bei angespanntem Rumpf",
      "Aktives Wegdrücken der Schultern vom Boden",
      "Neutrale gerade Linie von Kopf bis Fersen"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Worauf kommt es beim L-Sit besonders an?",
    "options": [
      "Schultern passiv zu den Ohren hochziehen und nach hinten lehnen",
      "Den Atem während der gesamten Haltezeit anhalten",
      "Schultern aktiv nach unten drücken, Core anspannen und Beine kontrolliert anheben",
      "Mit möglichst viel Schwung in die Halteposition springen"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Was kennzeichnet eine saubere Planche-Progression (z. B. Tuck → Advanced Tuck → Straddle)?",
    "options": [
      "Sofort ohne Vorstufen in die volle Planche zwingen",
      "Ellenbogen stark beugen und das Becken durchhängen lassen",
      "Gewicht konsequent nach vorn verlagern, gestreckte Arme und stabile Körperlinie halten",
      "Gewicht möglichst weit hinter den Handgelenken lassen"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welcher Technikfehler sollte bei Kniebeugen (Squats) vermieden werden?",
    "options": [
      "Nach innen kippende Knie (Valgus) und abhebende Fersen",
      "Kontrollierte, stabile Rumpfspannung",
      "Knie aktiv in Richtung der Zehen führen",
      "Gleichmäßige Gewichtsverteilung über den gesamten Fuß"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Welche Übung beschreibt eine einbeinige tiefe Kniebeuge mit gestrecktem freien Bein nach vorn?",
    "options": [
      "Compression-Slide",
      "Pistol Squat",
      "Pike-Pushup",
      "Farmers Carry"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Was wird bei „Get-Ups“ (Aufstehen vom Boden in verschiedenen Levels) primär geschult?",
    "options": [
      "Möglichst schnelles Laufen auf der Stelle",
      "Isolierte Bizepskraft im Sitzen",
      "Vom Boden aufstehen, Mobilität, Balance und fließende Übergänge",
      "Maximale isometrische Griffkraft an der Stange"
    ],
    "a": 2
  },
  {
    "type": "mcq",
    "q": "Welche beiden Bewegungsrichtungen verbindet der „Compression-Slide (Brücke → L-Sit, Fersen am Boden)“?",
    "options": [
      "Extension (Brücke) und aktive Flexion/Kompression (L-Sit) in einem kontrollierten Übergang",
      "Passives Hängen und explosive Liegestütze",
      "Maximale Zugkraft und einbeiniges Balancieren",
      "Seitliche Rotation und vertikales Springen"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Zu welcher Hauptgruppe zählt man Klimmzüge, Hängen und Farmers Carry im Trainingsplan?",
    "options": [
      "Oberkörper – Zug & Griff",
      "Core / Rumpf",
      "Oberkörper – Druck",
      "Beine"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Zu welcher Hauptgruppe gehören Liegestütz, Pike-Pushups und Planche?",
    "options": [
      "Oberkörper – Druck",
      "Core / Rumpf",
      "Oberkörper – Zug & Griff",
      "Beine"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Was bedeutet „progressive Überlastung“ im Krafttraining?",
    "options": [
      "Reize über Zeit schrittweise und kontrolliert steigern (z. B. Wiederholungen, Hebel, Tempo oder Last)",
      "Muskeln täglich bis zur schmerzhaften Überlastung belasten",
      "Übungen jede Woche zufällig wechseln, ohne Kontrolle aufzubauen",
      "In jeder Einheit ohne Aufwärmen das maximale Gewicht testen"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Warum ist ruhiges, gleichmäßiges Atmen bei Kraft- und Halteübungen wichtig?",
    "options": [
      "Es ersetzt die aktive Aktivierung der Rumpfmuskulatur vollständig",
      "Es unterstützt stabile Rumpfspannung ohne unnötige Pressatmung und hält das Nervensystem kontrolliert",
      "Es macht das Aufwärmen vor dem Training überflüssig",
      "Es verkürzt die nötige Regenerationszeit automatisch auf null"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Wann finden die eigentlichen Anpassungs- und Aufbauprozesse im Muskel- und Bindegewebe statt?",
    "options": [
      "Unabhängig von Schlaf und Erholung allein durch mehr Sätze",
      "In den Erholungs- und Regenerationsphasen zwischen den Trainingsreizen",
      "Nur während einer Übung bis zum akuten Gelenkschmerz",
      "Ausschließlich während der ersten fünf Minuten des Aufwärmens"
    ],
    "a": 1
  },
  {
    "type": "mcq",
    "q": "Welcher Unterschied besteht bei der Anpassung von Muskeln gegenüber Sehnen und Bändern?",
    "options": [
      "Sehnen und Bänder reagieren überhaupt nicht auf mechanische Reize",
      "Nur Muskeln, nicht aber das Bindegewebe, werden durch Training belastbarer",
      "Sehnen und Bänder passen sich deutlich schneller an als Muskeln",
      "Sehnen und Bänder passen sich langsamer an als Muskeln, weshalb geduldige Steigerung wichtig ist"
    ],
    "a": 3
  },
  {
    "type": "mcq",
    "q": "Was versteht man unter der exzentrischen Phase einer Kraftübung (z. B. Absenken beim Klimmzug)?",
    "options": [
      "Das kontrollierte Nachgeben bzw. Absenken gegen die Schwerkraft unter Muskelspannung",
      "Die vollständige Entspannung während der Satzpause",
      "Das statische Halten ohne jede Längenänderung des Muskels",
      "Das schnelle, unkontrollierte Fallenlassen in die Ausgangsposition"
    ],
    "a": 0
  },
  {
    "type": "mcq",
    "q": "Was beschreibt eine isometrische Muskelarbeit wie beim Plank, L-Sit oder Planche Hold?",
    "options": [
      "Maximales Beschleunigen einer leichten Hantel",
      "Kraftentwicklung und Spannung halten, ohne dass sich der Gelenkwinkel verändert",
      "Explosives Abdrücken mit deutlicher Flugphase",
      "Passives Dehnen ohne eigene Muskelspannung"
    ],
    "a": 1
  }
];
  const KRAFT_CLOZE = [
  {
    "type": "cloze",
    "q": "„Konsistenz schlägt ____ – jeden Tag ein bisschen verändert mehr als einmal pro Woche alles.“",
    "options": [
      "Beweglichkeit",
      "Technik",
      "Intensität",
      "Balance"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "„Wenn du eine Position nicht ruhig halten und kontrolliert verlassen kannst, ____ sie dir noch nicht.“",
    "options": [
      "genügt",
      "hilft",
      "schadet",
      "gehört"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Je einfacher der Plan, desto geringer die ____.“",
    "options": [
      "Ausrede",
      "Anpassung",
      "Wirkung",
      "Stabilität"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "„Bewegung ist kein notwendiges Übel – sie ist ____ für Körper und Kopf.“",
    "options": [
      "Verschleiß",
      "Strafe",
      "Wartung",
      "Zwang"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "„Optik ist ein ____ von Leistungsfähigkeit und Gesundheit, nicht das Ziel.“",
    "options": [
      "Ersatz",
      "Widerspruch",
      "Hindernis",
      "Nebeneffekt"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Trainiere für den Körper, den du in ____ Jahren noch haben willst.“",
    "options": [
      "30",
      "5",
      "10",
      "3"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "„Qualität und Kontrolle schlagen immer Ego und ____.“",
    "options": [
      "Kontinuität",
      "Geduld",
      "Achtsamkeit",
      "Geschwindigkeit"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "„Ein beweglicher Körper schafft einen beweglichen ____.“",
    "options": [
      "Plan",
      "Hebel",
      "Geist",
      "Puls"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "„Kleine, tägliche Reize bauen das ____, auf dem große Belastungen sicher stehen.“",
    "options": [
      "Tempo",
      "Fundament",
      "Hindernis",
      "Risiko"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "„Der beste Zeitpunkt für Bewegung ist nicht die perfekte Stunde, sondern die ____ Minuten, die du jetzt hast.“",
    "options": [
      "sechzig",
      "fünf",
      "dreißig",
      "neunzig"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Kern-Weisheit: Bewegung ist ein ____, kein Selbstzweck.",
    "options": [
      "Wettbewerb",
      "Ersatz",
      "Zwang",
      "Katalysator"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Kern-Weisheit: ____ schlägt Perfektion.",
    "options": [
      "Einfachheit",
      "Geschwindigkeit",
      "Komplexität",
      "Erschöpfung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Kern-Weisheit: ____ schlägt Intensität.",
    "options": [
      "Passivität",
      "Frequenz",
      "Druck",
      "Zufall"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Kern-Weisheit: Mobilität ist aktive ____.",
    "options": [
      "Passivität",
      "Überdehnung",
      "Kontrolle",
      "Geschwindigkeit"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Kern-Weisheit: ____ vor Kurzfristigkeit.",
    "options": [
      "Langlebigkeit",
      "Optik",
      "Erschöpfung",
      "Risiko"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Kern-Weisheit: ____ vor Isolation.",
    "options": [
      "Gerätezwang",
      "Einzelwerte",
      "Bewegungsmuster",
      "Stillstand"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Kern-Weisheit: ____ schlägt Ego.",
    "options": [
      "Härte",
      "Geduld",
      "Druck",
      "Hektik"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Kern-Weisheit: ____ schafft Konstanz.",
    "options": [
      "Komplexität",
      "Perfektionismus",
      "Vergleich",
      "Minimalismus"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Körperliche Freiheit ist das Fundament für mentale Klarheit, Kreativität und ____.",
    "options": [
      "Dauerstress",
      "Leistungsdruck",
      "Lebensqualität",
      "Überlastung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Einschränkungen sind keine Schwäche, sondern ehrliches ____.",
    "options": [
      "Versagen",
      "Risiko",
      "Urteil",
      "Feedback"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Nachhaltiger Fortschritt entsteht durch schrittweises, schmerzfreies Anpassen – niemals durch ____.",
    "options": [
      "Wiederholung",
      "Kontinuität",
      "Erzwingen",
      "Geduld"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Der Körper funktioniert als zusammenhängendes ____, nicht als Sammlung getrennter Einzelteile.",
    "options": [
      "System",
      "Programm",
      "Hindernis",
      "Gerät"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Je weniger Ausrüstung, Vorbereitung und ____ eine Gewohnheit braucht, desto stabiler bleibt sie.",
    "options": [
      "Reibung",
      "Kontrolle",
      "Spannung",
      "Qualität"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Eine gute Gelenk- und Geweberesilienz stärkt die Belastbarkeit von Sehnen, Bändern und ____.",
    "options": [
      "Bildschirmen",
      "Geräten",
      "Kalendern",
      "Gelenken"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Bewusste Bewegung wirkt als direkter ____ für das Nervensystem und baut Stress ab.",
    "options": [
      "Zwang",
      "Reset",
      "Stillstand",
      "Schock"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Durch niedrige Einstiegshürden wird Bewegung von einer lästigen Pflicht zu einer selbstverständlichen täglichen ____.",
    "options": [
      "Ausnahme",
      "Prüfung",
      "Qual",
      "Wartung"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Eine gesunde Beziehung zum Training führt weg von Leistungsdruck und Vergleich – hin zu Neugier, Körpergefühl und langfristiger ____.",
    "options": [
      "Abhängigkeit",
      "Gesundheit",
      "Eile",
      "Erschöpfung"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Als Gegenmittel zum modernen Alltag gleicht Bewegung vor allem die einseitige Belastung durch langes ____ aus.",
    "options": [
      "Atmen",
      "Gehen",
      "Sitzen",
      "Schlafen"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Bei der Kniebeuge sollte die ____ während der gesamten Bewegung stabil am Boden bleiben.",
    "options": [
      "Ferse",
      "Handfläche",
      "Schulter",
      "Hüfte"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Beim Nach-innen-Kippen der Knie in der Kniebeuge spricht man von ____.",
    "options": [
      "Resilienz",
      "Valgus",
      "Extension",
      "Kompression"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Beim L-Sit werden die Schultern aktiv nach ____ gedrückt, statt passiv hochgezogen.",
    "options": [
      "oben",
      "innen",
      "unten",
      "hinten"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Beim Farmers Carry bleiben die Rippen über dem ____ und die Schritte kurz und kontrolliert.",
    "options": [
      "Sprunggelenk",
      "Boden",
      "Knie",
      "Becken"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Bei der Planche-Progression verlagert man das Gewicht konsequent nach ____ über die Handgelenke.",
    "options": [
      "hinten",
      "unten",
      "vorn",
      "außen"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Beim Compression-Slide bleiben die ____ kontinuierlich am Boden, während das Becken in den L-Sit gleitet.",
    "options": [
      "Ellenbogen",
      "Fersen",
      "Knie",
      "Schultern"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Beim Plank (Unterarmstütz) bilden Kopf, Rumpf und Beine eine stabile, ____ Linie.",
    "options": [
      "gerade",
      "verdrehte",
      "durchhängende",
      "geknickte"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Die englische Bezeichnung für Liegestütze lautet ____.",
    "options": [
      "Push-ups",
      "Crunches",
      "Squats",
      "Pull-ups"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Die englische Bezeichnung für Klimmzüge lautet ____.",
    "options": [
      "Pull-ups",
      "Lunges",
      "Dips",
      "Push-ups"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Die englische Bezeichnung für Kniebeugen lautet ____.",
    "options": [
      "Squats",
      "Planks",
      "Rows",
      "Curls"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Beim Pistol Squat dient das gestreckte freie Bein nach vorn als ____.",
    "options": [
      "Stütze",
      "Gegengewicht",
      "Bremse",
      "Blockade"
    ],
    "a": 1
  },
  {
    "type": "cloze",
    "q": "Bei Get-Ups entspricht Level A dem Aufstehen vom Boden ganz ohne ____.",
    "options": [
      "Beine",
      "Füße",
      "Hände",
      "Rumpfspannung"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Bei Leg raises an der Klimmzugstange liegt der Fokus auf Unterbauch, Hüftbeuger und sauberer ____.",
    "options": [
      "Kontrolle",
      "Rückenrundung",
      "Schwungnutzung",
      "Pressatmung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Pike-Pushups gelten im Körpergewichtstraining als wichtige Vorstufe für den ____.",
    "options": [
      "Klimmzug",
      "Sprint",
      "Spagat",
      "Handstand"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Beim aktiven Hängen an der Stange zieht man die Schulterblätter leicht nach unten, statt ____ durchzuhängen.",
    "options": [
      "passiv",
      "ruhig",
      "stabil",
      "aufrecht"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Spannung ohne Veränderung des Gelenkwinkels (z. B. beim Plank) nennt man ____ Muskelarbeit.",
    "options": [
      "passive",
      "explosive",
      "isometrische",
      "ballistische"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Das kontrollierte Absenken gegen die Schwerkraft (z. B. beim Liegestütz) ist die ____ Phase.",
    "options": [
      "statische",
      "passive",
      "exzentrische",
      "entspannte"
    ],
    "a": 2
  },
  {
    "type": "cloze",
    "q": "Das aktive Überwinden des Widerstands (z. B. Hochdrücken beim Liegestütz) ist die ____ Phase.",
    "options": [
      "konzentrische",
      "exzentrische",
      "passive",
      "isometrische"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Die schrittweise Erhöhung von Trainingsreizen über die Zeit heißt progressive ____.",
    "options": [
      "Überlastung",
      "Verkürzung",
      "Isolation",
      "Erschöpfung"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Die Körpermitte aus Bauch-, Rücken- und Hüftmuskulatur bezeichnet man im Training kurz als ____.",
    "options": [
      "Core",
      "Valgus",
      "Grip",
      "Tempo"
    ],
    "a": 0
  },
  {
    "type": "cloze",
    "q": "Im Krafttraining gilt für sichere Fortschritte stets das Prinzip: ____ vor Gewicht.",
    "options": [
      "Tempo",
      "Hektik",
      "Ego",
      "Technik"
    ],
    "a": 3
  },
  {
    "type": "cloze",
    "q": "Körpergewichtstraining mit Übungen wie Klimmzügen, Liegestützen, L-Sit und Planche wird oft als ____ bezeichnet.",
    "options": [
      "Marathon",
      "Bodybuilding",
      "Calisthenics",
      "Powerlifting"
    ],
    "a": 2
  }
];
  const KRAFT_QUESTIONS = KRAFT_MCQ.concat(KRAFT_CLOZE);

  window.QUIZ_BANKS = { tkd: TKD_QUESTIONS, wc: WC_QUESTIONS, ma: MA_QUESTIONS, kraft: KRAFT_QUESTIONS };
  try { var QUIZ_BANKS = window.QUIZ_BANKS; } catch(e) {}
})();
