---
title: "Repo overhaul: cleaning up a codebase without changing what it does"
headline: "Repo overhaul: *clean up without changing a thing.*"
summary: "A Claude Code skill that restructures a repo by feature, proves nothing changed, adds tests and writes the docs, all in one run."
label: "claude code / skills"
date: "2026-12-06"
tags: ["Claude Code", "Refactoring", "Tooling"]
---

Most repositories go through the same stage. The code works and ships, but the folder structure grew by accident, there are no tests, the README is out of date, and the only person who knows how to run it is whoever wrote it last.

Fixing that is usually a choice between two bad options. You can leave it alone, or you can do a big cleanup and hope nothing breaks. `repo-overhaul` is a Claude Code skill built around a third option: reorganize, document and test the repo **without changing any runtime behavior**, and prove it afterwards rather than hope.

## What it does in *one run*

1. **Reorganizes source folders by feature.** Files move and import lines change. Nothing else changes.
2. **Proves the restructure is safe.** The staged diff may contain only import lines, and the analyzer must report the same set of issues before and after.
3. **Adds a small test suite that passes.** It covers code that runs without backend services: models, static data, pure helpers and simple widgets.
4. **Writes or refreshes the docs:** `CLAUDE.md`, `AGENTS.md`, `GEMINI.md` and `README.md`.
5. **Restores lockfiles and generated files** that tooling rewrote along the way.
6. **Ends with a short report** listing what was done, what needs your attention, and what to do next.

It stages all of this and stops there. Nothing is committed unless you ask.

## The part that matters: *proving it*

Anyone can move files around. What makes a restructure trustworthy is being able to show that the program is the same program afterwards. The skill relies on two mechanical checks instead of a careful read of the diff.

### 01 / The diff contains only imports

`check_imports_only.py` reads the staged diff and fails with exit code 1 if any changed line is not an import. It uses git's rename detection, so a moved file only shows the lines that were actually edited, not the whole file as deleted and re-added. If a function body, a constant or a config value changed, the check fails.

```bash
python -I scripts/check_imports_only.py --lang dart [--paths lib] [--unstaged]
```

It supports `dart`, `ts`, `js`, `python`, `go`, `kotlin` and `java`.

### 02 / The analyzer reports the same issues

A diff of only import lines can still be wrong if an import now points at the wrong file. So the skill runs the project's analyzer or linter before and after, and compares the two outputs with `compare_analyzer.py`.

The comparison is the clever bit. It treats each output as a **multiset of issues** and ignores file paths and line and column positions. A warning in a file that moved from `lib/utils.dart` to `lib/core/utils.dart` is the same warning, so it doesn't count as new. A missing-import error that wasn't there before does count, and the script prints what appeared or disappeared and exits 1.

```bash
python -I scripts/compare_analyzer.py analyze_before.txt analyze_after.txt
```

> **No analyzer, no restructure**
> If the stack has no analyzer or compiler to check against, the skill skips the restructure and produces docs (and possibly tests) instead. A refactor it can't verify is one it won't make.

## Tests that *actually pass*

The tests are deliberately limited. Rather than mocking a database or an API to reach some coverage number, the skill only tests what runs on its own: models, static data, pure helpers and simple widgets. The result is a small suite that passes, which gives the repo a starting point for more tests.

## One set of docs, *three agents*

The docs step accounts for the fact that more than one coding agent may work on the same repo. `CLAUDE.md` and `AGENTS.md` have the same body, and `GEMINI.md` imports `AGENTS.md` instead of copying it. Claude Code, tools that read `AGENTS.md`, and Gemini CLI all get the same instructions from what is effectively one source. `README.md` is rewritten to match the new layout.

## Cleaning up *after itself*

Running installs, analyzers and test runners tends to leave changes behind: rewritten lockfiles, regenerated files. The skill restores those, so the staged change is the overhaul and nothing else.

The closing report then flags what needs a person:

