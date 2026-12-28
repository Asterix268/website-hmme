import { DaftarKegiatan, Galeri, JudulHalaman, Kosong } from '@/components/Bagian'
import { ambilAgenda, tautanKalender } from '@/lib/integrasi'

export const metadata = { title: 'Kegiatan' }
export const revalidate = 300

export default async function HalamanKegiatan() {
  const { mendatang, arsip } = await ambilAgenda()
  const kalender = tautanKalender()
  const foto = arsip.flatMap((k) => k.dokumentasi ?? [])
  return (
    <div className="wadah">
      <JudulHalaman judul="Kegiatan">Agenda yang akan datang dan arsip acara himpunan.</JudulHalaman>
      <section className="bagian dua">
        <div>
          <h2>Akan datang</h2>
          {kalender && <p><a href={kalender}>Tambahkan ke Google Calendar</a></p>}
        </div>
        {mendatang.length ? <DaftarKegiatan daftar={mendatang} /> : <Kosong>Belum ada kegiatan terjadwal.</Kosong>}
      </section>
      <section className="bagian dua">
        <h2>Arsip</h2>
        {arsip.length ? <DaftarKegiatan daftar={arsip} /> : <Kosong>Arsip masih kosong.</Kosong>}
      </section>
      <section className="bagian">
        <div className="bagian-kepala"><h2>Dokumentasi</h2></div>
        {foto.length ? <Galeri foto={foto} /> : <Kosong>Belum ada foto yang diunggah.</Kosong>}
      </section>
    </div>
  )
}
