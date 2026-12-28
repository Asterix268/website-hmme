import { createClient } from 'next-sanity'
import * as awal from './isi-awal'
import type { Alumni, Berita, Divisi, Kegiatan, Pengaturan, Pengurus, Prestasi, Sumber } from './tipe'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
export const sanityAktif = Boolean(projectId)

const klien = projectId
  ? createClient({
      projectId,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
      apiVersion: '2026-01-01',
      useCdn: true,
    })
  : null

/** Ambil dari Sanity; kalau belum disambungkan, pakai isi awal. Perubahan tampil dalam ±1 menit. */
async function ambil<T>(query: string, cadangan: T): Promise<T> {
  if (!klien) return cadangan
  return klien.fetch<T>(query, {}, { next: { revalidate: 60 } })
}

const FOTO = `{ "url": asset->url, alt }`

export const ambilBerita = async () => {
  const daftar = await ambil<Berita[]>(
    `*[_type == "berita" && defined(slug.current)] | order(tanggal desc) {
      judul, "slug": slug.current, kategori, tanggal, ringkasan, isi, batas, tautan, penulis,
      "foto": select(defined(foto.asset) => foto ${FOTO})
    }`,
    awal.berita,
  )
  return daftar
}

export const ambilKegiatanCms = () =>
  ambil<Kegiatan[]>(
    `*[_type == "kegiatan"] | order(mulai desc) {
      "id": _id, judul, mulai, seharian, lokasi, deskripsi, tautan,
      "dokumentasi": dokumentasi[defined(asset)] ${FOTO}
    }`,
    awal.kegiatan,
  )

export const ambilDivisi = () =>
  ambil<Divisi[]>(`*[_type == "divisi"] | order(urutan asc, nama asc) { nama, lambang, deskripsi, tautan, bidang, proker, anggota }`, awal.divisi)

export const ambilPengurus = () =>
  ambil<Pengurus[]>(
    `*[_type == "pengurus"] | order(urutan asc) { jabatan, nama, "foto": select(defined(foto.asset) => foto ${FOTO}) }`,
    awal.pengurus,
  )

export const ambilSumber = () =>
  ambil<Sumber[]>(
    `*[_type == "sumber"] | order(judul asc) { judul, kategori, deskripsi, "tautan": coalesce(berkas.asset->url, tautan) }`,
    awal.sumber,
  )

export const ambilPrestasi = () =>
  ambil<Prestasi[]>(`*[_type == "prestasi"] | order(tahun desc) { judul, peraih, tahun, penyelenggara }`, awal.prestasi)

export const ambilAlumni = () =>
  ambil<Alumni[]>(
    `*[_type == "alumni"] | order(angkatan desc) {
      nama, angkatan, pekerjaan, cerita, "foto": select(defined(foto.asset) => foto ${FOTO})
    }`,
    awal.alumni,
  )

export async function ambilPengaturan(): Promise<Pengaturan> {
  const dari = await ambil<Partial<Pengaturan> | null>(`*[_id == "pengaturan"][0]`, null)
  const terisi = Object.fromEntries(Object.entries(dari ?? {}).filter(([, v]) => v != null && v !== ''))
  return { ...awal.pengaturan, ...terisi }
}
