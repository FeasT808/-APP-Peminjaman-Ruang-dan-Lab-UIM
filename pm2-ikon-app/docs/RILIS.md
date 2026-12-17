# Catatan Rilis Kampus Mobile

Dokumen ini dipakai sebagai bukti Tugas 4. Isi setiap kolom saat
build dilakukan.

## Identitas build

| Item | Nilai |
|---|---|
| Nama aplikasi | Kampus Mobile |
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
5. `DEMO_DELAY` bernilai 0 dan alamat API di eas.json sudah benar.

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

## Hasil uji di perangkat

| No | Skenario | Hasil yang diharapkan | Lulus |
|---|---|---|---|
| 1 | Buka aplikasi tanpa Expo Go | Layar login tampil | isi |
| 2 | Masuk dengan NPM (contoh 623C0001) | Tab Pengumuman tampil | isi |
| 3 | Matikan server lalu tarik layar | Pesan error ramah tampil | isi |
| 4 | Tambah agenda baru | Agenda muncul di daftar | isi |
| 5 | Tandai favorit lalu tutup aplikasi | Favorit tetap ada | isi |
