import { defineArrayMember, defineField, defineType } from 'sanity'
import { KATEGORI_BERITA, KATEGORI_SUMBER, LAMBANG } from '@/lib/tipe'

const wajib = (nama: string, title: string, type = 'string', lain = {}) =>
  defineField({ name: nama, title, type, validation: (r: any) => r.required(), ...lain } as any)

const pilihan = (obj: Record<string, string>) => ({
  options: { list: Object.entries(obj).map(([value, title]) => ({ value, title })), layout: 'radio' },
})

const gambar = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Deskripsi gambar',
        description: 'Dibacakan untuk pengunjung yang memakai pembaca layar.',
        type: 'string',
      }),
    ],
  })

const urutan = defineField({
  name: 'urutan',
  title: 'Urutan tampil',
  description: 'Angka kecil tampil lebih dulu.',
  type: 'number',
  initialValue: 10,
})

const berita = defineType({
  name: 'berita',
  title: 'Berita & info',
  type: 'document',
  fields: [
    wajib('judul', 'Judul'),
    wajib('slug', 'Alamat halaman', 'slug', {
      description: 'Klik "Generate" setelah judul diisi.',
      options: { source: 'judul', maxLength: 80 },
    }),
    wajib('kategori', 'Kategori', 'string', pilihan(KATEGORI_BERITA)),
    wajib('tanggal', 'Tanggal terbit', 'date'),
    wajib('ringkasan', 'Ringkasan', 'text', { rows: 3 }),
    gambar('foto', 'Foto utama'),
    defineField({
      name: 'isi',
      title: 'Isi',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({ name: 'batas', title: 'Batas pendaftaran', type: 'date' }),
    defineField({ name: 'tautan', title: 'Tautan pendaftaran atau sumber', type: 'url' }),
    defineField({ name: 'penulis', title: 'Penulis', type: 'string' }),
  ],
  orderings: [{ name: 'baru', title: 'Terbaru', by: [{ field: 'tanggal', direction: 'desc' }] }],
  preview: { select: { title: 'judul', subtitle: 'tanggal', media: 'foto' } },
})

const kegiatan = defineType({
  name: 'kegiatan',
  title: 'Kegiatan',
  type: 'document',
  fields: [
    wajib('judul', 'Nama kegiatan'),
    wajib('mulai', 'Mulai', 'datetime'),
    defineField({ name: 'seharian', title: 'Berlangsung seharian', type: 'boolean', initialValue: false }),
    defineField({ name: 'lokasi', title: 'Lokasi', type: 'string' }),
    defineField({ name: 'deskripsi', title: 'Deskripsi', type: 'text', rows: 3 }),
    defineField({ name: 'tautan', title: 'Tautan', type: 'url' }),
    defineField({
      name: 'dokumentasi',
      title: 'Foto dokumentasi',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [defineField({ name: 'alt', title: 'Deskripsi gambar', type: 'string' })],
        }),
      ],
    }),
  ],
  preview: { select: { title: 'judul', subtitle: 'mulai' } },
})

const divisi = defineType({
  name: 'divisi',
  title: 'Divisi & biro',
  type: 'document',
  fields: [
    wajib('nama', 'Nama'),
    defineField({ name: 'lambang', title: 'Lambang', type: 'string', ...pilihan(LAMBANG) } as any),
    wajib('deskripsi', 'Tugas utama', 'text', { rows: 3 }),
    defineField({ name: 'tautan', title: 'Situs web (kalau ada)', type: 'url' }),
    defineField({
      name: 'bidang',
      title: 'Bidang di dalam divisi',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'nama', title: 'Nama bidang', type: 'string' }),
            defineField({ name: 'tugas', title: 'Tugas', type: 'text', rows: 3 }),
          ],
        }),
      ],
    }),
    defineField({ name: 'proker', title: 'Program kerja', type: 'array', of: [{ type: 'string' }] }),
    defineField({
      name: 'anggota',
      title: 'Anggota',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'nama', title: 'Nama', type: 'string' }),
            defineField({ name: 'peran', title: 'Peran', type: 'string' }),
          ],
        }),
      ],
    }),
    urutan,
  ],
})