- Possible secrets, spotted by file name
- Errors that existed before the run
- Problems in the project manifest

## Using *it*

Once it's installed you can describe the job in plain words, such as "set this repo up properly" or "clean up the folder structure and add tests", or invoke it directly:

```terminal title="~/projects/my-app" shell="claude" status="claude code"
> /repo-overhaul
> /repo-overhaul docs-only
> /repo-overhaul no-tests
> /repo-overhaul layout=features grouped under lib/src/features
```

| Argument | Effect |
| --- | --- |
| *(none)* | Run every step |
| `docs-only` | Skip the restructure and the tests |
| `no-restructure` | Skip the restructure |
| `no-tests` | Skip writing tests |
| `no-readme` | Skip the README |
| `layout=<description>` | Use your target layout instead of the proposed one |

Anything else you pass is treated as extra guidance.

### Requirements

- A git repository with a **clean working tree**. If you run it on the default branch, the skill creates a working branch first.
- The project's own toolchain (`flutter`, `node`, `python`, `go`, …). Without an analyzer the restructure can't be checked, so it is skipped.
- Python 3 for the helper scripts, which use only the standard library.

## Supported *stacks*

| Stack | Restructure | Notes |
| --- | --- | --- |
| **Flutter / Dart** | Fully scripted with `move_and_rewrite_imports.py` | Best supported; includes known SDK and manifest pitfalls |
| **Node / TypeScript** | Via the language server or ts-morph | Respects `tsconfig.json` path aliases |
| **Python** | Via `rope` or manual moves | Watches for string references (entry points, `INSTALLED_APPS`, Celery task names) |
| **Go** | Manual moves | Keeps package names unchanged |
| **Other** | Only with an analyzer or compiler to check against | Otherwise the restructure is skipped |

### The Dart mover

Flutter gets the most support because the move itself is scripted. `move_and_rewrite_imports.py` takes a JSON mapping of old paths to new paths and moves each file with `git mv`. It then rewrites every internal import, relative or `package:<name>/`, to the canonical `package:<name>/<new path>` form.

```json
{"constants.dart": "core/constants.dart", "auth/login.dart": "features/auth/login.dart"}
```

```bash
python -I scripts/move_and_rewrite_imports.py --root . --src lib --package my_app \
    --mapping mapping.json [--keep main.dart] [--extra-dirs test] [--dry-run]
```

It refuses to start unless the plan is complete and consistent. Every `.dart` file under `--src` must be in the mapping or in `--keep`, no two files may map to the same target, and every internal import must resolve. If any of that fails, it stops before touching anything. It also updates imports in your test directories and removes folders left empty.

> **Usable on their own**
> The three scripts in `scripts/` don't depend on the skill. They run with `python -I` (isolated mode), so you can drop the imports-only check or the analyzer comparison into your own refactoring workflow or CI.

## Installing *it*

Copy or symlink the folder into `~/.claude/skills/repo-overhaul/` to use it in every project, or into `<project>/.claude/skills/repo-overhaul/` for one project.

```text
repo-overhaul/
├── SKILL.md              # the skill: frontmatter + step-by-step instructions
├── README.md
├── references/
│   └── stacks.md         # per-stack commands, import styles, gotchas
└── scripts/
    ├── move_and_rewrite_imports.py
    ├── check_imports_only.py
    └── compare_analyzer.py
```

Per-stack install, analyze and test commands, and the files each stack's tooling regenerates, are in `references/stacks.md`.

## Why this *approach*

A cleanup commit nobody can review is a liability. Giving the skill strict limits (only imports change, analyzer output stays the same, tests only for what runs without services, nothing committed without you) is what makes its output reviewable. You get a feature-based layout, a starting test suite, current docs for every agent that works on the repo, and evidence that the app behaves exactly as it did before.

Questions or ideas? Find me through [d4rkr0n1n.github.io](https://d4rkr0n1n.github.io).
