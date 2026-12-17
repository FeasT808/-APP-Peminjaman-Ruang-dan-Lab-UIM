<div align="center">

<img src=".github/banner.svg" alt="Kampus Mobile, praktikum Pemrograman Mobile 2" width="100%">

<br>

![Expo](https://img.shields.io/badge/Expo_SDK-58-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.88-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-48_tes-C21325?style=for-the-badge&logo=jest&logoColor=white)
[![Lisensi MIT](https://img.shields.io/badge/Lisensi-MIT-18794E?style=for-the-badge)](LICENSE)

[Mulai cepat](#mulai-cepat) · [Fitur](#fitur) · [Arsitektur](#arsitektur) · [Build](#build-android) · [Perjalanan praktikum](#perjalanan-praktikum) · [Kolaborasi](#kolaborator) · [Lisensi](#lisensi)

</div>

Kampus Mobile adalah aplikasi Android dan iOS untuk membaca pengumuman dan mengelola agenda kegiatan kampus. Aplikasi ini dibangun bertahap sepanjang mata kuliah Pemrograman Mobile 2, sehingga riwayat commit bisa dibaca sebagai catatan belajar per pertemuan.

## Fitur

<table>
<tr>
<td width="50%" valign="top">

### Pengumuman
Daftar dari REST API, terbaru di atas, dengan layar detail, kerangka muat, pesan galat, tombol coba lagi, dan tarik untuk menyegarkan.

</td>
<td width="50%" valign="top">

### Agenda
Daftar menurut tanggal terdekat, detail, form tambah dengan validasi, dan favorit yang tetap tersimpan setelah aplikasi ditutup.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Profil dan sesi
Masuk dengan NPM (simulasi), ubah profil, lalu keluar. Sesi tersimpan di perangkat.

</td>
<td width="50%" valign="top">

### Tampilan
Tema terang dan gelap, design token terpusat, serta animasi yang memperhatikan pengaturan kurangi gerak.

</td>
</tr>
</table>

## Mulai cepat

Siapkan Node.js 22.13 atau lebih baru (seri 22), atau 24.3 ke atas, serta ponsel dengan Expo Go yang mendukung SDK 58. Ponsel dan laptop harus berada di jaringan Wi-Fi yang sama.

**1. Jalankan REST API** (terminal pertama)

```bash
git clone https://github.com/ahmadngiliyun00/praktik-pm2-2627.git
cd praktik-pm2-2627/pm2-api
npm install
npm start
```

**2. Jalankan aplikasi** (terminal kedua, mulai dari folder `praktik-pm2-2627`)

```bash
cd pm2-ikon-app
npm install
cp .env.example .env
npm start
```

Sebelum `npm start`, isi `.env` dengan alamat IP laptop Anda:

```dotenv
EXPO_PUBLIC_API_URL=http://192.168.1.10:3000
```

> [!IMPORTANT]
> Jangan memakai `localhost`. Di ponsel, `localhost` berarti ponsel itu sendiri.

**3. Masuk.** Pindai kode QR, lalu masukkan NPM yang ada pada bagian `profile` di [`pm2-api/db.json`](pm2-api/db.json).

## Arsitektur

Layar tidak pernah memanggil `fetch` langsung. Data selalu lewat hook dan lapisan layanan.

```mermaid
flowchart LR
    S[screens] --> H[hooks dan contexts]
    H --> L[services/api.js]
    L --> A[(pm2-api<br>json-server)]
    S --> C[components]
    T[constants/theme.js] -.-> C
    H -.-> D[(AsyncStorage)]
```

Peta navigasi setelah masuk:

```mermaid
flowchart TD
    Login --> Tabs{Tab bawah}
    Tabs --> P[Pengumuman] --> PD[Detail]
    Tabs --> G[Agenda] --> GD[Detail agenda]
    G --> GF[Tambah agenda]
    Tabs --> K[Katalog UI Kit]
    Tabs --> R[Profil] --> RE[Edit profil]
```

Aturan lengkapnya ada di [ARSITEKTUR.md](pm2-ikon-app/docs/ARSITEKTUR.md).

<details>
<summary><b>Struktur folder</b></summary>

```text
.
├── pm2-api/            REST API lokal (json-server, data di db.json)
└── pm2-ikon-app/       Aplikasi Expo
    ├── screens/        Layar, mengatur data dan aksi
    ├── components/     Komponen tampilan
    ├── hooks/          Pengambilan dan pengolahan data
    ├── contexts/       State global (tema, sesi, profil, agenda, favorit)
    ├── services/       Semua akses ke REST API
    ├── navigation/     Tab, Stack, dan peta rute
    ├── constants/      Design token dan konfigurasi API
    ├── utils/          Validasi, format, pesan galat
    └── docs/           Arsitektur, backlog, catatan rilis
```

</details>

<details>
<summary><b>Endpoint API yang dipakai</b></summary>

| Metode | Alamat | Kegunaan |
|---|---|---|
| GET | `/profile` | Ambil profil |
| PUT | `/profile` | Ganti data profil |
| GET | `/announcements?_sort=-tanggal` | Pengumuman, terbaru di atas |
| GET | `/agendas?_sort=tanggal` | Agenda, tanggal terdekat di atas |
| POST | `/agendas` | Tambah agenda |

</details>

## Perintah

Jalankan dari folder `pm2-ikon-app`.

| Perintah | Kegunaan |
|---|---|
| `npm start` | Server pengembangan Expo |
| `npm run android` / `npm run ios` | Buka langsung di Android atau iOS |
| `npm test` | 48 tes unit (validasi, format, pesan galat, layanan API) |
| `npm run doctor` | Periksa dependensi dan konfigurasi |
| `npm run bundle:uji` | Uji bundel Android |
| `npm run build:apk` | APK lewat EAS (profil `preview`) |
| `npm run build:aab` | AAB lewat EAS (profil `production`) |

## Build Android

| Profil | Hasil | Alamat API | HTTP tanpa enkripsi |
|---|---|---|---|
| `preview` | APK | jaringan lokal | diizinkan |
| `production` | AAB | HTTPS | diblokir |

Alamat tiap profil diatur di [`eas.json`](pm2-ikon-app/eas.json). Ganti contoh `https://api.contoh.ac.id` dengan server Anda sebelum membuat build produksi. Urutan pemeriksaan sebelum build ada di [RILIS.md](pm2-ikon-app/docs/RILIS.md).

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
