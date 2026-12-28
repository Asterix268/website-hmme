const zona = { timeZone: 'Asia/Jakarta' } as const

export const tanggalPanjang = (iso: string) =>
  new Date(iso).toLocaleDateString('id-ID', { ...zona, day: 'numeric', month: 'long', year: 'numeric' })

export const potonganTanggal = (iso: string) => {
  const d = new Date(iso)
  return {
    hari: d.toLocaleDateString('id-ID', { ...zona, day: 'numeric' }),
    bulan: d.toLocaleDateString('id-ID', { ...zona, month: 'short' }),
    tahun: d.toLocaleDateString('id-ID', { ...zona, year: 'numeric' }),
  }
}

export const jam = (iso: string) =>
  new Date(iso).toLocaleTimeString('id-ID', { ...zona, hour: '2-digit', minute: '2-digit' }) + ' WIB'

/** Google Form perlu parameter `embedded` supaya bisa ditampilkan di dalam halaman. */
export function formSisip(url?: string | null) {
  if (!url) return null
  try {
    const u = new URL(url)
    if (u.hostname !== 'docs.google.com' || !u.pathname.startsWith('/forms/')) return null
    u.searchParams.set('embedded', 'true')
    return u.toString()
  } catch {
    return null
  }
}
