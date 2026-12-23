# Catatan Rilis Peminjaman Ruang dan Lab

Dokumen ini dipakai sebagai bukti Tugas 4. Isi setiap kolom saat
build dilakukan.

## Identitas build

| Item | Nilai |
|---|---|
| Nama aplikasi | Peminjaman Ruang dan Lab |
| Package Android | id.ac.mahardika.kampusmobile |
| Versi | 0.2.0 |
| Profil build | preview (APK) |
| Tautan build EAS | isi setelah build selesai |
| Tanggal build | isi setelah build selesai |

## Urutan sebelum build

1. `npm test` harus lulus seluruhnya.
2. `npm run doctor` tidak boleh menampilkan galat.
3. `npm run bundle:uji` harus selesai tanpa galat.
4. `git status` bersih, semua perubahan sudah di-commit.
5. Environment `preview` atau `production` EAS memiliki URL Supabase dan publishable key.

## Perintah build

```bash
npx eas-cli@latest login
npx eas-cli@latest init
npm run build:apk
```

## Hasil uji otomatis

| Berkas tes | Jumlah tes | Hasil |
|---|---|---|
| utils/__tests__/validators.test.js | 29 | lulus |
| utils/__tests__/format.test.js | 4 | lulus |
| utils/__tests__/errorMessage.test.js | 6 | lulus |
| services/__tests__/api.test.js | 6 | lulus |
| constants/__tests__/api.test.js | 3 | lulus |
| constants/__tests__/supabaseConfig.test.js | 3 | lulus |

## Hasil uji di perangkat

| No | Skenario | Hasil yang diharapkan | Lulus |
|---|---|---|---|
| 1 | Jalankan tanpa kredensial Supabase | Pesan konfigurasi tampil dan masuk dinonaktifkan | isi |
| 2 | Masuk dengan akun mahasiswa | Kerangka mahasiswa tampil | isi |
| 3 | Masuk dengan akun admin | Kerangka admin tampil | isi |
| 4 | Tutup lalu buka aplikasi kembali | Sesi Supabase dipulihkan | isi |
| 5 | Gunakan akun tanpa profil | Pesan masalah profil dan opsi keluar tampil | isi |