const pengurus = defineType({
  name: 'pengurus',
  title: 'Pengurus inti',
  type: 'document',
  fields: [wajib('jabatan', 'Jabatan'), wajib('nama', 'Nama'), gambar('foto', 'Foto'), urutan],
  preview: { select: { title: 'nama', subtitle: 'jabatan', media: 'foto' } },
})

const sumber = defineType({
  name: 'sumber',
  title: 'Sumber daya',
  type: 'document',
  fields: [
    wajib('judul', 'Judul'),
    wajib('kategori', 'Kategori', 'string', pilihan(KATEGORI_SUMBER)),
    defineField({ name: 'deskripsi', title: 'Deskripsi', type: 'text', rows: 2 }),
    defineField({
      name: 'berkas',
      title: 'Berkas',
      description: 'Berkas yang diunggah di sini bisa dibuka siapa saja. Untuk materi khusus anggota, pakai tautan Google Drive dengan akses terbatas.',
      type: 'file',
    }),
    defineField({ name: 'tautan', title: 'Atau tautan', type: 'url' }),
  ],
  preview: { select: { title: 'judul', subtitle: 'kategori' } },
})

const prestasi = defineType({
  name: 'prestasi',
  title: 'Prestasi',
  type: 'document',
  fields: [
    wajib('judul', 'Penghargaan'),
    wajib('peraih', 'Peraih'),
    wajib('tahun', 'Tahun', 'number'),
    defineField({ name: 'penyelenggara', title: 'Penyelenggara', type: 'string' }),
  ],
  preview: { select: { title: 'judul', subtitle: 'peraih' } },
})

const alumni = defineType({
  name: 'alumni',
  title: 'Alumni',
  type: 'document',
  fields: [
    wajib('nama', 'Nama'),
    wajib('angkatan', 'Angkatan', 'number'),
    wajib('pekerjaan', 'Pekerjaan sekarang'),
    defineField({ name: 'cerita', title: 'Jejak karier', type: 'text', rows: 4 }),
    gambar('foto', 'Foto'),
  ],
  preview: { select: { title: 'nama', subtitle: 'pekerjaan', media: 'foto' } },
})

const pengaturan = defineType({
  name: 'pengaturan',
  title: 'Pengaturan & profil',
  type: 'document',
  fields: [
    defineField({ name: 'pengantar', title: 'Kalimat pembuka beranda', type: 'text', rows: 3 }),
    defineField({ name: 'sejarah', title: 'Sejarah', type: 'text', rows: 8 }),
    defineField({ name: 'visi', title: 'Visi', type: 'text', rows: 3 }),
    defineField({ name: 'misi', title: 'Misi', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'kabinet', title: 'Nama kabinet', type: 'string' }),
    defineField({ name: 'periode', title: 'Periode', type: 'string' }),
    defineField({ name: 'alamat', title: 'Alamat sekretariat', type: 'text', rows: 2 }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'instagram', title: 'Username Instagram', type: 'string' }),
    defineField({ name: 'tiktok', title: 'Username TikTok', type: 'string' }),
    defineField({ name: 'x', title: 'Username X', type: 'string' }),
    defineField({ name: 'linkedin', title: 'Tautan LinkedIn', type: 'url' }),
    defineField({ name: 'youtube', title: 'Tautan YouTube', type: 'url' }),
    defineField({ name: 'linktree', title: 'Tautan Linktree', type: 'url' }),
    defineField({
      name: 'formKontak',
      title: 'Google Form kontak',
      description: 'Tautan lengkap yang diawali https://docs.google.com/forms/',
      type: 'url',
    }),
    defineField({ name: 'formDaftar', title: 'Google Form pendaftaran', type: 'url' }),
  ],
  preview: { prepare: () => ({ title: 'Pengaturan & profil' }) },
})

export const schemaTypes = [berita, kegiatan, divisi, pengurus, sumber, prestasi, alumni, pengaturan]
