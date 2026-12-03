# Etech Guitar Workshop — laman web

Laman satu muka surat (HTML, CSS dan JavaScript biasa, tanpa build step).

## Struktur
- `index.html` — kandungan laman
- `css/style.css` — gaya dan animasi
- `js/main.js` — FAQ accordion, borang ke WhatsApp, animasi scroll sandaran
- `assets/` — logo, gambar gitar, klip video proses

## Cara guna
Buka `index.html` terus dalam pelayar, atau muat naik seluruh folder ke mana-mana hosting statik (Netlify, Vercel, GitHub Pages, cPanel).

## Perlu ditukar sebelum live
- Gambar `assets/gitar-*.jpg` ialah versi resolusi rendah sementara. Gantikan dengan gambar sebenar (nisbah 16:9, sekurang-kurangnya 1600px lebar) dengan nama fail yang sama.
- Harga setup gitar klasik masih ditanda `[Harga gitar klasik]` dalam `index.html`.
- Nombor WhatsApp ada dalam `index.html` (pautan wa.me) dan `js/main.js` (pemboleh ubah `WA`).
