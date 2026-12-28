import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/atkinson-hyperlegible-next'
import Link from 'next/link'
import { Navigasi } from '@/components/Navigasi'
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
          <div>
            <p><strong>Himpunan Mahasiswa Meteorologi “Atmosphaira” ITB</strong></p>
            <p>{p.alamat}</p>
          </div>
          <ul>
            {MENU.map(([href, nama]) => <li key={href}><Link href={href}>{nama}</Link></li>)}
            <li><a href={`https://www.instagram.com/${p.instagram}/`}>Instagram</a></li>
          </ul>
        </div>
      </footer>
    </>
  )
}
