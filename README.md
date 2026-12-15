# Gym Landing Page — Modular React + Vite

Landing page gym berbasis React dan Vite dengan struktur komponen modular. Setiap section dipisahkan menjadi file komponen tersendiri agar mudah dikelola dan dikembangkan.

Desain UI mengikuti referensi gambar yang diberikan. Pertahankan layout, urutan section, komposisi, warna, tipografi, dan responsive design sesuai referensi.

## Preview

![Gym Landing Page Preview](public/assets/img/gym.png)

## Menjalankan Project

```bash
npm install
npm run dev
```

## Struktur Folder

```text
gym-landing-page/
├── public/
│   └── assets/
│       └── img/
│           └── gym.png
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── TrainingPrograms.jsx
│   │   ├── Coaches.jsx
│   │   ├── Results.jsx
│   │   ├── MembershipPlans.jsx
│   │   ├── Testimonials.jsx
│   │   ├── FinalCTA.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── siteData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
├── index.html
├── package.json
├── README.md
└── LICENSE
```

## Komponen

- `src/App.jsx`: menyusun urutan seluruh section.
- `src/components/Navbar.jsx`: navigasi dan menu mobile.
- `src/components/Hero.jsx`: hero/banner utama.
- `src/components/TrainingPrograms.jsx`: kartu program latihan.
- `src/components/Coaches.jsx`: kartu coach.
- `src/components/Results.jsx`: section hasil latihan.
- `src/components/MembershipPlans.jsx`: paket membership.
- `src/components/Testimonials.jsx`: testimoni member.
- `src/components/FinalCTA.jsx`: ajakan bergabung.
- `src/components/Footer.jsx`: footer dan sosial media.
- `src/data/siteData.js`: konfigurasi konten landing page.
- `src/style.css`: styling dan responsive breakpoint.
- `src/main.jsx`: entry point React.
- `index.html`: metadata halaman dan font.

## Assets Gambar

Semua gambar lokal disimpan di:

```text
public/assets/img/
```

Contoh gambar:

```text
public/assets/img/gym.png
```

Untuk memanggil gambar tersebut dari React:

```jsx
<img src="/assets/img/gym.png" alt="Gym" />
```

## Data yang Wajib Diganti

Buka `src/data/siteData.js`, lalu sesuaikan:

- Nama dan identitas gym.
- Nomor WhatsApp.
- Tautan sosial media.
- Foto gym dan coach.
- Daftar program latihan.
- Informasi coach.
- Harga membership.
- Testimoni member.

Gunakan data resmi gym. Jangan mempublikasikan harga, profil coach, atau testimoni contoh seolah-olah merupakan informasi asli.

## Catatan Pengembangan

- Pertahankan struktur komponen modular.
- Jangan mengubah desain utama dari referensi.
- Gunakan folder `public/assets/img/` untuk gambar lokal.
- Pastikan tampilan desktop dan mobile tetap responsif.

## License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.

Copyright (c) 2026 Awlxdev.