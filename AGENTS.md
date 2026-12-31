# AGENTS.md

## Workflow Wajib: Amati–Tiru–Modifikasi (ATM)
Sebelum menulis kode fitur atau halaman baru, ikuti urutan ini:
1. **Amati:** Baca `PRODUCT.md`, `DESIGN.md`, dan periksa seluruh materi di `references/` (screenshot Mobbin/Pageflows, deskripsi produk, atau catatan UX). Jika requirement masih ambigu, jalankan `/grill-me` dulu—jangan menebak aturan bisnis.
2. **Tiru (Struktur & Flow):** Replikasi arsitektur informasi, navigasi, kepadatan layar, dan kelengkapan user flow (happy path + edge case) dari referensi. Dilarang menyalin nama brand atau copy mentah.
3. **Modifikasi & Craft:** Adaptasi ke domain `PRODUCT.md` dan kontrak visual Apple HIG di `DESIGN.md`. Sebelum klaim selesai, wajib verifikasi tampilan live di browser (desktop + mobile) serta pastikan build/typecheck/test lulus.

## Skill Routing (14 Core Skills — Zero Overlap)
Baca `SKILL.md` yang relevan di `.agents/skills/` sebelum eksekusi:
- **Orkestrasi rigor tinggi / cepat:** `poteto-mode` (router playbook + bukti runtime).
- **Requirement masih ambigu:** `grill-me` (wawancara *design tree* per ronde).
- **Pahami alur / arsitektur repo:** `how` (explorasi read-only sebelum ubah kode).
- **Desain lintas fungsi / modul baru:** `architect` (sketsa *types*, *signatures*, & batas modul dulu).
- **Menulis / mengubah kode:** `ponytail` (minimal diff, anti-bloat) + `tdd` untuk logic bisnis & bug fix.
- **UI / frontend / redesign / polish:** `impeccable` + patuhi `DESIGN.md` + cek visual, console & a11y di `chrome-devtools-plugin`.
- **Bug / error / test gagal:** `systematic-debugging` (cari root cause sebelum patch).
- **Auth / input user / DB / secret:** `security-and-hardening`.
- **Sebelum klaim selesai / commit / PR:** `no-comments` → `code-review` → `verification-before-completion` (wajib bukti output nyata).
- **Pindah sesi / lanjut modul baru:** `handoff` (ringkas state ke `%TEMP%` / `$TMPDIR`).
- **Cari / pasang skill baru:** `find-skills` (search `skills.sh` via `npx skills find`, konfirmasi sebelum install).

## Tech Stack & Commands
> Isi bagian ini saat memulai proyek baru.
- **Stack:** `[isi: mis. Next.js / TypeScript / Tailwind / Postgres]`
- **Install:** `[pnpm install]`
- **Dev:** `[pnpm dev]`
- **Typecheck:** `[pnpm tsc --noEmit]`
- **Lint:** `[pnpm lint]`
- **Test:** `[pnpm test]`

## Engineering & Git Hygiene
- **Kode bersih & minimal (No-Comments + Surgical):** sentuh hanya baris yang wajib diubah (jangan rapikan kode tetangga). **Dilarang menulis komentar *what*/narasi/header/JSDoc internal** — hanya izinkan constraint eksternal 1 baris, `shortcut:` (`ponytail`), atau pragma wajib compiler/linter.
- Sumber kebenaran bisnis adalah `PRODUCT.md`; sumber kebenaran visual adalah `DESIGN.md`. Jika instruksi chat bertentangan dengan file, konfirmasi dulu lalu perbarui filenya.
- Gunakan Conventional Commits (`feat:`, `fix:`, `refactor:`, `chore:`); 1 PR = 1 fokus perubahan.
- Dilarang commit `.env`, API key, token, atau credential apa pun.
- Validasi semua input di boundary API/DB; migrasi database wajib punya rencana rollback.
