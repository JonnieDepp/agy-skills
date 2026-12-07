# AGENTS.md

## Skill Routing (Wajib Dipakai)
Sebelum mengeksekusi tugas, baca `SKILL.md` yang relevan di `.agents/skills/`:
- **Fitur baru / desain / requirement ambigu:** `grill-with-docs` (atau `to-spec` untuk merangkum diskusi jadi spec).
- **Menulis / mengubah kode:** `ponytail` (minimal diff, anti over-engineering) + `tdd` untuk logic bisnis & bug fix.
- **UI / frontend / redesign / polish:** `impeccable` + ikuti `DESIGN.md` + cek visual & console di Chrome DevTools.
- **Bug / error / test gagal:** `systematic-debugging` (wajib cari root cause sebelum patch).
- **Sebelum klaim selesai / commit / PR:** `verification-before-completion` (bukti output nyata) + `code-review`.
- **Auth / input eksternal / DB / secret:** `security-and-hardening`.
- **Audit arsitektur / tech debt:** `improve-codebase-architecture`.
- **Pindah sesi / pindah device remote:** `handoff`; mode hemat token: `caveman`.

## Tech Stack & Commands
> Isi bagian ini saat memulai proyek baru.
- **Stack:** `[isi: mis. Next.js / TypeScript / Tailwind / Postgres]`
- **Install:** `[pnpm install]`
- **Dev:** `[pnpm dev]`
- **Typecheck:** `[pnpm tsc --noEmit]`
- **Lint:** `[pnpm lint]`
- **Test:** `[pnpm test]`

## Engineering Standards
- Sumber kebenaran aturan bisnis adalah `PRODUCT.md`, dan sumber kebenaran visual adalah `DESIGN.md`. Jangan menebak aturan bisnis—tanyakan jika ambigu.
- Jika chat bertentangan dengan `PRODUCT.md` / `AGENTS.md`, konfirmasi dulu lalu perbarui filenya.
- Serahkan formatting & type safety ke linter/typechecker/CI, bukan tebakan manual.

## Git & Security Hygiene
- Gunakan Conventional Commits (`feat:`, `fix:`, `refactor:`, `chore:`); 1 PR = 1 fokus perubahan.
- Dilarang keras meng-commit `.env`, API key, token, atau credential apa pun.
- Validasi semua input di boundary API/DB; migrasi database wajib menyertakan rencana rollback.

## Prasyarat Lokal / Remote
- Skill proyek otomatis terbaca dari `.agents/skills/` di mesin lokal maupun remote.
- Aktifkan plugin/MCP berikut di Antigravity untuk hasil maksimal: `context7` (dokumentasi library terkini) dan `chrome-devtools-plugin` (audit UI, network, dan performa live).
