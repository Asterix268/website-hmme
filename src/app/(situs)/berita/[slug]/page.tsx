import type { Metadata } from 'next'
import { PortableText } from 'next-sanity'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Contoh } from '@/components/Bagian'
import { ambilBerita } from '@/lib/data'
import { tanggalPanjang } from '@/lib/format'
import { KATEGORI_BERITA } from '@/lib/tipe'

export const revalidate = 60

type Props = { params: Promise<{ slug: string }> }
const cari = async ({ params }: Props) => {
  const { slug } = await params
  return (await ambilBerita()).find((b) => b.slug === slug)
}

export const generateStaticParams = async () => (await ambilBerita()).map(({ slug }) => ({ slug }))

export async function generateMetadata(props: Props): Promise<Metadata> {
  const b = await cari(props)
  if (!b) return {}
  return {
    title: b.judul,
    description: b.ringkasan,
    openGraph: b.foto ? { images: [b.foto.url] } : undefined,
    robots: b.contoh ? { index: false } : undefined,
  }
}

export default async function HalamanArtikel(props: Props) {
  const b = await cari(props)
  if (!b) notFound()
  const pendaftaran = ['oprec', 'lomba', 'beasiswa', 'eksternal'].includes(b.kategori)
  return (
    <article className="wadah">
      <div className="judul-halaman">
        <h1>{b.judul}</h1>
        <p>
          {KATEGORI_BERITA[b.kategori]}, {b.contoh ? <Contoh jika /> : tanggalPanjang(b.tanggal)}
          {b.penulis && `, oleh ${b.penulis}`}
        </p>
      </div>
      {b.foto && <Image src={b.foto.url} alt={b.foto.alt ?? ''} width={1200} height={750} className="foto-utama" priority />}
      <div className="prosa">
        {b.isi?.length ? <PortableText value={b.isi} /> : <p>{b.ringkasan}</p>}
        {b.batas && <p><strong>Daftar sebelum {tanggalPanjang(b.batas)}</strong></p>}
        {b.tautan && <p><a href={b.tautan}>{pendaftaran ? 'Buka halaman pendaftaran' : 'Baca liputan lengkap'}</a></p>}
        <p><Link href="/berita">Kembali ke semua berita</Link></p>
      </div>
    </article>
  )
}
