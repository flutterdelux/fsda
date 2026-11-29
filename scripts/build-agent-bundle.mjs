import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const BUNDLE_DIR = path.join(ROOT_DIR, 'agent-bundle');
const ARCH_TARGET_DIR = path.join(BUNDLE_DIR, '.fsda', 'architecture');

const SOURCE_DIRS = ['architecture', 'conventions', 'guides', 'packages'];
const ROOT_FILES = ['getting-started.md'];

function copyMarkdownFiles(srcDir, destDir, baseRelative = '') {
  if (!fs.existsSync(srcDir)) return [];

  fs.mkdirSync(destDir, { recursive: true });
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  let collected = [];

  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    const relPath = baseRelative ? `${baseRelative}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      collected = collected.concat(copyMarkdownFiles(srcPath, destPath, relPath));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      let content = fs.readFileSync(srcPath, 'utf8');
      content = content.replace(/^---[\s\S]*?---\n+/, '');
      fs.writeFileSync(destPath, content.trim() + '\n', 'utf8');
      collected.push(relPath);
    }
  }

  return collected;
}

function build() {
  if (fs.existsSync(BUNDLE_DIR)) {
    fs.rmSync(BUNDLE_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(ARCH_TARGET_DIR, { recursive: true });

  const indexedPaths = [];

  for (const fileName of ROOT_FILES) {
    const srcFile = path.join(ROOT_DIR, fileName);
    if (fs.existsSync(srcFile)) {
      let content = fs.readFileSync(srcFile, 'utf8');
      content = content.replace(/^---[\s\S]*?---\n+/, '');
      fs.writeFileSync(path.join(ARCH_TARGET_DIR, fileName), content.trim() + '\n', 'utf8');
      indexedPaths.push(fileName);
    }
  }

  for (const dir of SOURCE_DIRS) {
    const src = path.join(ROOT_DIR, dir);
    const dest = path.join(ARCH_TARGET_DIR, dir);
    const files = copyMarkdownFiles(src, dest, dir);
    indexedPaths.push(...files);
  }

  const indexContent = `# FSDA Architecture Index

This directory contains the official **Feature Slice Driven Architecture (FSDA)** specifications.

## Start Here
- \`getting-started.md\` — Core principles, goals, and recommended reading order.

## All Reference Documents
${indexedPaths.map((p) => `- \`${p}\``).join('\n')}
`;
  fs.writeFileSync(path.join(ARCH_TARGET_DIR, 'README.md'), indexContent, 'utf8');

  const agentsMdContent = `# FSDA Workspace Instructions for AI Agents

This workspace follows **Feature Slice Driven Architecture (FSDA)** and uses **\`fsda_cli\` v2.0.0** for scaffolding and automation.

## Critical Guardrails (Always Enforce)
1. **Strict \`snake_case\`:** All apps, modules, features, folders, and Dart files must use \`snake_case\`.
2. **Layer Isolation:** \`domain\` must never import \`data\`, \`logic\`, \`ui\`, or Flutter widgets. \`ui\` must only interact with \`logic\` and \`domain\`.
3. **CLI-First Generation:** Prefer \`fsda_cli\` commands (\`fsda gen\`, \`fsda apply\`, \`fsda run\`, \`fsda compose\`, \`fsda drb\`, \`fsda fix-import\`) over manually creating boilerplate files.

## Architecture Specifications
Start by reading \`.fsda/architecture/getting-started.md\` for the core principles and recommended reading order, then explore the detailed specifications inside \`.fsda/architecture/\` (see \`.fsda/architecture/README.md\` for the full index):
- \`.fsda/architecture/getting-started.md\` — Core principles, goals, and recommended reading order.
- \`.fsda/architecture/architecture/\` — Overview, principles, structure, dependency rules, sequence pattern, and layer responsibilities (\`app\`, \`domain\`, \`data\`, \`logic\`, \`ui\`).
- \`.fsda/architecture/conventions/\` — Coding standards, commit conventions, and naming/file organization rules.
- \`.fsda/architecture/guides/\` — Development workflow, sequence decision guide, testing strategy, anti-patterns, and CLI tooling.
- \`.fsda/architecture/packages/\` — Shared workspace package conventions (\`app_core\`, \`app_l10n\`, \`app_ui\`).

## CLI Tooling Reference (\`fsda_cli\` v2.0.0)
If \`.fsda/cli/\` is present in this workspace, read \`.fsda/cli/README.md\` before running any \`fsda\` command or writing YAML plans:
- \`.fsda/cli/getting-started.md\` — End-to-end workspace & feature scaffolding workflows (Imperative, Declarative, and Batch modes).
- \`.fsda/cli/commands/\` — Exact flags, options, and examples for \`gen\`, \`gen-model\`, \`gen-sequence\`, \`gen-logic\`, \`gen-ui\`, \`compose\`, \`reg\`, \`plan\`, \`apply\`, \`run\`, \`drb\`, and \`fix-import\`.
- If \`.fsda/cli/\` is not installed, run \`fsda <command> --help\` to verify exact command options before execution.
`;

  fs.writeFileSync(path.join(BUNDLE_DIR, 'AGENTS.md'), agentsMdContent, 'utf8');

  console.log(`✅ Agent bundle built successfully (${indexedPaths.length} markdown files).`);
}

build();
