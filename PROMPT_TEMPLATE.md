# PROMPT_TEMPLATE.md

> **Hinweis:** Moderne Coding-Agents (z. B. Antigravity) laden [AGENTS.md](./AGENTS.md) automatisch.
> Dieses Template dient als kompakte Kopiervorlage für externe Tools ohne automatisches `AGENTS.md`-Loading.

## Ziel
Stabile, nachvollziehbare KI-Änderungen nach **Spec-Driven Development (SDD)** ohne Breaking Changes.

## Regeln
- Lies zuerst `AGENTS.md`, `ARCHITECTURE.md` und die betroffene Spec unter `specs/features/`.
- **Spec-First & Zwei-Zonen-Prinzip:** Bei neuen Features oder Verhaltensänderungen zuerst eine Change-Spec (`specs/changes/<name>.md` nach `specs/changes/TEMPLATE.md`) vorschlagen und vor Code-Änderungen abstimmen – **Teil 1** strikt fachlich ohne Code-/DOM-Begriffe, **Teil 2** als technischer Contract.
- Nur punktuell ändern, keine unaufgeforderten Refactorings.
- Bestehende DOM-IDs und `localStorage`-Keys nicht ohne Migrationsplan ändern.
- Nach Abschluss der Umsetzung: betroffene `specs/features/*.md` (Teil 1 fachlich, Teil 2 technisch) sowie ggf. `ARCHITECTURE.md` aktualisieren und Akzeptanzkriterien prüfen.

## Änderungsanforderung
[HIER BESCHREIBEN]

## Beispiel
Befolge `AGENTS.md` und `ARCHITECTURE.md`.
Prüfe zuerst `specs/features/<bereich>.md`, erstelle eine Change-Spec und warte auf Freigabe vor Code-Änderungen.

