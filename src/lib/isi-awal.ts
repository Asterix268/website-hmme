/**
 * Isi yang tampil selama Sanity belum disambungkan.
 * Yang bertanda `contoh: true` adalah pengganti sementara, bukan data himpunan.
 * Berita di bawah diringkas dari meteo.itb.ac.id dan menautkan ke sumbernya.
 */
import { LAMBANG } from './tipe'
import type { Alumni, Berita, Divisi, Kegiatan, Pengaturan, Pengurus, Prestasi, Sumber } from './tipe'

export const pengaturan: Pengaturan = {
  pengantar:
    'Rumah bagi mahasiswa Meteorologi ITB untuk belajar membaca atmosfer, berkegiatan, dan berbagi ilmunya ke masyarakat.',
  alamat: 'Program Studi Meteorologi, Gedung Labtek XI Lt. 2, Jalan Ganesha No. 10, Bandung 40132',
  instagram: 'atmosphairaitb',
  tiktok: 'atmosphaira_itb',
  x: 'HMMEITB',
  youtube: 'https://www.youtube.com/@HMME_Atmosphaira_ITB',
  linktree: 'https://linktr.ee/atmosphaira_itb',
}

export const berita: Berita[] = [
  {
    judul: 'Kunjungan ke BRIN Serpong dan PLTA–PLTS Cirata',
    slug: 'kunjungan-brin-cirata-2025',
    kategori: 'liputan',
    tanggal: '2025-12-09',
    ringkasan:
      'Bersama Program Studi Meteorologi, mahasiswa mengunjungi BRIN di Serpong serta pembangkit listrik tenaga air dan surya di Cirata.',
    tautan: 'https://meteo.itb.ac.id/?p=4289',
  },
  {
    judul: 'Ngaguar Banjir Majalaya bersama BSO Zephyrus',
    slug: 'ngaguar-banjir-majalaya-2024',
    kategori: 'liputan',
    tanggal: '2024-10-05',
    ringkasan:
      'BSO Zephyrus dan komunitas Jaga Balai mengajak warga Majalaya belajar mengurangi risiko banjir.',
    tautan: 'https://meteo.itb.ac.id/?p=4415',
  },
  {
    judul: 'Belajar bencana hidrometeorologi di SMAN 1 Majalaya',
    slug: 'edukasi-sman-1-majalaya-2023',
    kategori: 'liputan',
    tanggal: '2023-10-16',
    ringkasan: 'Sebanyak 29 mahasiswa Meteorologi mengisi kelas kebencanaan untuk siswa SMA Negeri 1 Majalaya.',
    tautan: 'https://meteo.itb.ac.id/?p=4084',
  },
  {
    judul: 'Open recruitment kepanitiaan',
    slug: 'contoh-open-recruitment',
    kategori: 'oprec',
    tanggal: '2023-01-02',
    ringkasan: 'Tulis posisi yang dibuka, syarat, dan cara mendaftar di sini.',
    contoh: true,
  },
]

export const kegiatan: Kegiatan[] = [
  {
    id: 'hms-2027',
    judul: 'Hari Meteorologi Sedunia',
    mulai: '2027-03-23T00:00:00+07:00',
    seharian: true,
    deskripsi: 'Diperingati setiap 23 Maret.',
  },
  {
    id: 'cirata-2025',
    judul: 'Kunjungan lapangan BRIN Serpong dan Cirata',
    mulai: '2025-12-09T00:00:00+07:00',
    seharian: true,
    lokasi: 'Serpong dan Cirata',
    tautan: 'https://meteo.itb.ac.id/?p=4289',
  },
  {
    id: 'nbm-2024',
    judul: 'Ngaguar Banjir Majalaya',
    mulai: '2024-10-05T00:00:00+07:00',
    seharian: true,
    lokasi: 'Majalaya, Kabupaten Bandung',
    tautan: 'https://meteo.itb.ac.id/?p=4415',
  },
]

