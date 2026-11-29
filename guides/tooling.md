# Tooling

This document describes the official tooling ecosystem for Feature Slice Driven Architecture (FSDA).

## Status

**FSDA CLI (`fsda_cli`) is available.**

The tooling is officially delivered as an open-source, CLI-based scaffolding and workflow automation tool published on [pub.dev](https://pub.dev/packages/fsda_cli) under the BSD-3-Clause license.

## Core Capabilities

FSDA CLI enforces architectural consistency across workspaces by automating:

* **Workspace & Layer Scaffolding:** Generates standardized monorepo workspaces, apps, modules, and feature slices.
* **Naming & Structure Conventions:** Enforces `snake_case` naming, barrel exports, and file organization across domain, data, and presentation layers.
* **Sequence & Logic Generation:** Scaffolds end-to-end data-to-domain sequences, state management logic (BLoC/Cubit, Riverpod, Provider/GetX), and UI templates.
* **Dependency & Package Synchronization:** Manages centralized package versions (`.fsda/config.yaml`) and dependency injection wiring across modules and apps.

## Generation Workflows

FSDA CLI v2.0.0 supports three complementary workflows depending on your team's preference:

1. **Imperative Mode** — Execute direct terminal commands (`fsda gen`, `fsda compose`, `gen-model`, `gen-sequence`, `gen-logic`, `gen-ui`) for fast, on-the-fly scaffolding.
2. **Declarative Mode** — Define workspace, module, feature, and UI blueprints as structured YAML plans under `.fsda/plans/` and apply them via `fsda plan` and `fsda apply`.
3. **Batch Mode** — Write and edit sequences of CLI commands in `.fsda/run.sh`, then execute them sequentially in a single step using `fsda run`.

## Role of Architecture Documentation

While FSDA CLI automates boilerplate generation, structural wiring, and naming conventions, **architecture documentation remains the source of truth** for:

* designing business logic and domain boundaries
* choosing appropriate sequence patterns for each use case
* reviewing architectural trade-offs and custom UI compositions

## Resources

* **Package:** [fsda_cli on pub.dev](https://pub.dev/packages/fsda_cli)
* **CLI Documentation:** [FSDA CLI Docs](https://flutterdelux.github.io/fsda_cli/)
* **Source Repository:** [Github](https://github.com/flutterdelux/fsda_cli)
