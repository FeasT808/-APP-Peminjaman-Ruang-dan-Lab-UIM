# Setup Supabase

## Konfigurasi aplikasi

1. Salin `.env.example` menjadi `.env`.
2. Isi `EXPO_PUBLIC_SUPABASE_URL` dan `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dari project Supabase tim.
3. Jalankan Expo dari folder `pm2-ikon-app` dengan `npm start`.

Gunakan publishable key dengan awalan `sb_publishable_`. Nilai `EXPO_PUBLIC_` ikut dibundel ke aplikasi; jangan pernah memasukkan `sb_secret_`, `service_role`, atau JWT key lama.

Untuk build EAS, tambahkan kedua environment variable itu pada environment EAS yang dipakai profil build. Jangan mengandalkan file `.env` lokal saat build cloud.

## Menyiapkan database dan akun

1. Jalankan `supabase/migrations/20261223000000_initial_schema.sql` melalui SQL Editor project tim.
2. Buat akun mahasiswa dan admin melalui **Authentication > Users** di dashboard. Trigger akan membuat baris `profiles` baru dengan role `mahasiswa`.
3. Tetapkan role admin secara manual melalui SQL Editor setelah memperoleh UUID akun:

   ```sql
   update public.profiles
   set role = 'admin'
   where id = 'UUID_AUTH_USER';
   ```

   Jangan menambahkan pilihan pendaftaran admin di aplikasi. Pengguna tidak dapat mengubah kolom role miliknya sendiri melalui klien.
4. Tambahkan ruang melalui dashboard Supabase sesuai kebutuhan tim. Migration sengaja tidak memasukkan data ruang dummy.

Mahasiswa hanya dapat membaca ruang aktif dan pengajuan miliknya sendiri. Admin dapat membaca seluruh pengajuan dan mengubah status pengajuan yang masih menunggu. Constraint database menolak waktu selesai yang tidak valid dan jadwal yang bertabrakan pada ruang yang sama untuk peminjaman yang disetujui.

## Batas tahap ini

Tahap ini hanya menyediakan koneksi, pemulihan sesi, pemisahan kerangka role, serta database/RLS. Form peminjaman, daftar ruang, alur persetujuan, dan desain layar belum dibuat.
