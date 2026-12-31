# Panduan kontribusi

Untuk staf dan anak magang yang mau ikut mengubah website HMME.

Aturan utamanya satu: **jangan mengubah `main` langsung.** Apa pun yang masuk ke `main` langsung tayang di https://website-hmme.vercel.app. Buat perubahan di branch sendiri, lalu ajukan lewat pull request.

## Yang mau diubah ada di mana?

| Yang mau diubah | Berkas |
| --- | --- |
| Berita, kegiatan, divisi, pengurus, sumber daya, prestasi, alumni | `src/lib/isi-awal.ts` |
| Alamat dan media sosial | `src/lib/isi-awal.ts`, bagian `pengaturan` |
| Warna, huruf, jarak | `src/app/gaya.css` |
| Susunan halaman | `src/app/(situs)/<nama halaman>/page.tsx` |
| Menu | `src/lib/menu.ts` |
| Logo dan lambang divisi | `public/gdv/` |

Kalau admin panel Sanity sudah tersambung, konten diubah lewat `/studio`, bukan lewat `isi-awal.ts`. Lihat [PANDUAN-PENGURUS.md](PANDUAN-PENGURUS.md).

## Cara mudah: lewat browser

Cocok untuk mengganti teks. Tidak perlu memasang apa pun.

1. Buka berkasnya di GitHub, lalu klik ikon pensil.
2. Ubah isinya.
3. Klik **Commit changes** dan tulis singkat apa yang diubah.
4. Pilih **Create a new branch**, lalu klik **Propose changes**.
5. Klik **Create pull request**.

Kalau kamu belum jadi collaborator, GitHub otomatis membuatkan salinan (fork) atas namamu. Langkah selanjutnya sama.

## Lewat komputer

Perlu [Git](https://git-scm.com) dan [Node.js](https://nodejs.org) 22.21 atau lebih baru.

```bash
git clone https://github.com/Asterix268/website-hmme.git
cd website-hmme
npm install
npm run dev
```

Buka http://localhost:3000. Halaman berubah sendiri setiap kali berkas disimpan.

Setiap mulai mengerjakan sesuatu yang baru:

```bash
git switch main
git pull
git switch -c tambah-berita-wisuda
```

Setelah selesai, pastikan dua perintah ini tidak menampilkan error:

```bash
npm run typecheck
npm run build
```

Lalu kirim:

```bash
git add .
git commit -m "Tambah berita wisuda"
git push -u origin tambah-berita-wisuda
```

Buka repo di GitHub, lalu klik **Compare & pull request**.

## Menambah berita

Di `src/lib/isi-awal.ts`, salin satu blok di dalam `berita` lalu ubah isinya:

```ts
{
  judul: 'Judul berita',
  slug: 'judul-berita-2027',
  kategori: 'liputan',
  tanggal: '2027-01-15',
  ringkasan: 'Satu atau dua kalimat tentang isinya.',
  tautan: 'https://contoh.com',
},
```

- `slug` menjadi alamat halaman. Pakai huruf kecil dan tanda hubung, dan jangan sama dengan berita lain.
- `kategori` diisi salah satu: `liputan`, `artikel`, `rilis`, `oprec`, `lomba`, `beasiswa`, `eksternal`.
- `tautan` boleh dihapus kalau tidak ada.
- Untuk oprec, lomba, atau beasiswa, tambahkan `batas: '2027-02-01'` sebagai batas pendaftaran.

Isi yang masih berlabel "Contoh isi" punya baris `contoh: true`. Hapus baris itu setelah diganti dengan data asli.

## Sebelum mengajukan

- Tampilannya sudah dicek di ukuran HP, serta di mode terang dan gelap.
- Warna dan huruf mengikuti GDV HMME.
- Nama, tanggal, dan tautan sudah benar.
- Satu pull request untuk satu perubahan, supaya mudah dicek.

## Yang tidak boleh masuk ke repo

Repo ini publik dan riwayatnya tersimpan, jadi berkas yang sudah dihapus pun masih bisa dilihat orang.

- Password, token, API key, atau berkas `.env`
- Nomor telepon, NIM, atau data pribadi lain
- Penilaian staf dan dokumen internal himpunan
- Foto atau profil orang yang belum memberi izin
- Materi kuliah tanpa izin dosennya

Kalau ada yang telanjur masuk, segera beri tahu pengelola repo. Password atau token yang bocor harus langsung diganti.

## Setelah pull request dibuat

Pengelola repo akan mengecek dan mungkin meminta perbaikan. Untuk memperbaiki, ubah lagi di branch yang sama; pull request-nya ikut diperbarui. Setelah disetujui dan digabung, perubahannya tayang dalam beberapa menit.

Bingung atau menemukan masalah? Tulis di tab **Issues**.
