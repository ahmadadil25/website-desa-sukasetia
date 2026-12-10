# Website Desa Sukasetia

Website profil Desa Sukasetia, Kecamatan Cisayong, Kabupaten Tasikmalaya, Jawa Barat.

**Website live: https://desa-sukasetia.vercel.app**

Contoh / draf proker Tambahan (10%) KKN Kelompok 46 Universitas Siliwangi, Periode I TA 2026/2027.

## Isi

- Beranda — sambutan dan statistik desa
- Profil Desa — letak, wilayah, penduduk
- Pemerintahan — Kepala Desa Tatang Saputra
- Dusun — 6 dusun: Sukasetia, Setiamulya, Singabarong, Sukananjung, Tekahurip, Windusari
- Potensi — padi organik, anyaman bambu / UMKM, BUMDes
- Pariwisata — Curug Badak Hanoman (Dusun Setiamulya)
- Layanan & Kesehatan — Puskesdes, Posyandu ILP
- Pendidikan — 3 SD negeri, tidak ada SMP
- Kontak — Kantor Desa, Jl. Raya Cigorowong No. 02, kode pos 46153

## Status: DRAF

Website ini masih contoh draf. Data berikut **menunggu konfirmasi Pemdes** dan tidak boleh dianggap final sebelum dikonfirmasi:

- Visi-misi desa
- Sejarah desa
- Struktur perangkat desa (nama + jabatan)
- Kontak resmi dan jam layanan
- Jadwal Posyandu per dusun
- Tiket dan jam buka Curug Badak

Data yang sudah terverifikasi: kode Kemendagri 32.06.32.2009, kode pos 46153, luas ±6 km², penduduk 6.015 jiwa (BPS 2022), 6 dusun / 6 RW / 24 RT, Curug Badak 24.824 pengunjung (2024), padi organik 5,00 ha → 29,16 ha (BPP Cisayong 2025).

Foto padi dan anyaman di halaman ini adalah foto ilustrasi, bukan foto asli Sukasetia. Foto hero adalah Curug Badak.

## Cara pakai

Situs statis (HTML + CSS + JS terpisah, lihat Struktur file di bawah). Tidak perlu build, database, atau login.

### Struktur file

```
index.html          — struktur konten
css/style.css       — semua styling (SID)
js/main.js          — menu HP, scroll-spy, tombol ke atas, tanggal
assets/curug.jpg    — foto hero Curug Badak Hanoman
```

### Deploy ke Vercel

Proyek Vercel: `desa-sukasetia` (sebelumnya `website-desa-sukasetia`), terhubung ke repo ini branch `main`. Setiap push ke `main` auto-deploy ke https://desa-sukasetia.vercel.app (domain lama https://website-desa-sukasetia.vercel.app masih aktif).

### Edit

Edit langsung `index.html`, atau — untuk versi final yang diteruskan perangkat desa — pindahkan kontennya ke Google Sites agar perangkat desa bisa mengedit sendiri dari HP tanpa coding.

## Lisensi konten

Konten milik Desa Sukasetia. Foto ilustrasi dicantumkan sebagai ilustrasi.
