# Kampus Mobile 0.2.0

Tanggal: 17 Desember 2026

## Yang berubah

- Nomor mahasiswa sekarang NPM dengan format 3 angka, 1 huruf, 4 angka
  (contoh `623C0001`). Huruf otomatis menjadi kapital.
- Ikon tab bawah tampil kembali di iOS.
- Bar, keyboard, dan dialog bawaan HP mengikuti mode gelap aplikasi,
  sama antara layar masuk dan halaman setelah masuk.
- Ikon aplikasi dan layar pembuka baru bergambar topi wisuda.

## Perlu diperhatikan

- Data `profile` di `pm2-api/db.json` kini memakai kunci `npm`, bukan
  `nim`. Server dengan data lama harus disesuaikan.
- Pengguna yang sudah masuk di versi lama sebaiknya keluar lalu masuk lagi.

## Pengujian

- `npm test`: 48 tes lulus.
- iPhone 12, versi sebelum perbaikan tampilan: form, validasi, mode gelap,
  bagikan, pengumuman, dan keluar dilaporkan berjalan.
- Perbaikan ikon tab, mode gelap elemen asli, dan ikon aplikasi: menunggu
  pemeriksaan di perangkat.
- Android: belum diuji sampai selesai.

## Berkas APK

`KampusMobile-0.2.0.apk` (arm64, ditandatangani kunci debug, untuk uji
praktikum). APK ini mengambil data dari `http://192.168.5.108:3000`, jadi
`pm2-api` harus berjalan di laptop dengan alamat tersebut dan ponsel berada
di jaringan Wi-Fi yang sama.
