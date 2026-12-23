---
name: no-comments
description: "Audit and strip unnecessary comments (narration, banners, commented-out code, workaround sermons, redundant internal JSDoc) from scoped files or the current diff, keeping only strict exceptions. Use for /no-comments, before code review, or when cleaning AI-generated comment slop."
---

# No Comments

Strip comments that restate what code does or apologize for weak code. Code explains itself via names, types, and structure.

## Scope

Use the caller's specified files or diff. Otherwise audit the current diff against the base branch (default `main`), including unstaged/staged working-tree changes.

## Exceptions (Only Keep These)

1. Legal or license headers.
2. Non-obvious behavior forced by an external dependency, platform, vendor, or protocol we cannot reshape (one line max).
3. `shortcut: <the limit>, <when to upgrade>` comments from `ponytail`.
4. Formatter pragmas (e.g., `// prettier-ignore`) and lint suppressions whose rule is purely style/pedantic.
5. Public API contract doc comments (exported library surface only — not internal helpers).
6. Issue or RFC links explaining a constraint code cannot express.

When uncertain whether an exception applies, delete the comment.

## Workflow

1. **Audit (fresh context for non-trivial diffs):** For multi-file diffs, optionally spawn a read-only/self audit subagent (`invoke_subagent`, `TypeName: "self"`, `Role: "Comment Auditor"`, `Model: "inherit"`) restricted to comment deletions + flagging workarounds. For small diffs, audit directly.
2. **Delete slop directly:** Remove narration (`// loop through items`), section banners (`// === Helpers ===`), commented-out code, redundant internal JSDoc, and workaround essays. Never polish a bad comment into a shorter alibi.
3. **Flag suppressions & workarounds (`MUST KILL`):**
   - Inspect `eslint-disable`, `@ts-ignore`, `@ts-expect-error`, and similar suppressions. If they hide real bugs/correctness/safety issues, flag the exact symbol as `MUST KILL` instead of keeping silently.
   - Comments saying `IMPORTANT`, `do not remove`, `too risky`, or `fine for now` on our own code are suspects — trace the symbol/caller first. If it is our own surprise (not an external constraint), delete the comment and flag the symbol for rename, extract, or type fix.
4. **Root-cause fix (minimal, in scope):** For trivial `MUST KILL` flags (dead path, unused param), clean them up directly. If a fix changes module shape, sketch with `architect` first before editing.
5. **Offer constraint encoding:** For real constraints kept only in prose, offer the cheapest type, runtime check, test, or lint rule to enforce it — delete the comment once encoded.
6. **Report:** Touched files, deletion count, kept exceptions (with reason), `MUST KILL` flags, and any open unenforced constraints.
