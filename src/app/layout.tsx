import type { Metadata } from 'next'

const url = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: 'HMME “Atmosphaira” ITB', template: '%s | HMME ITB' },
  description: 'Website Himpunan Mahasiswa Meteorologi “Atmosphaira” Institut Teknologi Bandung.',
  openGraph: { type: 'website', locale: 'id_ID', siteName: 'HMME ITB' },
}

// Dijalankan sebelum halaman digambar supaya mode gelap tidak berkedip putih.
const tema = `try{var t=localStorage.getItem('tema')}catch(e){}
document.documentElement.dataset.tema=t||(matchMedia('(prefers-color-scheme: dark)').matches?'gelap':'terang')`

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: tema }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
