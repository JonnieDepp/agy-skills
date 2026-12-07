# DESIGN.md

## Arah Visual & Karakter
- **Tone:** [mis. editorial bersih, dashboard fungsional padat informasi, utilitarian modern]
- **Anti-Patterns (Dilarang):** generic purple/blue AI gradients, glassmorphism berlebihan, kartu dekoratif tanpa fungsi, copywriting robotik.

## Design Tokens
- **Warna:** Primary `[#...]`, Surface `[#...]`, Text `[#...]`, Border `[#...]`, Semantic (Success/Warning/Error) `[#...]`
- **Tipografi:** Heading `[Font]`, Body `[Font]`, Mono `[Font]` + skala ukuran konsisten.
- **Spacing & Radius:** Base grid `4px/8px`, border-radius seragam `[mis. 6px/8px]`.

## Standar Interaksi & Aksesibilitas
- Setiap view/form wajib menangani 4 state: **loading, empty, error, success**.
- Kontras minimal WCAG AA, fokus keyboard jelas, dan layout wajib responsif (mobile + desktop).
