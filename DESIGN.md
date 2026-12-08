# DESIGN.md — Apple HIG Inspired System

## 1. Filosofi Desain (Apple HIG Core)
- **Clarity (Kejelasan):** Konten adalah bintang utama. Teks terbaca jelas di semua ukuran, ikon presisi dengan satu gaya konsisten, dan setiap kontrol menamai aksinya secara langsung (tanpa jargon).
- **Deference (Mengalah pada Konten):** Chrome UI (sidebar, toolbar, border, background) harus tenang dan netral. Hindari dekorasi yang bersaing dengan data atau tugas utama pengguna.
- **Depth (Hierarki & Kedalaman Halus):** Bedakan lapisan lewat perubahan permukaan netral bertingkat, hairline border halus, dan material transparan seperlunya—bukan shadow tebal atau kotak-kotak bertumpuk.

## 2. Arah Visual & Anti-Patterns
- **Tone:** Simple, clean, tenang, presisi tinggi, terasa instan saat dipakai (*Restrained / Operate*).
- **Dilarang Keras (Anti-Slop):**
  - Gradient warna-warni generik AI, glow/neon halo, atau teks gradient.
  - Kartu di dalam kartu (*nested cards*) atau dashboard penuh widget dekoratif tanpa fungsi.
  - Eyebrow/kicker di atas heading utama atau penomoran section dekoratif (`01`, `02`).
  - Emoji sebagai pengganti ikon UI, animasi pamer yang memperlambat tugas, dan modal untuk tugas yang bisa dikerjakan inline.

## 3. Design Tokens
- **Surface & Netral (Layered Neutrals):**
  - Light mode: Canvas `#FFFFFF` / `#F5F5F7`, Secondary/Sidebar `#F5F5F7` / `#FBFBFD`, Hairline Border `rgba(0, 0, 0, 0.08)`, Text Primary `#1D1D1F`, Text Secondary `#6E6E73`.
  - Dark mode (jika didukung): Canvas `#000000` / `#1C1C1E`, Elevated `#2C2C2E`, Hairline Border `rgba(255, 255, 255, 0.12)`, Text Primary `#F5F5F7`, Text Secondary `#98989D`.
- **Accent & Semantic (Maksimal 1 Accent Utama):**
  - Primary Accent: `[#007AFF atau 1 warna brand produk]` — hanya dipakai untuk aksi utama, status aktif/terpilih, dan fokus ring.
  - Semantic: Success `#34C759`, Warning `#FF9F0A`, Error `#FF3B30`.
- **Tipografi:**
  - Font Stack: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif` (atau self-hosted sans presisi); angka tabular (`font-variant-numeric: tabular-nums`) wajib untuk tabel, harga, dan metrik.
  - Skala ketat & jelas: Page Title `24–28px` (weight `600`, tracking `-0.02em`), Section `17–18px` (`600`), Body `14–15px` (`400`, line-height `1.5`), Caption/Meta `12–13px`. Lebar bacaan prosa `65–75ch`.
- **Spacing, Radius & Elevation:**
  - Grid `4px / 8px`: gap antar grup lega (`24–32px`), padding komponen rapat-presisi (`12–16px`), spasi di atas heading lebih besar daripada di bawahnya.
  - Radius konsisten: Control/Input/Button `8–10px`, Container/Sheet `12–16px`, Pill hanya untuk tag/badge kecil.
  - Pilih **border hairline** atau **soft elevation shadow** yang sangat tipis (`0 1px 3px rgba(0,0,0,0.06)`), jangan menumpuk keduanya secara berlebihan.

## 4. Interaksi, HIG Ergonomics & Aksesibilitas
- **Touch & Click Targets:** Minimal `44×44px` di mobile/touch dan `36–40px` tinggi kontrol standar di desktop dengan area klik lega.
- **4+1 States Wajib:** Setiap view, tombol, dan form wajib menangani **default/hover/focus, loading (skeleton), empty (informatif + CTA), error (jelas + cara pulih), dan success**.
- **Motion Purposeful:** `150–250ms` `cubic-bezier(0.22, 1, 0.36, 1)` hanya untuk transisi state (hover, drawer, disclosure); zero entrance animation yang menghambat kerja.
- **Aksesibilitas & Browser Polish:** Kontras minimal WCAG AA (`≥4.5:1` teks), navigasi keyboard lengkap (`Tab`, `Esc`, `Enter`), focus ring bertema accent, serta custom scrollbar/text-selection selaras palet.
