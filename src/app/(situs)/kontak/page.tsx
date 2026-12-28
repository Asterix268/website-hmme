import { JudulHalaman, Kosong } from '@/components/Bagian'
import { ambilPengaturan } from '@/lib/data'
import { formSisip } from '@/lib/format'

export const metadata = { title: 'Kontak' }
export const revalidate = 60

export default async function Kontak() {
  const p = await ambilPengaturan()
  const ig = `https://www.instagram.com/${p.instagram}/`
  const form = formSisip(p.formKontak)
  return (
    <div className="wadah">
      <JudulHalaman judul="Kontak">Untuk kerja sama, undangan, atau pertanyaan seputar himpunan.</JudulHalaman>
      <section className="bagian dua">
        <dl className="kontak">
          <dt>Instagram</dt><dd><a href={ig}>@{p.instagram}</a></dd>
          {p.tiktok && <><dt>TikTok</dt><dd><a href={`https://www.tiktok.com/@${p.tiktok}`}>@{p.tiktok}</a></dd></>}
          {p.x && <><dt>X</dt><dd><a href={`https://x.com/${p.x}`}>@{p.x}</a></dd></>}
          {p.youtube && <><dt>YouTube</dt><dd><a href={p.youtube}>HMME “Atmosphaira” ITB</a></dd></>}
          {p.linkedin && <><dt>LinkedIn</dt><dd><a href={p.linkedin}>HMME “Atmosphaira” ITB</a></dd></>}
          {p.linktree && <><dt>Linktree</dt><dd><a href={p.linktree}>Semua tautan HMME</a></dd></>}
          {p.email && <><dt>Email</dt><dd><a href={`mailto:${p.email}`}>{p.email}</a></dd></>}
          <dt>Alamat</dt>
          <dd>{p.alamat}<br /><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Labtek XI ITB Bandung')}`}>Buka di Google Maps</a></dd>
          {p.formDaftar && <><dt>Pendaftaran</dt><dd><a href={p.formDaftar}>Isi formulir pendaftaran</a></dd></>}
        </dl>
        {form ? (
          <iframe className="formulir" src={form} title="Formulir kontak HMME ITB" loading="lazy" />
        ) : (
          <Kosong>Formulir kontak belum dibuka. Kirim pesan lewat <a href={ig}>Instagram</a> dulu, ya.</Kosong>
        )}
      </section>
    </div>
  )
}
