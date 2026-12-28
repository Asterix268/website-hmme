import Image from 'next/image'
import Link from 'next/link'
import { jam, potonganTanggal, tanggalPanjang } from '@/lib/format'
import { KATEGORI_BERITA, type Berita, type Foto, type Kegiatan } from '@/lib/tipe'

export const Contoh = ({ jika }: { jika?: boolean }) => (jika ? <span className="contoh">Contoh isi</span> : null)

/** Tagar kabinet. Bentuk hurufnya (The Seasons) diambil dari GDV sebagai gambar vektor. */
export const Tagar = () => <span className="tagar" role="img" aria-label="#BermuaraDiLangit #RuangPertumbuhan" />

export const Kosong = ({ children }: { children: React.ReactNode }) => <p className="kosong">{children}</p>

export function JudulHalaman({ judul, children }: { judul: string; children?: React.ReactNode }) {
  return (
    <div className="judul-halaman">
      <h1>{judul}</h1>
      {children && <p>{children}</p>}
    </div>
  )
}

export function DaftarBerita({ daftar, tingkat = 2 }: { daftar: Berita[]; tingkat?: 2 | 3 }) {
  const H = `h${tingkat}` as 'h2' | 'h3'
  return (
    <ul className="berita">
      {daftar.map((b) => (
        <li key={b.slug}>
          <div className="berita-meta">
            <span>{KATEGORI_BERITA[b.kategori]}</span>
            {b.contoh ? <Contoh jika /> : <time dateTime={b.tanggal}>{tanggalPanjang(b.tanggal)}</time>}
          </div>
          <div>
            <H><Link href={`/berita/${b.slug}`}>{b.judul}</Link></H>
            <p>{b.ringkasan}</p>
            {b.batas && <p className="batas">Daftar sebelum {tanggalPanjang(b.batas)}</p>}
          </div>
          {b.foto && <Image src={b.foto.url} alt={b.foto.alt ?? ''} width={320} height={213} />}
        </li>
      ))}
    </ul>
  )
}

export function DaftarKegiatan({ daftar }: { daftar: Kegiatan[] }) {
  return (
    <ul className="agenda">
      {daftar.map((k) => {
        const t = potonganTanggal(k.mulai)
        return (
          <li key={k.id}>
            <time dateTime={k.mulai}>
              <b>{t.hari}</b>
              <span>{t.bulan} {t.tahun}</span>
            </time>
            <div>
              <h3>{k.tautan ? <a href={k.tautan}>{k.judul}</a> : k.judul} <Contoh jika={k.contoh} /></h3>
              {(!k.seharian || k.lokasi) && (
                <p className="kecil">{[!k.seharian && jam(k.mulai), k.lokasi].filter(Boolean).join(', ')}</p>
              )}
              {k.deskripsi && <p>{k.deskripsi}</p>}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function Galeri({ foto }: { foto: Foto[] }) {
  return (
    <ul className="galeri">
      {foto.map((f) => (
        <li key={f.url}><Image src={f.url} alt={f.alt ?? 'Dokumentasi kegiatan HMME'} width={480} height={360} /></li>
      ))}
    </ul>
  )
}
