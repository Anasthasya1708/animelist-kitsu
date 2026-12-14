# AnimeList — Katalog Anime

Tugas akhir Pemrograman Web: website frontend berbasis Node.js (HTML, CSS, JavaScript) yang memanfaatkan **[Kitsu API](https://kitsu.docs.apiary.io)**, API anime gratis (tanpa API key).

## Fitur

- **Daftar konten**: menampilkan anime terpopuler, lengkap dengan poster, skor, tipe, jumlah episode, dan tahun, plus navigasi halaman.
- **Pencarian**: mencari anime berdasarkan judul. Kata kunci & halaman tersimpan di URL, jadi tombol *back* browser tetap berfungsi.
- **Detail konten**: sinopsis, skor, peringkat, genre, info tayang, studio, trailer YouTube, dan daftar karakter.
- Tampilan responsif (HP & desktop), animasi *loading*, serta pesan saat error atau hasil kosong.

## Teknologi

- HTML, CSS, JavaScript (ES Modules, `fetch` API)
- Node.js + [Vite](https://vitejs.dev) sebagai development server & build tool
- Kitsu API (JSON:API)

## Endpoint API yang dipakai

| Fitur | Endpoint |
|---|---|
| Daftar anime populer | `GET /anime?sort=popularityRank` |
| Pencarian | `GET /anime?filter[text]={judul}` |
| Detail | `GET /anime/{id}?include=categories,animeProductions.producer` |
| Karakter | `GET /anime/{id}/characters?include=character` |

## Struktur folder

```
animelist/
├── index.html        # Halaman daftar + pencarian
├── detail.html       # Halaman detail anime
├── src/
│   ├── api.js        # Fungsi pemanggilan Kitsu API
│   ├── main.js       # Logika halaman daftar & pencarian
│   ├── detail.js     # Logika halaman detail
│   └── style.css     # Tampilan
├── package.json
└── vite.config.js
```

## Cara menjalankan

Pastikan [Node.js](https://nodejs.org) sudah terpasang (versi 18 ke atas).

```bash
npm install
npm run dev
```

Lalu buka alamat yang muncul di terminal (biasanya `http://localhost:5173`).

Untuk versi produksi: `npm run build`, hasilnya ada di folder `dist/`.
