# agy-skills — Google Antigravity Core Skill Vault & Apple HIG Starter

Repository pusat berisi **14 core skills tanpa tumpang tindih** + **safety guardrail hook** (`.agents/hooks.json`) + starter context **Apple HIG & Amati–Tiru–Modifikasi** (`AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, `references/`) untuk Google Antigravity.

## Daftar 14 Core Skills (`.agents/skills/`)

| Kategori | Skill | Fungsi Utama |
| :--- | :--- | :--- |
| **Workflow & Arsitektur** | `poteto-mode` | Router playbook rigor tinggi, data-shape-first, & bukti runtime |
| | `grill-me` | Wawancara *design tree* per ronde sebelum coding |
| | `how` | Tracing arsitektur & alur kode (read-only) sebelum edit |
| | `architect` | Sketsa *types*, *signatures*, & batas modul sebelum implementasi |
| | `handoff` | Ringkas state sesi untuk pindah sesi bersih (`1 modul = 1 sesi`) |
| | `find-skills` | Cari & rekomendasikan skill baru dari ekosistem `skills.sh` |
| **UI/UX & Apple HIG Craft** | `impeccable` | Primary UI craft (`shape`, `init`, `critique`, `audit`, `polish`, `harden`, `DESIGN.md`) |
| **Clean Code** | `ponytail` | Perubahan minimal, clean code, YAGNI, anti over-engineering |
| | `no-comments` | Hapus komentar narasi/banner/dead-code/JSDoc internal & flag workaround |
| **QA, Debug & Security** | `tdd` | Siklus Red-Green-Refactor & desain tes berkualitas |
| | `systematic-debugging` | Investigasi akar masalah ketat sebelum patch |
| | `security-and-hardening` | Guardrail OWASP, auth, validasi input, & proteksi secret |
| | `code-review` | Review 2-sumbu (*Standards* vs *Spec*) paralel |
| | `verification-before-completion` | Wajib bukti output build/test/browser sebelum klaim selesai |

> Untuk perencanaan besar sebelum eksekusi, gunakan `/plan` atau `grill-me`, lalu simpan hasilnya ke `PRODUCT.md`.

---

## Alur Kerja Standar (Amati–Tiru–Modifikasi)

1. Taruh screenshot/referensi UX & product description di `references/`.
2. Kunci fitur, flow, dan non-goals di `PRODUCT.md` (pakai `/grill-me` kalau masih ada yang ambigu).
3. Sesuaikan palet accent & token di `DESIGN.md` (default sudah memakai standar **Apple HIG**: *Clarity, Deference, Depth*).
4. Mulai bangun fitur per modul—`AGENTS.md` akan memaksa agen membaca `PRODUCT.md`, `DESIGN.md`, dan `references/` terlebih dahulu, lalu memverifikasi hasil live via `chrome-devtools-plugin`.

---

## Cara Pakai

### 1. Mulai Proyek Baru (Paling Cepat — Lokal & Remote)
Klik tombol **"Use this template"** di GitHub repository ini saat membuat repo baru.
Semua proyek baru otomatis membawa `.agents/skills/`, `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, dan `references/`.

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