export const divisi: Divisi[] = [
  // Nama divisi mengikuti GDV HMME 2026, tugasnya diringkas dari OKR badan pengurus 2026.
  {
    nama: LAMBANG.gensec,
    lambang: 'gensec',
    deskripsi: 'Jelaskan tugas utama divisi ini dalam satu atau dua kalimat.',
    contoh: true,
  },
  {
    nama: LAMBANG.od,
    lambang: 'od',
    deskripsi: 'Merawat cara kerja organisasi: kaderisasi, pengembangan anggota, dan pendampingan kepanitiaan.',
    bidang: [
      {
        nama: 'Human Resources',
        tugas: 'Memetakan minat dan kompetensi anggota, mengatur rekrutmen magang, mengevaluasi kinerja, dan memberi apresiasi.',
      },
      {
        nama: 'Project Management',
        tugas: 'Mendampingi kepanitiaan dari pemilihan ketua sampai evaluasi, serta menyiapkan pelaksanaan kaderisasi.',
      },
    ],
    proker: [
      'Kaderisasi Awal Atmosphaira (KILAT)',
      'Sekolah Pendiklat Atmosphaira (SKENA)',
      'Sekolah Tahap Akhir Kaderisasi untuk Atmosphaira',
      'Magang badan pengurus',
    ],
  },
  {
    nama: LAMBANG.spd,
    lambang: 'spd',
    deskripsi: 'Mengembangkan keilmuan meteorologi, kesiapan karier, dan prestasi lomba anggota.',
    bidang: [
      {
        nama: 'Science & Research',
        tugas: 'Menyusun kajian meteorologi, mengadakan diskusi keilmuan, dan mengelola prediksi cuaca Anemos untuk Bandung dan Jatinangor.',
      },
      {
        nama: 'Professional Development',
        tugas: 'Mengadakan pelatihan instrumentasi dan persiapan karier, serta mengumpulkan info magang dan pengalaman kerja praktik.',
      },
      {
        nama: 'Competition & Creation',
        tugas: 'Mendata dan membagikan info lomba, mencarikan mentor atau tim, dan menggarap karya keilmuan bersama anggota.',
      },
    ],
    proker: [
      'Prediksi cuaca Anemos',
      'Diskusi keilmuan mingguan',
      'Pelatihan instrumentasi',
      'Buku Saku KP/Magang',
      'Tracer study alumni',
    ],
  },
  {
    nama: LAMBANG.internal,
    lambang: 'internal',
    deskripsi: 'Menjaga kebersamaan, kesejahteraan, dan fasilitas anggota himpunan.',
    bidang: [
      {
        nama: 'Community Building',
        tugas: 'Mempererat hubungan anggota lewat olahraga bersama dan apresiasi, serta membantu menyelesaikan konflik.',
      },
      {
        nama: 'Student Welfare',
        tugas: 'Mengadakan tutorial sebelum ujian, merawat arsip akademik, membagikan info beasiswa dan keringanan UKT, dan menyediakan ruang bercerita.',
      },
      {
        nama: 'General Affairs',
        tugas: 'Mengurus kebersihan sekretariat, inventaris, dan peminjaman barang himpunan.',
      },
    ],
    proker: ['Olahraga rutin', 'Dies Natalis bersama HMO “Triton” ITB', 'Tutorial akademik', 'Panduan unduh data meteorologi'],
  },
  {
    nama: LAMBANG.external,
    lambang: 'external',
    deskripsi: 'Membangun hubungan himpunan dengan pihak di dalam dan di luar kampus.',
    bidang: [
      {
        nama: 'Extracampus',
        tugas: 'Menjalin kerja sama dengan mitra, himpunan meteorologi lain, dan alumni, serta memetakan persebaran alumni.',
      },
      {
        nama: 'Intracampus',
        tugas: 'Berkolaborasi dengan lembaga di ITB, mengadakan diskusi bersama dosen, dan meneruskan informasi kampus ke anggota.',
      },
    ],
    proker: ['Company visit', 'Kegiatan bersama alumni', 'Diskusi bersama dosen'],
  },
  {
    nama: LAMBANG.medcom,
    lambang: 'medcom',
    deskripsi: 'Mengelola media, identitas visual, dan dokumentasi himpunan.',
    bidang: [
      { nama: 'Graphic Design', tugas: 'Membuat kebutuhan desain himpunan sesuai panduan identitas visual.' },
      { nama: 'Strategic Communication', tugas: 'Merencanakan dan membuat konten media sosial himpunan.' },
      { nama: 'Publication & Documentation', tugas: 'Mengatur penyebaran informasi dan mengarsipkan dokumentasi kegiatan.' },
    ],
    proker: ['Rekap bulanan kegiatan', 'Profil anggota inspiratif', 'Linktree himpunan'],
  },
  {
    nama: 'BO Zephyrus',
    deskripsi:
      'Badan otonom HMME untuk pengabdian masyarakat, dengan fokus pada peringatan dini dan pengurangan risiko banjir di Majalaya.',
    tautan: 'https://zephyrusitb.com/',
    proker: [
      'Peringatan dini banjir dengan alat Z-ONA',
      'Pemodelan WRF-Hydro untuk Citarum Hulu',
      'Z-INSPACT, pelatihan warga dan pelajar',
    ],
  },
]

