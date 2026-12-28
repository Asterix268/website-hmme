'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { MENU } from '@/lib/menu'

export function Navigasi() {
  const path = usePathname()
  const [buka, setBuka] = useState(false)

  useEffect(() => setBuka(false), [path])
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setBuka(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [])

  function gantiTema() {
    const el = document.documentElement
    const tema = el.dataset.tema === 'gelap' ? 'terang' : 'gelap'
    el.dataset.tema = tema
    try {
      localStorage.setItem('tema', tema)
    } catch {}
  }

  return (
    <header className="kepala">
      <div className="wadah kepala-isi">
        <Link href="/" className="merek" aria-label="Beranda HMME “Atmosphaira” ITB">
          <Image src="/gdv/logo-hmme.webp" alt="" width={44} height={44} priority />
          <span>Himpunan Mahasiswa Meteorologi<b>“ATMOSPHAIRA” ITB</b></span>
        </Link>
        <nav id="menu" className={buka ? 'menu buka' : 'menu'} aria-label="Menu utama">
          {MENU.map(([href, nama]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setBuka(false)}
              aria-current={path === href || path.startsWith(`${href}/`) ? 'page' : undefined}
            >
              {nama}
            </Link>
          ))}
        </nav>
        <button type="button" className="ikon" onClick={gantiTema} aria-label="Ganti mode terang atau gelap">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
          </svg>
        </button>
        <button type="button" className="tombol-menu" aria-expanded={buka} aria-controls="menu" onClick={() => setBuka(!buka)}>
          {buka ? 'Tutup' : 'Menu'}
        </button>
      </div>
    </header>
  )
}
