# Arsitektur Kampus Mobile

## Lapisan

| Lapisan | Folder | Tugas |
|---|---|---|
| Layar (container) | screens/ | Mengatur data dan aksi |
| Komponen UI | components/ | Tampilan, tanpa logika data |
| Hook | hooks/ | Mengambil dan mengolah data |
| Context | contexts/ | State global sesi, profil, dan tema |
| Layanan | services/ | Koneksi dan akses Supabase |
| Navigasi | navigation/ | Tab, Stack, dan peta rute |
| Migrasi backend | supabase/migrations/ | Skema PostgreSQL, validasi, dan RLS |

## Aturan

1. Layar tidak memanggil Supabase langsung; akses data lewat context, hook, atau service.
2. Komponen UI tidak membaca context data, hanya context tema.
3. Komponen baru dibuat jika dipakai di dua tempat atau lebih.
4. Role dibaca dari `profiles`, bukan dari pilihan atau metadata yang dikirim pengguna.
5. Semua tabel aplikasi memakai RLS; aturan penting juga ditegakkan di database.
6. Warna, jarak, dan font hanya dari constants/theme.js.

## State

| Jenis | Tempat | Contoh |
|---|---|---|
| Lokal | useState | isi input form |
| Server | hooks/services | ketersediaan ruang, jadwal operasional, dan peminjaman dari Supabase |
| Global | Context | tema, sesi Auth, profil dan role |
| Persisten | Supabase Auth | sesi pengguna di perangkat |

## Pengujian dan konfigurasi

| Bagian | Berkas | Tugas |
|---|---|---|
| Tes unit | folder __tests__ | Logika murni dan konfigurasi tanpa server |
| Kredensial klien | .env dan EAS environment | URL dan publishable key Supabase |
| Migrasi database | supabase/migrations/ | Skema, jam operasional, RPC ketersediaan, constraint, trigger, dan RLS |
| Profil build | eas.json | konfigurasi build Android |

## Batas keamanan

- Jangan menyimpan `sb_secret_` atau `service_role` key di aplikasi.
- Role admin hanya ditetapkan secara manual melalui Supabase.
- Jangan mematikan RLS untuk mempermudah pengujian.
- File `.env` lokal tidak masuk Git; build tim perlu diberi environment variable yang sama.

Rincian setup ada di [SUPABASE.md](SUPABASE.md).
