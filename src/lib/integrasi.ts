import { ambilKegiatanCms } from './data'
import type { Kegiatan } from './tipe'

/** Ambil JSON dari layanan luar. Kalau gagal, halaman tetap tampil tanpa data itu. */
async function json(url: string, revalidate: number): Promise<any | null> {
  try {
    const res = await fetch(url, { next: { revalidate }, signal: AbortSignal.timeout(6000) })
    if (!res.ok) {
      console.warn(`[integrasi] ${new URL(url).hostname} menjawab ${res.status}`)
      return null
    }
    return await res.json()
  } catch {
    console.warn(`[integrasi] ${new URL(url).hostname} tidak bisa dihubungi`)
    return null
  }
}

// ---------- Cuaca Bandung (Open-Meteo, tanpa API key) ----------

export type Cuaca = {
  waktu: string
  suhu: number
  titikEmbun: number
  tekanan: number
  awan: number
  arah: number
  /** knot */
  angin: number
  kode: number
}

export async function ambilCuaca(): Promise<Cuaca | null> {
  const d = await json(
    'https://api.open-meteo.com/v1/forecast?latitude=-6.89&longitude=107.61' +
      '&current=temperature_2m,dew_point_2m,pressure_msl,cloud_cover,wind_speed_10m,wind_direction_10m,weather_code' +
      '&wind_speed_unit=kn&timezone=Asia%2FJakarta',
    900,
  )
  const c = d?.current
  if (!c || typeof c.temperature_2m !== 'number') return null
  return {
    waktu: c.time,
    suhu: c.temperature_2m,
    titikEmbun: c.dew_point_2m,
    tekanan: c.pressure_msl,
    awan: c.cloud_cover,
    arah: c.wind_direction_10m,
    angin: c.wind_speed_10m,
    kode: c.weather_code,
  }
}

// ---------- Google Calendar ----------

async function ambilKalender(): Promise<Kegiatan[]> {
  const id = process.env.GOOGLE_CALENDAR_ID
  const key = process.env.GOOGLE_API_KEY
  if (!id || !key) return []
  const q = new URLSearchParams({
    key,
    singleEvents: 'true',
    orderBy: 'startTime',
    maxResults: '50',
    // Dibulatkan ke awal hari supaya hasilnya bisa disimpan di cache.
    timeMin: `${new Date().toISOString().slice(0, 10)}T00:00:00Z`,
  })
  const d = await json(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(id)}/events?${q}`, 300)
  return (d?.items ?? [])
    .filter((e: any) => e.start && e.summary)
    .map((e: any) => ({
      id: e.id,
      judul: e.summary,
      mulai: e.start.dateTime ?? `${e.start.date}T00:00:00+07:00`,
      seharian: !e.start.dateTime,
      lokasi: e.location,
      // Deskripsi Google Calendar bisa berisi HTML.
      deskripsi: e.description?.replace(/<[^>]+>/g, ' ').trim(),
      tautan: e.htmlLink,
    }))
}

export const tautanKalender = () =>
  process.env.GOOGLE_CALENDAR_ID
    ? `https://calendar.google.com/calendar/u/0/r?cid=${encodeURIComponent(process.env.GOOGLE_CALENDAR_ID)}`
    : null

const hari = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })

export async function ambilAgenda() {
  const [cms, kalender] = await Promise.all([ambilKegiatanCms(), ambilKalender()])
  // Kegiatan yang ada di dua tempat cukup tampil sekali; versi CMS yang dipakai.
  const kunci = new Set(cms.map((k) => k.judul.toLowerCase() + hari(k.mulai)))
  const semua = [...cms, ...kalender.filter((k) => !kunci.has(k.judul.toLowerCase() + hari(k.mulai)))]
  const kini = hari(new Date().toISOString())
  const t = (k: Kegiatan) => +new Date(k.mulai)
  return {
    mendatang: semua.filter((k) => hari(k.mulai) >= kini).sort((a, b) => t(a) - t(b)),
    arsip: semua.filter((k) => hari(k.mulai) < kini).sort((a, b) => t(b) - t(a)),
  }
}

// ---------- Instagram ----------

export type PostIg = { id: string; tautan: string; gambar: string; teks: string }

export async function ambilInstagram(jumlah = 6): Promise<PostIg[]> {
  const token = process.env.INSTAGRAM_TOKEN
  if (!token) return []
  const q = new URLSearchParams({
    fields: 'id,caption,media_type,media_url,thumbnail_url,permalink',
    limit: String(jumlah),
    access_token: token,
  })
  const d = await json(`https://graph.instagram.com/me/media?${q}`, 1800)
  return (d?.data ?? [])
    .map((p: any) => ({
      id: p.id,
      tautan: p.permalink,
      gambar: p.media_type === 'VIDEO' ? p.thumbnail_url : p.media_url,
      teks: p.caption ?? '',
    }))
    .filter((p: PostIg) => p.gambar)
}
