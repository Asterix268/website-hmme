import '@fontsource-variable/baskervville/wght-italic.css'
import '@fontsource-variable/inter'
import Image from 'next/image'
import Link from 'next/link'
import { Navigasi } from '@/components/Navigasi'
import { Tagar } from '@/components/Bagian'
import { ambilPengaturan } from '@/lib/data'
import { MENU } from '@/lib/menu'
import '../gaya.css'

export default async function LayoutSitus({ children }: { children: React.ReactNode }) {
  const p = await ambilPengaturan()
  return (
    <>
      <a href="#isi" className="lewati">Langsung ke isi</a>
      <Navigasi />
      <main id="isi">{children}</main>
      <footer className="kaki">
        <div className="wadah kaki-isi">
          <div className="kaki-nama">
            <Image src="/gdv/logo-hmme.webp" alt="" width={72} height={72} />
            <p>Himpunan Mahasiswa Meteorologi<br /><strong>“ATMOSPHAIRA” ITB</strong></p>
          </div>
          <div className="kaki-tagar">
            <Image src="/gdv/ketua.webp" alt="" width={112} height={56} />
            <Tagar />
          </div>
          <p>{p.alamat}</p>
          <ul>
            {MENU.map(([href, nama]) => <li key={href}><Link href={href}>{nama}</Link></li>)}
          </ul>
          <ul className="kaki-sosial">
            <li><a href={`https://www.instagram.com/${p.instagram}/`}>Instagram @{p.instagram}</a></li>
            {p.tiktok && <li><a href={`https://www.tiktok.com/@${p.tiktok}`}>TikTok @{p.tiktok}</a></li>}
            {p.x && <li><a href={`https://x.com/${p.x}`}>X @{p.x}</a></li>}
            {p.linkedin && <li><a href={p.linkedin}>LinkedIn</a></li>}
            {p.youtube && <li><a href={p.youtube}>YouTube</a></li>}
            {p.linktree && <li><a href={p.linktree}>Linktree</a></li>}
          </ul>
        </div>
      </footer>
    </>
  )
}
