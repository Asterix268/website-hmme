# Website HMME “Atmosphaira” ITB

Website Himpunan Mahasiswa Meteorologi ITB. Dibangun dengan Next.js, dengan Sanity sebagai admin panel supaya pengurus bisa memperbarui isi tanpa coding.

## Halaman

| Alamat | Isi |
| --- | --- |
| `/` | Peta cuaca, berita terbaru, agenda, tautan cepat, galeri |
| `/tentang` | Sejarah, visi misi, kabinet aktif |
| `/divisi` | Profil divisi dan biro, program kerja, anggota |
| `/berita` | Liputan, artikel, press release, open recruitment, lomba, beasiswa |
| `/kegiatan` | Agenda mendatang, arsip, dokumentasi foto |
| `/sumber-daya` | Materi kuliah, modul WRF dan praktikum, template laporan |
| `/prestasi-alumni` | Penghargaan, profil alumni, jejak karier |
| `/kontak` | Formulir, media sosial, alamat |
| `/studio` | Admin panel untuk pengurus |

## Menjalankan di komputer

Perlu [Node.js](https://nodejs.org) 22.21 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Website langsung jalan tanpa pengaturan apa pun, memakai isi awal dari `src/lib/isi-awal.ts`. Yang bertanda **Contoh isi** harus diganti sebelum diluncurkan.

## Menyambungkan admin panel (Sanity)

1. Buat proyek di https://www.sanity.io/manage dengan dataset `production` yang bersifat publik.
2. Salin `env.example` menjadi `.env.local`, lalu isi `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. Di halaman proyek Sanity, buka pengaturan API lalu bagian CORS origins. Tambahkan `http://localhost:3000` dan alamat website nanti, dengan opsi *Allow credentials* aktif.
4. Jalankan ulang `npm run dev`, lalu buka http://localhost:3000/studio.
5. Undang pengurus lain lewat menu anggota di halaman proyek Sanity.

Begitu Sanity tersambung, isi awal tidak dipakai lagi. Halaman menampilkan apa yang sudah diisi di admin panel. Cara mengisinya ada di [PANDUAN-PENGURUS.md](PANDUAN-PENGURUS.md).

## Integrasi

Semua opsional. Kalau kosong, bagian itu menampilkan pengganti yang wajar.

| Layanan | Yang diisi | Catatan |
| --- | --- | --- |
| Google Calendar | `GOOGLE_CALENDAR_ID`, `GOOGLE_API_KEY` | Kalender harus publik. Batasi API key hanya untuk Google Calendar API. |
| Instagram | `INSTAGRAM_TOKEN` | Perlu akun Business atau Creator dan aplikasi di Meta for Developers. Token berlaku 60 hari dan perlu diperbarui. |
| Google Forms | Diisi di admin panel, menu Pengaturan & profil | Pakai tautan lengkap `https://docs.google.com/forms/...` |
| Cuaca Bandung | Tidak perlu diisi | Dari [Open-Meteo](https://open-meteo.com/), gratis untuk pemakaian nonkomersial. Ini keluaran model, bukan pengamatan. |

Jangan pernah menyimpan token atau API key di dalam repo. Taruh di `.env.local` atau di pengaturan hosting.

## Meluncurkan ke Vercel

1. Masuk ke https://vercel.com dengan akun GitHub, lalu impor repo ini.
2. Isi variabel yang sama seperti di `env.example`. `NEXT_PUBLIC_SITE_URL` diisi alamat website yang sebenarnya.
3. Klik Deploy. Setiap perubahan di branch `main` akan otomatis terbit.
4. Tambahkan domain di pengaturan proyek. Untuk `hmme.itb.ac.id`, data DNS-nya perlu dipasang oleh pengelola domain ITB.

## Identitas visual

Tampilan mengikuti GDV HMME 2026: warna di bagian atas `src/app/gaya.css`, logo dan lambang divisi di `public/gdv/`. Judul memakai Baskervville miring tebal dan isi memakai Inter, keduanya font bebas. The Seasons adalah font berlisensi, jadi hanya tagar kabinet yang disimpan sebagai gambar vektor (`public/gdv/tagar.svg`), bukan berkas fontnya.

Saat kabinet berganti, cukup ubah warna di `gaya.css` dan ganti berkas di `public/gdv/` dengan nama yang sama.

## Struktur kode

```
src/app/(situs)/     halaman website
src/app/studio/      admin panel
src/app/gaya.css     semua warna dan gaya
src/components/      bagian yang dipakai berulang, termasuk plot stasiun
src/lib/isi-awal.ts  isi sebelum Sanity tersambung
src/lib/data.ts      pengambilan data dari Sanity
src/lib/integrasi.ts cuaca, Google Calendar, Instagram
src/sanity/schema.ts susunan formulir di admin panel
public/peta.svg      garis pantai (Natural Earth, domain publik) dan garis arus ilustrasi
```

Cek sebelum mengirim perubahan: `npm run typecheck` dan `npm run build`.
