import Link from 'next/link'
import { DaftarBerita, DaftarKegiatan, Galeri, Kosong } from '@/components/Bagian'
import { PetaCuaca } from '@/components/PetaCuaca'
import { ambilBerita, ambilPengaturan } from '@/lib/data'
import { ambilAgenda, ambilInstagram } from '@/lib/integrasi'

export const revalidate = 300

export default async function Beranda() {
  const [p, berita, agenda, ig] = await Promise.all([ambilPengaturan(), ambilBerita(), ambilAgenda(), ambilInstagram()])
  const foto = agenda.arsip.flatMap((k) => k.dokumentasi ?? []).slice(0, 6)
  const instagram = `https://www.instagram.com/${p.instagram}/`

  return (
    <>
      <PetaCuaca>
        <h1>Himpunan Mahasiswa Meteorologi “Atmosphaira” ITB</h1>
        <p>{p.pengantar}</p>
        <div className="aksi">
          <Link href="/tentang" className="tombol">Kenali Atmosphaira</Link>
          <Link href="/kegiatan">Lihat agenda</Link>
        </div>
      </PetaCuaca>

      <section className="bagian wadah">
        <div className="bagian-kepala"><h2>Berita terbaru</h2><Link href="/berita">Semua berita</Link></div>
        {berita.length ? <DaftarBerita daftar={berita.slice(0, 3)} tingkat={3} /> : <Kosong>Belum ada berita yang terbit.</Kosong>}
      </section>

      <section className="bagian wadah dua lebar">
        <div>
          <div className="bagian-kepala"><h2>Agenda berikutnya</h2><Link href="/kegiatan">Semua kegiatan</Link></div>
          {agenda.mendatang.length ? (
            <DaftarKegiatan daftar={agenda.mendatang.slice(0, 3)} />
          ) : (
            <Kosong>Belum ada agenda baru. Info terbaru ada di <a href={instagram}>Instagram kami</a>.</Kosong>
          )}
        </div>
        <div>
          <div className="bagian-kepala"><h2>Sering dicari</h2></div>
          <ul className="tautan-cepat">
            <li><Link href="/sumber-daya#materi">Materi kuliah</Link></li>
            <li><Link href="/sumber-daya#modul">Modul WRF dan praktikum</Link></li>
            <li><Link href="/sumber-daya#template">Template laporan</Link></li>
            <li><Link href="/berita?kategori=oprec">Open recruitment</Link></li>
            <li><Link href="/berita?kategori=lomba">Info lomba</Link></li>
            <li><Link href="/berita?kategori=beasiswa">Info beasiswa</Link></li>
          </ul>
        </div>
      </section>

      <section className="bagian wadah">
        <div className="bagian-kepala"><h2>Galeri</h2><a href={instagram}>@{p.instagram}</a></div>
        {ig.length ? (
          <ul className="galeri">
            {ig.map((g) => (
              <li key={g.id}>
                {/* URL gambar Instagram berganti-ganti, jadi tidak lewat next/image. */}
                <a href={g.tautan}><img src={g.gambar} alt={g.teks.slice(0, 120) || 'Unggahan Instagram HMME'} loading="lazy" /></a>
              </li>
            ))}
          </ul>
        ) : foto.length ? (
          <Galeri foto={foto} />
        ) : (
          <Kosong>Foto kegiatan akan tampil di sini. Sementara ini, lihat dokumentasinya di <a href={instagram}>Instagram</a>.</Kosong>
        )}
      </section>
    </>
  )
}
