import Link from 'next/link'
import './gaya.css'

export default function TidakAda() {
  return (
    <main className="wadah judul-halaman">
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamatnya mungkin salah ketik atau halamannya sudah dipindah. <Link href="/">Kembali ke beranda</Link></p>
    </main>
  )
}
