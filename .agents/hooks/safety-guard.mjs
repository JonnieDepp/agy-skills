// Deterministic PreToolUse safety guardrail for Google Antigravity
// Cross-platform (Windows/macOS/Linux), zero dependencies.

let raw = "";
for await (const chunk of process.stdin) {
  raw += chunk;
}

function respond(payload) {
  process.stdout.write(JSON.stringify(payload) + "\n");
  process.exit(0);
}

let input;
try {
  input = JSON.parse(raw || "{}");
} catch {
  respond({
    decision: "force_ask",
    reason: "Safety guard could not parse hook payload; manual confirmation required.",
  });
}

const toolName = input?.toolCall?.name || "";
const args = input?.toolCall?.args || {};

// 1. Protect secret / credential files from direct file tool access
if (["read_file", "write_file", "edit_file"].includes(toolName)) {
  const filePath = String(args.Path || args.path || "").replace(/\\/g, "/");
  const baseName = filePath.split("/").pop() || "";

  const isSafeEnvTemplate = /^\.env\.(example|sample|template)$/i.test(baseName);
  const isEnvFile = /^\.env(\..+)?$/i.test(baseName) && !isSafeEnvTemplate;
  const isSecretFile =
    /\.(pem|key|p12|pfx)$/i.test(baseName) ||
    /^(id_rsa|id_ed25519|id_ecdsa|credentials\.json|\.npmrc)$/i.test(baseName) ||
    /^service[-_]?account.*\.json$/i.test(baseName);

  if (isEnvFile || isSecretFile) {
    respond({
      decision: "deny",
      reason: `Blocked by safety-guard: direct access to secret/credential file (${baseName}) is not allowed.`,
    });
  }

  respond({ decision: "allow" });
}

// 2. Guard destructive shell / git commands
if (toolName === "run_command") {
  const cmd = String(args.CommandLine || args.command || "");

  const hardDenyRules = [
    {
      pattern: /\bgit\s+push\b[^\n;|&]*(?:\s--force(?!-with-lease)\b|\s-f\b)/i,
      reason: "Blocked by safety-guard: `git push --force / -f` can overwrite remote history. Use `--force-with-lease` or run manually.",
    },
    {
      pattern: /\bgit\s+reset\s+--hard\b/i,
      reason: "Blocked by safety-guard: `git reset --hard` permanently discards uncommitted changes.",
    },
    {
      pattern: /\bgit\s+clean\b[^\n;|&]*\s-[a-z]*f/i,
      reason: "Blocked by safety-guard: `git clean -f` permanently deletes untracked files.",
    },
    {
      pattern: /\bgit\s+add\b[^\n;|&]*\s\.env(?![\.\-](?:example|sample|template)\b)(?:\.[a-z0-9_-]+)?\b/i,
      reason: "Blocked by safety-guard: staging `.env` files is prohibited.",
    },
    {
      pattern: /\brm\s+-[a-z]*r[a-z]*f[a-z]*\s+(?:\/|~|\$HOME|\*)\s*($|[;|&])/i,
      reason: "Blocked by safety-guard: destructive recursive delete targeting root, home, or wildcard.",
    },
    {
      pattern: /\bRemove-Item\b[^\n;|&]*(?:C:\\(?:\s|$|["'])|\$HOME(?:\s|$|["'])|~(?:\s|$|["']))[^\n;|&]*-Recurse/i,
      reason: "Blocked by safety-guard: destructive recursive Remove-Item targeting drive root or home directory.",
    },
  ];

  for (const rule of hardDenyRules) {
    if (rule.pattern.test(cmd)) {
      respond({ decision: "deny", reason: rule.reason });
    }
  }

  const forceAskRules = [
    {
      pattern: /\bgit\s+push\b[^\n;|&]*\b(main|master)\b/i,
      reason: "Safety-guard: pushing directly to main/master requires explicit confirmation.",
    },
    {
      pattern: /\bgit\s+push\b[^\n;|&]*--force-with-lease\b/i,
      reason: "Safety-guard: force-with-lease push requires explicit confirmation.",
    },
    {
      pattern: /\bgit\s+branch\s+-D\b/,
      reason: "Safety-guard: force-deleting a git branch (`-D`) requires explicit confirmation.",
    },
    {
      pattern: /\bgit\s+(?:checkout\s+--\s+\.|restore\s+\.)\b/i,
      reason: "Safety-guard: discarding all working-tree changes requires explicit confirmation.",
    },
    {
      pattern: /\b(DROP\s+(?:TABLE|DATABASE)|TRUNCATE\s+TABLE)\b/i,
      reason: "Safety-guard: destructive SQL DDL statement requires explicit confirmation.",
    },
  ];

  for (const rule of forceAskRules) {
    if (rule.pattern.test(cmd)) {
      respond({ decision: "force_ask", reason: rule.reason });
    }
  }

  respond({ decision: "allow" });
}

respond({ decision: "allow" });
