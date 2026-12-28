import Image from 'next/image'
import { Contoh, JudulHalaman, Kosong } from '@/components/Bagian'
import { ambilDivisi } from '@/lib/data'

export const metadata = { title: 'Divisi & biro' }
export const revalidate = 60

export default async function HalamanDivisi() {
  const divisi = await ambilDivisi()
  return (
    <div className="wadah">
      <JudulHalaman judul="Divisi dan biro">Siapa mengerjakan apa di himpunan, beserta program kerjanya.</JudulHalaman>
      {!divisi.length && <Kosong>Daftar divisi belum ditambahkan.</Kosong>}
      {divisi.map((d) => (
        <section key={d.nama} className="divisi">
          {d.lambang && (
            <div className="lambang"><Image src={`/gdv/${d.lambang}.webp`} alt="" width={200} height={200} /></div>
          )}
          <div className="divisi-isi">
            <h2>{d.nama} <Contoh jika={d.contoh} /></h2>
            <p>{d.deskripsi}</p>
            {d.tautan && <p className="divisi-tautan"><a href={d.tautan}>Kunjungi situs {d.nama}</a></p>}
            {d.bidang?.length ? (
              <dl className="bidang">
                {d.bidang.map((b) => <div key={b.nama}><dt>{b.nama}</dt><dd>{b.tugas}</dd></div>)}
              </dl>
            ) : null}
            {d.proker?.length ? (
              <><h3>Program kerja</h3><ul>{d.proker.map((x) => <li key={x}>{x}</li>)}</ul></>
            ) : null}
            {d.anggota?.length ? (
              <><h3>Anggota</h3><ul>{d.anggota.map((a, i) => <li key={i}>{a.nama}{a.peran && `, ${a.peran}`}</li>)}</ul></>
            ) : null}
          </div>
        </section>
      ))}
    </div>
  )
}
