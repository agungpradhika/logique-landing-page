# Design Logique Landing Page

Landing page statis untuk agency digital. Termasuk hero, portfolio, services, testimonials, dan footer yang sudah responsive.

## Menjalankan secara lokal

1. Clone repo ini.
2. Buka file `index.html` langsung di browser **atau** jalankan server statis:
   ```bash
   # contoh pakai Python
   python3 -m http.server 8000
   # lalu buka http://localhost:8000
   ```
   Bisa juga pakai ekstensi Live Server di VS Code atau `npx serve`.

## Struktur singkat

- `index.html` — markup utama.
- `styles.css` — styling dan breakpoint responsif.
- `app.js` — interaksi (menu mobile, scroll animation, klik testimonial, dll).
- `assets/` — gambar dan ikon.

## Catatan

- Pastikan terkoneksi ke internet untuk font awesome CDN di `<head>`.
- Jika mengubah asset, perbarui path di `index.html` atau `styles.css`.
