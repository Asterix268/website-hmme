import type { PortableTextBlock } from 'next-sanity'

export const KATEGORI_BERITA = {
  liputan: 'Liputan acara',
  artikel: 'Artikel',
  rilis: 'Press release',
  oprec: 'Open recruitment',
  lomba: 'Lomba',
  beasiswa: 'Beasiswa',
  eksternal: 'Kegiatan eksternal',
} as const

export const KATEGORI_SUMBER = {
  materi: 'Materi kuliah',
  modul: 'Modul WRF & praktikum',
  template: 'Template laporan',
  data: 'Data & prakiraan',
} as const

/** Lambang burung dari GDV HMME 2026, berkasnya di public/gdv. */
export const LAMBANG = {
  ketua: 'Head of HMME',
  gensec: 'Gensec',
  od: 'Organizational Development',
  spd: 'Science & Professional Development',
  internal: 'Internal',
  external: 'External',
  medcom: 'Med&Com',
} as const
export type Lambang = keyof typeof LAMBANG

export type KategoriBerita = keyof typeof KATEGORI_BERITA
export type KategoriSumber = keyof typeof KATEGORI_SUMBER

/** `contoh: true` memunculkan tanda "Contoh isi" supaya tidak dikira data asli. */
type Contoh = { contoh?: boolean }
export type Foto = { url: string; alt?: string }

export type Berita = Contoh & {
  judul: string
  slug: string
  kategori: KategoriBerita
  tanggal: string
  ringkasan: string
  foto?: Foto | null
  isi?: PortableTextBlock[] | null
  batas?: string | null
  tautan?: string | null
  penulis?: string | null
}
export type Kegiatan = Contoh & {
  id: string
  judul: string
  mulai: string
  seharian?: boolean | null
  lokasi?: string | null
  deskripsi?: string | null
  tautan?: string | null
  dokumentasi?: Foto[] | null
}
export type Divisi = Contoh & {
  nama: string
  lambang?: Lambang | null
  deskripsi: string
  tautan?: string | null
  bidang?: { nama: string; tugas: string }[] | null
  proker?: string[] | null
  anggota?: { nama: string; peran?: string }[] | null
}
export type Pengurus = Contoh & { jabatan: string; nama: string; foto?: Foto | null }
export type Sumber = Contoh & {
  judul: string
  kategori: KategoriSumber
  deskripsi?: string | null
  tautan?: string | null
}
export type Prestasi = Contoh & { judul: string; peraih: string; tahun: number; penyelenggara?: string | null }
export type Alumni = Contoh & {
  nama: string
  angkatan: number | string
  pekerjaan: string
  cerita?: string | null
  foto?: Foto | null
}
export type Pengaturan = {
  pengantar: string
  sejarah?: string | null
  visi?: string | null
  misi?: string[] | null
  kabinet?: string | null
  periode?: string | null
  alamat: string
  email?: string | null
  instagram: string
  tiktok?: string | null
  x?: string | null
  linkedin?: string | null
  youtube?: string | null
  linktree?: string | null
  formKontak?: string | null
  formDaftar?: string | null
}
