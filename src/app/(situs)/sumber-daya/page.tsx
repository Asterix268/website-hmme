import { Contoh, JudulHalaman, Kosong } from '@/components/Bagian'
import { ambilSumber } from '@/lib/data'
import { KATEGORI_SUMBER } from '@/lib/tipe'

export const metadata = { title: 'Sumber daya' }
export const revalidate = 60

export default async function SumberDaya() {
  const semua = await ambilSumber()
  return (
    <div className="wadah">
      <JudulHalaman judul="Sumber daya">Materi kuliah, modul praktikum, dan template untuk mahasiswa Meteorologi.</JudulHalaman>
      {Object.entries(KATEGORI_SUMBER).map(([k, nama]) => {
        const daftar = semua.filter((s) => s.kategori === k)
        return (
          <section key={k} id={k} className="bagian dua">
            <h2>{nama}</h2>
            {daftar.length ? (
              <ul className="daftar">
                {daftar.map((s) => (
                  <li key={s.judul}>
                    <h3>{s.tautan ? <a href={s.tautan}>{s.judul}</a> : s.judul} <Contoh jika={s.contoh} /></h3>
                    {s.deskripsi && <p>{s.deskripsi}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <Kosong>Belum ada berkas di bagian ini.</Kosong>
            )}
          </section>
        )
      })}
    </div>
  )
}
