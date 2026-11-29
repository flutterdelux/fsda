# FSDA Workspace Instructions for AI Agents

This workspace follows **Feature Slice Driven Architecture (FSDA)** and uses **`fsda_cli` v2.0.0** for scaffolding and automation.

## Critical Guardrails (Always Enforce)
1. **Strict `snake_case`:** All apps, modules, features, folders, and Dart files must use `snake_case`.
2. **Layer Isolation:** `domain` must never import `data`, `logic`, `ui`, or Flutter widgets. `ui` must only interact with `logic` and `domain`.
3. **CLI-First Generation:** Prefer `fsda_cli` commands (`fsda gen`, `fsda apply`, `fsda run`, `fsda compose`, `fsda drb`, `fsda fix-import`) over manually creating boilerplate files.

## Architecture Specifications
Start by reading `.fsda/architecture/getting-started.md` for the core principles and recommended reading order, then explore the detailed specifications inside `.fsda/architecture/` (see `.fsda/architecture/README.md` for the full index):
- `.fsda/architecture/getting-started.md` — Core principles, goals, and recommended reading order.
- `.fsda/architecture/architecture/` — Overview, principles, structure, dependency rules, sequence pattern, and layer responsibilities (`app`, `domain`, `data`, `logic`, `ui`).
- `.fsda/architecture/conventions/` — Coding standards, commit conventions, and naming/file organization rules.
- `.fsda/architecture/guides/` — Development workflow, sequence decision guide, testing strategy, anti-patterns, and CLI tooling.
- `.fsda/architecture/packages/` — Shared workspace package conventions (`app_core`, `app_l10n`, `app_ui`).

## CLI Tooling Reference (`fsda_cli` v2.0.0)
If `.fsda/cli/` is present in this workspace, read `.fsda/cli/README.md` before running any `fsda` command or writing YAML plans:
- `.fsda/cli/getting-started.md` — End-to-end workspace & feature scaffolding workflows (Imperative, Declarative, and Batch modes).
- `.fsda/cli/commands/` — Exact flags, options, and examples for `gen`, `gen-model`, `gen-sequence`, `gen-logic`, `gen-ui`, `compose`, `reg`, `plan`, `apply`, `run`, `drb`, and `fix-import`.
- If `.fsda/cli/` is not installed, run `fsda <command> --help` to verify exact command options before execution.
