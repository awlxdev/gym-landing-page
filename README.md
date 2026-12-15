# Gym Landing Page — Modular React + Vite

Setiap section landing page dipisahkan menjadi file komponen sendiri. Struktur UI mengikuti referensi gambar yang diberikan.

## Menjalankan
```bash
npm install
npm run dev
```

## Struktur file
- `src/App.jsx`: menyusun urutan semua section.
- `src/components/Navbar.jsx`: navbar dan menu mobile.
- `src/components/Hero.jsx`: hero/banner utama.
- `src/components/TrainingPrograms.jsx`: empat kartu program latihan.
- `src/components/Coaches.jsx`: tiga kartu coach.
- `src/components/Results.jsx`: section real results.
- `src/components/MembershipPlans.jsx`: tiga paket membership.
- `src/components/Testimonials.jsx`: tiga testimoni member.
- `src/components/FinalCTA.jsx`: ajakan bergabung.
- `src/components/Footer.jsx`: footer dan sosial media.
- `src/data/siteData.js`: nama gym, nomor WhatsApp, foto, program, coach, paket, testimoni.
- `src/style.css`: seluruh styling dan responsive breakpoint.
- `src/main.jsx`: entry point React.
- `index.html`: metadata dan font.

## Data yang wajib diganti
Buka `src/data/siteData.js`, lalu ganti nama gym, nomor WhatsApp, tautan sosial media, foto, daftar program, coach, harga membership, dan testimoni dengan data resmi gym. Jangan publikasikan harga atau testimoni contoh sebagai data asli.
