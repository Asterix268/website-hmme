import type { MetadataRoute } from 'next'
import { ambilBerita } from '@/lib/data'
import { MENU } from '@/lib/menu'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const berita = (await ambilBerita()).filter((b) => !b.contoh)
  return [
    { url },
    ...MENU.map(([href]) => ({ url: url + href })),
    ...berita.map((b) => ({ url: `${url}/berita/${b.slug}`, lastModified: b.tanggal })),
  ]
}
