import Image from 'next/image'
import { Contoh, JudulHalaman, Kosong } from '@/components/Bagian'
import { ambilAlumni, ambilPrestasi } from '@/lib/data'

export const metadata = { title: 'Prestasi & alumni' }
export const revalidate = 60

export default async function PrestasiAlumni() {
  const [prestasi, alumni] = await Promise.all([ambilPrestasi(), ambilAlumni()])
  return (
    <div className="wadah">
      <JudulHalaman judul="Prestasi dan alumni">Capaian mahasiswa dan ke mana lulusan Meteorologi ITB melangkah.</JudulHalaman>
      <section className="bagian dua">
        <h2>Penghargaan</h2>
        {prestasi.length ? (
          <ul className="daftar">
            {prestasi.map((p, i) => (
              <li key={i}>
                <h3>{p.judul} <Contoh jika={p.contoh} /></h3>
                <p>{[p.peraih, p.penyelenggara, p.tahun].filter(Boolean).join(', ')}</p>
              </li>
            ))}
          </ul>
        ) : (
          <Kosong>Daftar penghargaan belum ditambahkan.</Kosong>
        )}
      </section>
      <section className="bagian dua">
        <h2>Jejak alumni</h2>
        {alumni.length ? (
          <ul className="daftar">
            {alumni.map((a, i) => (
              <li key={i}>
                {a.foto && <Image src={a.foto.url} alt={a.foto.alt ?? ''} width={160} height={200} />}
                <h3>{a.nama} <Contoh jika={a.contoh} /></h3>
                <p className="kecil">Angkatan {a.angkatan}, {a.pekerjaan}</p>
                {a.cerita && <p>{a.cerita}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <Kosong>Profil alumni belum ditambahkan.</Kosong>
        )}
      </section>
    </div>
  )
}
