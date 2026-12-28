import { sanityAktif } from '@/lib/data'
import { StudioHmme } from './Studio'

export { metadata, viewport } from 'next-sanity/studio'
export const dynamic = 'force-static'

export default function HalamanStudio() {
  if (!sanityAktif)
    return (
      <main style={{ maxWidth: '40rem', margin: '4rem auto', padding: '0 1.25rem', font: '1.1rem/1.6 system-ui' }}>
        <h1>Admin panel belum disambungkan</h1>
        <p>Isi NEXT_PUBLIC_SANITY_PROJECT_ID sesuai langkah di README, lalu build ulang website.</p>
      </main>
    )
  return <StudioHmme />
}
