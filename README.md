# Canva Rounded Corners App

UI untuk membuat shape persegi panjang dengan radius per-sudut (TL, TR, BR, BL), mengekspor sebagai SVG, dan siap diintegrasikan dengan Canva Apps SDK.

## Fitur
- Input `width`/`height`
- Radius per sudut: `Top-Left`, `Top-Right`, `Bottom-Right`, `Bottom-Left`
- Opsi link/unlink semua sudut
- Warna `fill`, `stroke`, dan `strokeWidth`
- Preview SVG langsung di UI
- Download SVG dan Data URL

## Struktur
- `src/utils/svg.ts` — Fungsi `roundedRectPath()`, `normalizeRadii()`, builder SVG, dan konversi ke Data URL.
- `src/App.tsx` — UI utama dan preview.
- `src/main.tsx`, `index.html`, `styles.css` — Bootstrap dan styling dasar.

## Menjalankan secara lokal
1. Pastikan Node.js 18+ terpasang.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Jalankan dev server:
   ```bash
   npm run dev
   ```
4. Buka URL yang ditampilkan oleh Vite (misal http://localhost:5173).

## Integrasi Canva Apps SDK (rencana)
Catatan: SDK resmi Canva hanya berjalan di lingkungan Canva. Untuk integrasi:
- Tambahkan dependency SDK sesuai dokumentasi Canva Apps (lihat docs Canva terbaru).
- Di dalam `App.tsx`, ganti fungsi `insertToCanva()` yang saat ini berupa stub alert menjadi pemanggilan SDK untuk menyisipkan asset SVG.
- Pola umum yang diperlukan:
  - Konversi SVG string menjadi blob/file atau data URL.
  - Gunakan API penyisipan media/element Canva Apps untuk memasukkan SVG ke desain aktif.

Langkah garis besar (pseudocode):
```ts
// 1) Bangun SVG string (sudah tersedia sebagai svgString)
// 2) Buat file/asset dari SVG
// 3) Panggil Canva Apps SDK untuk insert ke canvas
```

Silakan merujuk ke dokumentasi Canva Apps terkini untuk nama package, metode insert media/element, dan cara registrasi app + manifest. Karena API bisa berubah, file ini tidak mengunci pada nama package tertentu.

## Catatan teknis
- Normalisasi radius dilakukan agar jumlah radius per sisi tidak melebihi lebar/tinggi sesuai aturan SVG.
- Path menggunakan perintah `A` (arc) untuk setiap sudut.

## Lisensi
MIT