export const pengurus: Pengurus[] = [
  { jabatan: 'Head of HMME “Atmosphaira” ITB', nama: 'Adinda Cahya Ramadhani' },
  ...(['gensec', 'od', 'spd', 'internal', 'external', 'medcom'] as const).map((l) => ({
    jabatan: `Head of ${LAMBANG[l]}`,
    nama: 'Nama pengurus',
    contoh: true,
  })),
]

export const sumber: Sumber[] = [
  // Folder Google Drive di bawah aksesnya terbatas. Pengaturan aksesnya ada di Drive, bukan di website.
  {
    judul: 'ME Library HMME',
    kategori: 'materi',
    deskripsi: 'Google Drive himpunan berisi materi kuliah, bank soal, buku, dan rekaman tutorial. Khusus akun yang sudah diberi akses.',
    tautan: 'https://drive.google.com/drive/folders/19fBqYI9cvXxf370x8pk7DpYdisHwTjY-',
  },
  {
    judul: 'Materi perkuliahan semester 3–7',
    kategori: 'materi',
    deskripsi: 'Bagian dari ME Library HMME, dikelompokkan per semester. Khusus akun yang sudah diberi akses.',
    tautan: 'https://drive.google.com/drive/folders/1mJZo4Jh0X5-9bCVx8iuP3sosO4PTvDnM',
  },
  {
    judul: 'Materi di situs prodi',
    kategori: 'materi',
    deskripsi: 'Kumpulan materi di situs Program Studi Meteorologi.',
    tautan: 'https://meteo.itb.ac.id/?page_id=2445&lang=id',
  },
  {
    judul: 'Buku referensi di situs prodi',
    kategori: 'materi',
    deskripsi: 'Daftar buku di situs Program Studi Meteorologi.',
    tautan: 'https://meteo.itb.ac.id/?page_id=2461&lang=id',
  },
  {
    judul: 'WRF Users Page',
    kategori: 'modul',
    deskripsi: 'Panduan resmi, tutorial, dan unduhan model WRF dari NCAR.',
    tautan: 'https://www2.mmm.ucar.edu/wrf/users/',
  },
  {
    judul: 'Modul COMET MetEd versi bahasa Indonesia',
    kategori: 'modul',
    deskripsi: 'Folder praktikum di ME Library HMME. Khusus akun yang sudah diberi akses.',
    tautan: 'https://drive.google.com/drive/folders/1Kw0Q7rH5Undk8za3GHV6LPUoWRwYzp0k',
  },
  {
    judul: 'Template laporan praktikum',
    kategori: 'template',
    deskripsi: 'Tambahkan berkas Word atau LaTeX.',
    contoh: true,
  },
  {
    judul: 'Prakiraan cuaca eksperimental ITB',
    kategori: 'data',
    deskripsi: 'Prakiraan dari Program Studi Meteorologi.',
    tautan: 'http://weather.meteo.itb.ac.id/',
  },
  {
    judul: 'Pemantauan hujan dan muka air Majalaya',
    kategori: 'data',
    deskripsi: 'Data stasiun Selakaso, Cibangoak, Ciharus, dan Sanding dari BO Zephyrus.',
    tautan: 'https://zephyrusitb.com/',
  },
  { judul: 'BMKG', kategori: 'data', deskripsi: 'Prakiraan dan peringatan dini resmi.', tautan: 'https://www.bmkg.go.id/' },
]

export const prestasi: Prestasi[] = [
  { judul: 'Nama penghargaan', peraih: 'Nama peraih', tahun: 2026, penyelenggara: 'Penyelenggara', contoh: true },
]

export const alumni: Alumni[] = [
  {
    nama: 'Nama alumni',
    angkatan: '20XX',
    pekerjaan: 'Pekerjaan dan instansi',
    cerita: 'Ceritakan perjalanan kariernya sejak lulus dari Meteorologi ITB.',
    contoh: true,
  },
]
