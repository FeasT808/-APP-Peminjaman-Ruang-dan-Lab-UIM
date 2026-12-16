# Arsitektur Kampus Mobile

## Lapisan

| Lapisan | Folder | Tugas |
|---|---|---|
| Layar (container) | screens/ | Mengatur data dan aksi |
| Komponen UI | components/ | Tampilan, tanpa logika data |
| Hook | hooks/ | Mengambil dan mengolah data |
| Context | contexts/ | State global lintas layar |
| Layanan | services/ | Semua akses ke REST API |
| Navigasi | navigation/ | Tab, Stack, dan peta rute |

## Aturan

1. Layar tidak memanggil fetch langsung, selalu lewat hook.
2. Komponen UI tidak membaca context data, hanya context tema.
3. Komponen baru dibuat jika dipakai di dua tempat atau lebih.
4. Tab baru ditambahkan di navigation/routes.js.
5. Warna, jarak, dan font hanya dari constants/theme.js.

## State

| Jenis | Tempat | Contoh |
|---|---|---|
| Lokal | useState | isi input form |
| Server | useApi | daftar pengumuman, daftar agenda |
| Global | Context | tema, sesi, profil, agenda |
| Persisten | AsyncStorage | sesi, tema, favorit agenda |
