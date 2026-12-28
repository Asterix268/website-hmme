import type { Cuaca } from '@/lib/integrasi'

/**
 * Plot model stasiun untuk Bandung.
 * Tangkai angin digambar untuk angin utara lalu diputar sesuai arah datangnya.
 * Bandung ada di belahan bumi selatan, jadi bulu angin berada di sisi kiri tangkai.
 */

const R = 26

function Awan({ okta }: { okta: number }) {
  const seperempat = `M0 0V${-R}A${R} ${R} 0 0 1 ${R} 0Z`
  const setengah = `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}Z`
  const tigaPerempat = `M0 0V${-R}A${R} ${R} 0 1 1 ${-R} 0Z`
  return (
    <>
      <circle r={R} className="plot-kertas" />
      {okta === 1 && <path d={`M0 ${-R}V${R}`} />}
      {(okta === 2 || okta === 3) && <path d={seperempat} className="plot-isi" />}
      {okta === 3 && <path d={`M0 ${-R}V${R}`} />}
      {(okta === 4 || okta === 5) && <path d={setengah} className="plot-isi" />}
      {okta === 5 && <path d={`M${-R} 0H0`} />}
      {okta === 6 && <path d={tigaPerempat} className="plot-isi" />}
      {okta >= 7 && <circle r={R} className="plot-isi" />}
      {okta === 7 && <path d={`M0 ${-R}V${R}`} className="plot-celah" />}
      <circle r={R} fill="none" />
    </>
  )
}

function Angin({ knot, arah }: { knot: number; arah: number }) {
  const v = Math.round(knot / 5) * 5
  if (v === 0) return <circle r={R + 8} fill="none" />
  const ujung = -128
  const bulu: string[] = []
  let y = ujung
  let sisa = v
  for (; sisa >= 50; sisa -= 50) {
    bulu.push(`M0 ${y}L-36 ${y + 2}L0 ${y + 18}Z`)
    y += 24
  }
  for (; sisa >= 10; sisa -= 10) {
    bulu.push(`M0 ${y}L-36 ${y - 14}`)
    y += 14
  }
  if (sisa >= 5) {
    if (y === ujung) y += 14
    bulu.push(`M0 ${y}L-19 ${y - 7}`)
  }
  return (
    <g transform={`rotate(${arah})`}>
      <path d={`M0 ${-R}V${ujung}`} />
      <path d={bulu.join('')} className="plot-bulu" />
    </g>
  )
}

function Fenomena({ kode }: { kode: number }) {
  const titik = (x: number, y: number) => <circle key={`${x}${y}`} cx={x} cy={y} r={4} className="plot-isi" stroke="none" />
  if (kode === 45 || kode === 48) return <path d="M-14-8H14M-14 0H14M-14 8H14" />
  if (kode >= 51 && kode <= 57) return <path d="M3-6a4 4 0 1 0-3 5q3-1 3-5q0 8-7 13" />
  if (kode >= 61 && kode <= 67) return <>{(kode >= 63 ? [[-8, 6], [8, 6], [0, -7]] : [[-7, 0], [7, 0]]).map(([x, y]) => titik(x, y))}</>
  if (kode >= 80 && kode <= 82) return <><path d="M-10-2H10L0 15Z" fill="none" />{titik(0, -12)}</>
  if (kode >= 95) return <path d="M-12 14V-12H10L0 0L10 13M10 13l-8-1M10 13l1-8" fill="none" />
  return null
}

export const CONTOH: Cuaca = {
  waktu: '', suhu: 24, titikEmbun: 19, tekanan: 1011.2, awan: 75, arah: 290, angin: 10, kode: 61,
}

export function PlotStasiun({ cuaca, x, y }: { cuaca: Cuaca; x: number; y: number }) {
  const okta = Math.round((cuaca.awan / 100) * 8)
  const sandi = String(Math.round(cuaca.tekanan * 10) % 1000).padStart(3, '0')
  return (
    <g transform={`translate(${x} ${y})`} className="plot">
      <Angin knot={cuaca.angin} arah={cuaca.arah} />
      <Awan okta={okta} />
      <text x={-40} y={-26} textAnchor="end" className="plot-suhu">{Math.round(cuaca.suhu)}</text>
      <text x={-40} y={56} textAnchor="end" className="plot-embun">{Math.round(cuaca.titikEmbun)}</text>
      <text x={40} y={-26}>{sandi}</text>
      <g transform="translate(-58 2)"><Fenomena kode={cuaca.kode} /></g>
    </g>
  )
}

const MATA_ANGIN = ['utara', 'timur laut', 'timur', 'tenggara', 'selatan', 'barat daya', 'barat', 'barat laut']
export const namaArah = (d: number) => MATA_ANGIN[Math.round(d / 45) % 8]

export function namaCuaca(k: number) {
  if (k === 0) return 'Cerah'
  if (k <= 2) return 'Cerah berawan'
  if (k === 3) return 'Berawan'
  if (k <= 48) return 'Berkabut'
  if (k <= 57) return 'Gerimis'
  if (k <= 67) return 'Hujan'
  if (k <= 77) return 'Salju'
  if (k <= 86) return 'Hujan lokal'
  return 'Badai petir'
}
