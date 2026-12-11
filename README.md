# Website Desa Sukasetia

Website profil Desa Sukasetia, Kecamatan Cisayong, Kabupaten Tasikmalaya, Jawa Barat.

**Website live: https://sukasetia-cisayong.vercel.app**

Contoh / draf proker Tambahan (10%) KKN Kelompok 46 Universitas Siliwangi, Periode I TA 2026/2027.

## Isi

Struktur dan tampilan mengikuti template SmartGovt desa Sukajadi (sukajadi-cisayong.desa.id) — warna primer #9C4221, hero blok warna solid, H1 96px — situs statis contoh, bukan SmartGovt:

- Hero blok warna #9C4221 + 4 kartu layanan (Surat online, Aduan dan saran, Produk warga, Data penduduk — tautan ke seksi yang ada; surat diurus langsung di kantor desa, aduan dicatat manual tanpa nomor tiket)
- Sekilas Desa — tagline, info Kecamatan/Kabupaten/Provinsi/Jam layanan, statistik (6 Dusun, 6 RW, 24 RT, Aparatur Desa menunggu data resmi, 8 Produk Warga)
- Kabar Desa — 3 berita contoh (Posyandu ILP 26 Sep 2026, Curug Badak 24.824 pengunjung 2024, padi organik 29,16 ha 2025)
- Sambutan Kepala Desa — Tatang Saputra, teks menunggu konfirmasi Pemdes
- Kantor Desa — Jl. Raya Cigorowong No. 02, kode pos 46153; jam layanan, telepon, dan email menunggu data resmi
- Profil Desa — letak, wilayah, penduduk (6.015 jiwa, BPS 2022)
- Peta Desa — interaktif, 2 pin: Kantor Desa dan Curug Badak Hanoman (plus gambar peta cadangan)
- SOTK — Kepala Desa Tatang Saputra; perangkat lain menunggu data resmi
- Administrasi Penduduk — 6 dusun / 6 RW / 24 RT
- APB Desa — menunggu data resmi
- Potensi — padi organik (187 petani, 29,16 ha), anyaman bambu / UMKM, BUMDes (berdiri 2016)
- Wisata — Curug Badak Hanoman (24.824 pengunjung 2024), Taman Wisata Alam Jabal Nur, Arga Hot Springs (wisata terdekat, administratif di Desa Sundakerta, Sukahening)
- Beli dari Desa — produk UMKM tanpa harga (menunggu konfirmasi penjual)
- Galeri Desa — kantor desa, warga Singabarong, Curug Badak, Posyandu
- Layanan Desa — Puskesdes, Posyandu ILP; Kontak Desa — Jl. Raya Cigorowong No. 02, kode pos 46153

## Status: DRAF

Website ini masih contoh draf. Data berikut **menunggu konfirmasi Pemdes** dan tidak boleh dianggap final sebelum dikonfirmasi:

- Visi-misi desa
- Sejarah desa
- Struktur perangkat desa (nama + jabatan)
- Kontak resmi (WhatsApp, email) dan jam layanan
- Jadwal Posyandu per dusun
- Tiket dan jam buka Curug Badak, Jabal Nur, dan Arga Hot Springs

Data yang sudah terverifikasi: kode Kemendagri 32.06.32.2009, kode pos 46153, luas ±6 km², penduduk 6.015 jiwa (BPS 2022), 6 dusun / 6 RW / 24 RT, Curug Badak 24.824 pengunjung (2024), padi organik 5,00 ha → 29,16 ha (BPP Cisayong 2025).

Foto padi dan anyaman di halaman ini adalah foto ilustrasi, bukan foto asli Sukasetia. Foto Jabal Nur: Peraknew (2019). Foto Arga Hot Springs: NativeIndonesia (2023).

## Cara pakai

Situs statis (HTML + CSS + JS terpisah, lihat Struktur file di bawah). Tidak perlu build, database, atau login. Buka `index.html` langsung atau jalankan server lokal, mis. `python3 -m http.server` dari folder ini.

### Struktur file

```
index.html                  — struktur konten (38 KB, tanpa aset inline)
css/style.css               — semua styling halaman
css/maplibre-gl.css         — stylesheet library peta MapLibre GL
js/main.js                  — JS halaman: inisialisasi peta, menu, carousel banner,
                              scroll-spy, navigasi bawah HP, tombol ke atas
js/hatch-maps.js            — runtime peta (MapLibre GL JS v5.24.1)
js/map_helpers.js           — helper peta (daftar tempat + pin)
assets/curug.jpg            — foto hero + kartu Curug Badak Hanoman
assets/curug-badak-2.jpg    — foto kedua Curug Badak Hanoman
assets/kantor-desa.jpg      — foto Kantor Kepala Desa Sukasetia
assets/warga-singabarong.jpg — foto penyuluhan warga Dusun Singabarong (2023)
assets/padi.jpg             — foto ilustrasi padi
assets/anyaman.jpg          — foto ilustrasi anyaman bambu
assets/posyandu.jpg         — foto kader Posyandu
assets/jabal-nur.jpg        — foto Taman Wisata Alam Jabal Nur
assets/arga-hot-springs.jpg — foto Arga Hot Springs
assets/peta-sukasetia.png   — gambar peta cadangan (fallback bila peta interaktif gagal)
```

Catatan: file ini dipisah dari export single-file (5,6 MB) agar halaman pertama ringan — `index.html` hanya ~38 KB dan aset dimuat terpisah. `hatch-maps.css` tidak ada karena di export aslinya tidak ada stylesheet runtime peta yang terpisah (gaya peta sudah termasuk dalam `css/maplibre-gl.css` dan `css/style.css`).

### Deploy ke Vercel

Proyek Vercel: `sukasetia-cisayong` (sebelumnya `desa-sukasetia`, `website-desa-sukasetia`), terhubung ke repo ini branch `main`. Setiap push ke `main` auto-deploy ke https://sukasetia-cisayong.vercel.app (domain lama https://desa-sukasetia.vercel.app dan https://website-desa-sukasetia.vercel.app masih aktif).

### Edit

Edit langsung `index.html` / `css/style.css` / `js/main.js`, atau — untuk versi final yang diteruskan perangkat desa — pindahkan kontennya ke Google Sites agar perangkat desa bisa mengedit sendiri dari HP tanpa coding.

Perhatian: jangan rename file besar lewat tombol Edit di GitHub web — editor web tidak memuat isi file besar dan bisa mengosongkannya. Rename file besar lewat github.dev (klik kanan > Rename, tanpa membuka isi file).

## Lisensi konten

Konten milik Desa Sukasetia. Foto ilustrasi dicantumkan sebagai ilustrasi.
