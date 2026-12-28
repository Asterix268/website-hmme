import Link from 'next/link'
import { DaftarBerita, JudulHalaman, Kosong } from '@/components/Bagian'
import { ambilBerita } from '@/lib/data'
import { KATEGORI_BERITA } from '@/lib/tipe'

export const metadata = { title: 'Berita & artikel' }

export default async function HalamanBerita({ searchParams }: { searchParams: Promise<{ kategori?: string }> }) {
  const { kategori } = await searchParams
  const aktif = kategori && Object.hasOwn(KATEGORI_BERITA, kategori) ? kategori : null
  const semua = await ambilBerita()
  const daftar = aktif ? semua.filter((b) => b.kategori === aktif) : semua
  return (
    <div className="wadah">
      <JudulHalaman judul="Berita dan artikel">Liputan acara, tulisan anggota, dan info lomba, beasiswa, serta rekrutmen.</JudulHalaman>
      <nav className="saring" aria-label="Kategori berita">
        <Link href="/berita" aria-current={!aktif ? 'page' : undefined}>Semua</Link>
        {Object.entries(KATEGORI_BERITA).map(([k, nama]) => (
          <Link key={k} href={`/berita?kategori=${k}`} aria-current={aktif === k ? 'page' : undefined}>{nama}</Link>
        ))}
      </nav>
      {daftar.length ? <DaftarBerita daftar={daftar} /> : <Kosong>Belum ada tulisan di kategori ini. <Link href="/berita">Lihat semua berita</Link></Kosong>}
    </div>
  )
}
