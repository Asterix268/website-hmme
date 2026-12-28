import Image from 'next/image'
import Link from 'next/link'
import { Contoh, JudulHalaman, Kosong } from '@/components/Bagian'
import { ambilPengaturan, ambilPengurus } from '@/lib/data'

export const metadata = { title: 'Tentang' }
export const revalidate = 60

export default async function Tentang() {
  const [p, pengurus] = await Promise.all([ambilPengaturan(), ambilPengurus()])
  return (
    <div className="wadah">
      <JudulHalaman judul="Tentang Atmosphaira">
        Atmosphaira adalah nama himpunan mahasiswa Program Studi Meteorologi, Institut Teknologi Bandung.
      </JudulHalaman>

      <section className="bagian dua">
        <h2>Sejarah</h2>
        {p.sejarah ? (
          <div className="prosa">{p.sejarah.split(/\n+/).map((t, i) => <p key={i}>{t}</p>)}</div>
        ) : (
          <Kosong>Sejarah himpunan sedang ditulis.</Kosong>
        )}
      </section>

      <section className="bagian dua">
        <h2>Visi dan misi</h2>
        {p.visi || p.misi?.length ? (
          <div className="prosa">
            {p.visi && <p>{p.visi}</p>}
            {p.misi?.length ? <ol>{p.misi.map((m) => <li key={m}>{m}</li>)}</ol> : null}
          </div>
        ) : (
          <Kosong>Visi dan misi belum ditambahkan.</Kosong>
        )}
      </section>

      <section className="bagian">
        <div className="bagian-kepala">
          <h2>{p.kabinet ? `Kabinet ${p.kabinet}` : 'Kabinet aktif'}{p.periode && ` ${p.periode}`}</h2>
          <Link href="/divisi">Lihat divisi dan biro</Link>
        </div>
        {pengurus.length ? (
          <ul className="orang">
            {pengurus.map((o) => (
              <li key={o.jabatan + o.nama}>
                {o.foto && <Image src={o.foto.url} alt={o.foto.alt ?? ''} width={320} height={400} />}
                <h3>{o.nama}</h3>
                <p>{o.jabatan}</p>
                <Contoh jika={o.contoh} />
              </li>
            ))}
          </ul>
        ) : (
          <Kosong>Susunan pengurus belum ditambahkan.</Kosong>
        )}
      </section>
    </div>
  )
}
