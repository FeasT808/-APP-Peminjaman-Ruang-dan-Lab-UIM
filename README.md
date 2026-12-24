<div align="center">

<img src=".github/banner.svg" alt="Kampus Mobile, praktikum Pemrograman Mobile 2" width="100%">

<br>

![Expo](https://img.shields.io/badge/Expo_SDK-58-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.88-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-75_tes-C21325?style=for-the-badge&logo=jest&logoColor=white)
[![Lisensi MIT](https://img.shields.io/badge/Lisensi-MIT-18794E?style=for-the-badge)](LICENSE)

[Mulai cepat](#mulai-cepat) · [Fitur](#fitur) · [Arsitektur](#arsitektur) · [Build](#build-android) · [Perjalanan praktikum](#perjalanan-praktikum) · [Kolaborasi](#kolaborator) · [Lisensi](#lisensi)

</div>

Peminjaman Ruang dan Lab adalah aplikasi React Native dengan Expo Go untuk tugas UAS Pemrograman Mobile 2. Aplikasi menggunakan Supabase untuk autentikasi dan database. Mahasiswa dapat memeriksa ketersediaan dan mengajukan ruang; admin dapat mengelola data ruang dan jam operasionalnya.

## Fitur

<table>
<tr>
<td width="50%" valign="top">

### Autentikasi
Masuk memakai akun Supabase Auth yang dibuat melalui dashboard. Sesi disimpan aman di perangkat.

</td>
<td width="50%" valign="top">

### Pemisahan role
Role mahasiswa/admin dibaca dari tabel `profiles`; ringkasan dashboard mengikuti role dari database.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Database
Migrasi Supabase menyiapkan profil, ruang, jadwal operasional, peminjaman, validasi, dan RLS.

</td>
<td width="50%" valign="top">

### Dashboard
Tab Ruangan memeriksa slot berdasarkan hari dan jam, menyediakan pencarian berdasarkan nama ruang dan kampus, serta menampilkan pilihan tipe ruangan. Mahasiswa punya dashboard ringkasan; admin dapat meninjau, menyetujui, atau menolak pengajuan pada tab Persetujuan.

</td>
</tr>
<tr>
<td colspan="2" valign="top">

### Tahap berikutnya
Pembatalan pengajuan dan riwayat peminjaman lengkap akan dikembangkan bertahap.

</td>
</tr>
</table>

## Mulai cepat

Siapkan Node.js 22.13 atau lebih baru (seri 22), atau 24.3 ke atas, serta ponsel dengan Expo Go yang mendukung SDK 58.

**1. Konfigurasikan Supabase.** Ikuti panduan [setup Supabase](pm2-ikon-app/docs/SUPABASE.md), salin `.env.example` menjadi `.env`, lalu isi URL project dan publishable key tim.

```bash
cd praktik-pm2-2627/pm2-ikon-app
npm install
npm start
```

**2. Masuk.** Pindai kode QR Expo Go dan gunakan akun yang dibuat admin di Supabase Dashboard.

## Arsitektur

Layar tidak memanggil Supabase secara langsung. Autentikasi dan akses data melalui context, hook, dan service.

```mermaid
flowchart LR
    S[screens] --> H[contexts dan hooks]
    H --> L[services/supabase.js]
    L --> A[(Supabase Auth<br>PostgreSQL dan RLS)]
    S --> C[components]
    T[constants/theme.js] -.-> C
    L -.-> D[(AsyncStorage<br>sesi Auth)]
```

Kerangka role setelah masuk:

```mermaid
flowchart TD
    Login --> Role{profiles.role}
    Role --> M[Kerangka mahasiswa]
    Role --> A[Kerangka admin]
```

Aturan lengkapnya ada di [ARSITEKTUR.md](pm2-ikon-app/docs/ARSITEKTUR.md).

<details>
<summary><b>Struktur folder</b></summary>

```text
.
├── pm2-api/            Starter REST API lama, bukan backend utama
└── pm2-ikon-app/       Aplikasi Expo
    ├── screens/        Layar, mengatur data dan aksi
    ├── components/     Komponen tampilan
    ├── hooks/          Pengambilan dan pengolahan data
    ├── contexts/       State global (tema, sesi, profil, agenda, favorit)
    ├── services/       Klien Supabase
    ├── supabase/       Migrasi skema dan RLS
    ├── navigation/     Tab, Stack, dan peta rute
    ├── constants/      Design token dan konfigurasi API
    ├── utils/          Validasi, format, pesan galat
    └── docs/           Arsitektur, backlog, catatan rilis
```

</details>

<details>
<summary><b>Skema Supabase awal</b></summary>

| Tabel | Kegunaan |
|---|---|
| `profiles` | Profil dan role akun Auth |
| `ruang` | Data ruang yang dapat dipinjam |
| `peminjaman` | Pengajuan dan status peminjaman |

</details>

## Perintah

Jalankan dari folder `pm2-ikon-app`.

| Perintah | Kegunaan |
|---|---|
| `npm start` | Server pengembangan Expo |
| `npm run android` / `npm run ios` | Buka langsung di Android atau iOS |
| `npm test` | Tes unit |
| `npm run doctor` | Periksa dependensi dan konfigurasi |
| `npm run bundle:uji` | Uji bundel Android |
| `npm run build:apk` | APK lewat EAS (profil `preview`) |
| `npm run build:aab` | AAB lewat EAS (profil `production`) |

## Build Android

| Profil | Hasil | Environment EAS |
|---|---|---|
| `preview` | APK | `preview` |
| `production` | AAB | `production` |

Atur `EXPO_PUBLIC_SUPABASE_URL` dan `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` pada environment EAS yang sesuai sebelum build. Urutan pemeriksaan sebelum build ada di [RILIS.md](pm2-ikon-app/docs/RILIS.md).

## Perjalanan praktikum

| Pertemuan | Materi |
|---|---|
| 5 | UI kit dan design token |
| 6 | REST API lokal dan lapisan layanan |
| 7 | Timeout, pesan galat, dan komponen status |
| 9 | Tema terang/gelap dan sesi |
| 10 | Navigasi Tab dan Stack |
| 11 | Animasi dan aksesibilitas gerak |
| 12 | Fitur agenda |
| 13 | Form tambah agenda, favorit, variabel lingkungan, optimasi daftar |
| 14 | Tes unit dan persiapan rilis |

Lihat fitur yang sudah selesai dan yang masih direncanakan di [BACKLOG.md](pm2-ikon-app/docs/BACKLOG.md).

## Kolaborator

<table>
<tr>
<td align="center" width="160">
<a href="https://github.com/ahmadngiliyun00">
<img src="https://github.com/ahmadngiliyun00.png" width="80" alt="Foto profil Ahmad Ngiliyun"><br>
<b>Ahmad Ngiliyun</b>
</a><br>
<sub>Pemilik repo</sub>
</td>
</tr>
</table>

Ingin ikut menambahkan? Silakan, dengan langkah berikut:

1. Fork repo ini, lalu buat branch baru, misalnya `fitur/pengingat-agenda`.
2. Pilih pekerjaan dari [BACKLOG.md](pm2-ikon-app/docs/BACKLOG.md) atau buka issue untuk ide lain.
3. Ikuti aturan di [ARSITEKTUR.md](pm2-ikon-app/docs/ARSITEKTUR.md) dan pastikan `npm test` lulus.
4. Kirim pull request yang menjelaskan apa yang berubah dan alasannya.

Setelah pull request digabung, tambahkan nama Anda di tabel kolaborator.

## Lisensi

Proyek ini memakai [lisensi MIT](LICENSE). Anda boleh memakai, mengubah, dan menyebarkannya selama pemberitahuan hak cipta tetap disertakan.

---

<div align="center">
<sub>Dibuat oleh <a href="https://github.com/ahmadngiliyun00">Ahmad Ngiliyun</a> untuk praktikum Pemrograman Mobile 2.</sub>
</div>
