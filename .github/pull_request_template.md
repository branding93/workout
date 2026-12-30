## Zusammenfassung
<!-- Kurz beschreiben, was geändert wurde und warum. -->

## Spec-Bezug (Spec-Driven Development)
- **Change-Spec / Feature-Spec:** <!-- z. B. specs/changes/<name>.md oder specs/features/<bereich>.md -->
- **Betroffene Requirement-IDs:** <!-- z. B. REQ-QUIZ-02, REQ-TMR-06 -->
<!-- Falls kein Spec-Update nötig ist (reine Tippfehler / trivialer CSS-Tweak ohne Verhaltensänderung), bitte hier kurz begründen und das Label `no-spec-needed` setzen oder `[no-spec]` im PR-Titel/Text ergänzen. -->

## SDD-Checkliste
- [ ] Betroffene `specs/features/*.md` geprüft und im Zwei-Zonen-Format aktualisiert (Teil 1 fachlich ohne Code-Begriffe, Teil 2 technischer Contract; oder begründet mit `no-spec-needed`)
- [ ] Alle fachlichen Akzeptanzkriterien geprüft (Desktop `>= 901 px` & Mobile `<= 900 px`)
- [ ] Bestehende DOM-IDs unverändert (oder bewusst in Spec & `ARCHITECTURE.md` dokumentiert)
- [ ] `localStorage`-Kompatibilität & ggf. Migration in `safeLoad()` geprüft
- [ ] `ARCHITECTURE.md` aktualisiert (falls Struktur, IDs, Datenfluss oder Migrationen betroffen)
- [ ] Keine unaufgeforderten Refactorings enthalten
