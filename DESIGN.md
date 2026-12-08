---
name: apple-hig-starter
description: Simple, clean, restrained interface inspired by Apple Human Interface Guidelines (Clarity, Deference, Depth).
colors:
  accent: "#007AFF"
  accent-hover: "#0062CC"
  surface-canvas: "#FFFFFF"
  surface-secondary: "#F5F5F7"
  surface-elevated: "#FBFBFD"
  text-primary: "#1D1D1F"
  text-secondary: "#6E6E73"
  border-hairline: "rgba(0, 0, 0, 0.08)"
  success: "#34C759"
  warning: "#FF9F0A"
  error: "#FF3B30"
typography:
  heading:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface-canvas}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
---

# DESIGN.md — Apple HIG Inspired System

## Overview
- **Prinsip Inti (Apple HIG):**
  - **Clarity:** Konten dan aksi utama langsung terbaca; setiap tombol menamai aksinya secara spesifik.
  - **Deference:** Chrome UI (sidebar, toolbar, background) tetap netral dan tenang agar data/tugas pengguna menjadi fokus utama.
  - **Depth:** Gunakan lapisan permukaan netral bertingkat dan border hairline halus untuk memisahkan hierarki, bukan kotak-kotak berat.

## Colors
- Gunakan netral berlapis (`{colors.surface-canvas}` untuk area kerja utama, `{colors.surface-secondary}` untuk sidebar/panel).
- Maksimal **1 warna accent** (`{colors.accent}`) khusus untuk aksi utama, item aktif, dan focus ring—bukan dekorasi.
- Kontras teks minimal WCAG AA (`≥4.5:1` teks normal, `≥3:1` teks besar). Dark mode mengikuti pasangan netral gelap (`#000000` / `#1C1C1E` / `#2C2C2E`, border `rgba(255, 255, 255, 0.12)`).

## Typography
- Gunakan satu keluarga sans-serif bersih di seluruh product UI; wajib `font-variant-numeric: tabular-nums` untuk angka di tabel, harga, dan metrik.
- Skala ketat dan jelas (`24–28px` Page Title, `17–18px` Section, `14–15px` Body, `12–13px` Caption); lebar bacaan prosa `65–75ch`.

## Layout
- Grid `4px / 8px` dengan napas lega (`24–32px` antar grup, `12–16px` padding internal). Beri spasi lebih besar di atas heading daripada di bawahnya.
- Responsif secara struktural (collapse sidebar, stack kolom, tabel adaptif) tanpa merusak keterbacaan.

## Elevation & Depth
- Pilih **border hairline** (`{colors.border-hairline}`) atau **soft shadow tipis** (`0 1px 3px rgba(0, 0, 0, 0.06)`), jangan menumpuk keduanya sekaligus.
- Hindari *nested cards* (kartu di dalam kartu) dan modal untuk tugas yang bisa diselesaikan secara inline.

## Shapes
- Radius seragam: `8px` untuk tombol/input/control, `12–16px` untuk panel/drawer/sheet, pill hanya untuk badge status kecil.

## Components
- **Hit Targets:** Minimal `44×44px` pada mobile/touch dan tinggi kontrol `36–40px` di desktop.
- **States Wajib:** Setiap view dan kontrol harus menangani **default, hover, focus-visible, active, disabled, loading (skeleton), empty (informatif + CTA), error (masalah + pemulihan), dan success**.
- **Motion Purposeful:** `150–250ms` `cubic-bezier(0.22, 1, 0.36, 1)` hanya untuk transisi state (hover, drawer, disclosure).
- **Browser Surface Polish:** Selaraskan focus ring, text selection, dan scrollbar dengan palet tema.

## Do's and Don'ts
- **Do:** Gunakan ikon satu gaya konsisten dari library vector (mis. Lucide/SF Symbols style), empty state yang membimbing aksi pertama, dan shortcut keyboard standar (`Tab`, `Esc`, `Enter`).
- **Don't:** Dilarang gradient warna-warni AI, glow/neon halo, teks gradient, eyebrow/kicker di atas heading, penomoran section dekoratif (`01`, `02`), atau emoji sebagai pengganti ikon UI.
