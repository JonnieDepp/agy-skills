# agy-skills — Google Antigravity Core Skill Vault & Project Template

Repository pusat berisi **12 core skills** tanpa tumpang tindih + **safety guardrail hook** (`.agents/hooks.json`) + starter context (`AGENTS.md`, `PRODUCT.md`, `DESIGN.md`) untuk Google Antigravity, siap dipakai baik di PC lokal maupun proyek remote GitHub.

## Daftar 12 Core Skills (`.agents/skills/`)

| Kategori | Skill | Fungsi Utama |
| :--- | :--- | :--- |
| **Spec & Arsitektur** | `grill-with-docs` | Interogasi desain/requirement sebelum ngoding + catat ADR/glossary |
| | `to-spec` | Sintesis diskusi jadi spec formal tanpa interview ulang |
| | `improve-codebase-architecture` | Audit modul dangkal (*deletion test*) & panduan refactor |
| **Clean Code & Hemat Token** | `ponytail` | Perubahan minimal, clean code, anti over-engineering |
| | `caveman` | Mode output singkat hemat token saat dibutuhkan |
| | `handoff` | Ringkas state kerja untuk lanjut di sesi/mesin lain |
| **UI/UX Anti-Slop** | `impeccable` | Primary UI craft (`init`, `critique`, `audit`, `polish`, `harden`, `DESIGN.md`) |
| **QA, Debug & Security** | `tdd` | Siklus Red-Green-Refactor & desain tes berkualitas |
| | `systematic-debugging` | Investigasi akar masalah ketat sebelum patch |
| | `verification-before-completion` | Wajib bukti output build/test sebelum klaim selesai |
| | `code-review` | Review 2-sumbu (*Standards* vs *Spec*) paralel |
| | `security-and-hardening` | Guardrail OWASP, auth, validasi input, & proteksi secret |

---

## Cara Pakai

### 1. Mulai Proyek Baru (Paling Cepat — Lokal & Remote)
Klik tombol **"Use this template"** di GitHub repository ini saat membuat repo baru.
Semua proyek baru otomatis membawa `.agents/skills/`, `AGENTS.md`, `PRODUCT.md`, dan `DESIGN.md` — begitu dibuka di Antigravity (lokal atau remote), seluruh skill & routing rule langsung aktif.

### 2. Pasang ke Repo Existing atau PC Baru (1 Perintah)
```powershell
# Pasang ke repo proyek yang sedang dibuka (.agents/skills/):
npx skills add JonnieDepp/agy-skills -a antigravity -y

# Atau pasang global ke PC baru (~/.gemini/config/skills/):
npx skills add JonnieDepp/agy-skills -a antigravity -g -y
```

### 3. Tambah Skill Conditional (Sesuai Tech Stack Proyek Saja)
Pasang langsung di root repo proyek yang membutuhkan (jangan di global PC agar tidak membebani context):
```powershell
# React / Next.js
npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices --skill vercel-composition-patterns -a antigravity -y

# Postgres / Supabase
npx skills add supabase/agent-skills --skill supabase-postgres-best-practices -a antigravity -y

# Backend / API berat
npx skills add addyosmani/agent-skills --skill api-and-interface-design --skill performance-optimization -a antigravity -y
```

---

## Prasyarat Plugin / MCP di Antigravity
MCP lokal tidak ikut ter-commit ke GitHub. Pastikan keduanya aktif di Antigravity pada setiap mesin yang dipakai:
1. **`context7`** — Dokumentasi library versi terbaru (anti-halusinasi API).
2. **`chrome-devtools-plugin`** — Audit visual, console/network error, LCP, dan aksesibilitas live di browser.
