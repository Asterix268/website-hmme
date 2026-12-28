import { ambilCuaca } from '@/lib/integrasi'
import { jam } from '@/lib/format'
import { Tagar } from './Bagian'
import { CONTOH, namaArah, namaCuaca, PlotStasiun } from './PlotStasiun'

/** Peta garis arus dengan plot stasiun Bandung. Koordinat Bandung di peta: (1035, 353). */
export async function PetaCuaca({ children }: { children: React.ReactNode }) {
  const asli = await ambilCuaca()
  const c = asli ?? CONTOH
  const angin = c.angin < 2.5 ? 'tenang' : `${Math.round(c.angin)} knot dari ${namaArah(c.arah)}`
  const peta = (
    <>
      <use href="/peta.svg#daratan" className="peta-daratan" />
      <use href="/peta.svg#arus" className="peta-arus" />
      <PlotStasiun cuaca={c} x={1035} y={353} />
    </>
  )
  return (
    <section className="hero">
      <svg className="peta peta-lebar" viewBox="0 0 1440 720" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">{peta}</svg>
      <div className="wadah hero-isi">
        <div className="hero-teks">{children}</div>
      </div>
      <svg className="peta peta-sempit" viewBox="815 180 440 340" aria-hidden="true">{peta}</svg>
      <div className="wadah tempat-plot">
        <details className="baca-plot">
          <summary>
            {asli
              ? `Bandung sekarang: ${namaCuaca(c.kode).toLowerCase()}, ${Math.round(c.suhu)} °C`
              : 'Cara membaca plot stasiun ini'}
          </summary>
          <div>
            {!asli && <p>Data cuaca sedang tidak tersedia. Angka di peta hanya contoh.</p>}
            <dl>
              <div><dt>Kiri atas, suhu udara</dt><dd>{Math.round(c.suhu)} °C</dd></div>
              <div><dt>Kiri bawah, titik embun</dt><dd>{Math.round(c.titikEmbun)} °C</dd></div>
              <div><dt>Kanan atas, tekanan (tiga angka terakhir)</dt><dd>{c.tekanan.toFixed(1).replace('.', ',')} hPa</dd></div>
              <div><dt>Lingkaran, tutupan awan</dt><dd>{Math.round((c.awan / 100) * 8)} dari 8 okta</dd></div>
              <div><dt>Tangkai, angin</dt><dd>{angin}</dd></div>
            </dl>
            <p className="kecil">
              {asli && <>Keluaran model pukul {jam(`${c.waktu}:00+07:00`)} dari <a href="https://open-meteo.com/">Open-Meteo</a>, bukan hasil pengamatan. </>}
              Garis arus di peta adalah ilustrasi monsun barat.
            </p>
          </div>
        </details>
        <Tagar />
      </div>
    </section>
  )
}
