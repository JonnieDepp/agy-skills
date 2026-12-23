---
name: handoff
description: "Compact the current conversation into a concise handoff document so a fresh agent session can pick up the work cleanly (ideal for 1 module = 1 session workflows). Use when invoking /handoff or ending a long session."
---

# Handoff

Write a handoff document summarising the current conversation so a fresh agent can continue the work cleanly. Save it to the temporary directory of the user's OS (`%TEMP%` on Windows, `$TMPDIR` or `/tmp` elsewhere) — not inside the project workspace.

Requirements:
1. Start the document with the date and time you wrote it, and note that every claim was true then but may have moved on (the next agent must verify state like branches, PRs, or files before acting on it).
2. Include a **"Suggested Skills"** section naming the exact installed skills the next session should use (e.g., `poteto-mode`, `tdd`, `ponytail`, `no-comments`, `impeccable`, `systematic-debugging`, `verification-before-completion`).
3. Include only what a fresh agent needs: current goal, completed decisions/changes (with file paths), open blockers/next step.
4. Do **not** duplicate content already captured in other artifacts (specs, plans, ADRs, issues, commits, diffs). Reference them by path or URL instead.
5. Redact any sensitive information (API keys, passwords, tokens, PII).
6. If the user passed a focus for the next session, tailor the handoff document specifically to it.

After saving, reply with the file path and a one-line prompt the user can paste into the new session.
