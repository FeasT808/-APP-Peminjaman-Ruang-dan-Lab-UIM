# Setup Supabase

## Konfigurasi aplikasi

1. Salin `.env.example` menjadi `.env`.
2. Isi `EXPO_PUBLIC_SUPABASE_URL` dan `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dari project Supabase tim.
3. Jalankan Expo dari folder `pm2-ikon-app` dengan `npm start`.

Gunakan publishable key dengan awalan `sb_publishable_`. Nilai `EXPO_PUBLIC_` ikut dibundel ke aplikasi; jangan pernah memasukkan `sb_secret_`, `service_role`, atau JWT key lama.

Untuk build EAS, tambahkan kedua environment variable itu pada environment EAS yang dipakai profil build. Jangan mengandalkan file `.env` lokal saat build cloud.

## Menyiapkan database dan akun

1. Jalankan `supabase/migrations/20261223000000_initial_schema.sql` melalui SQL Editor project tim.
2. Pastikan provider **Email** aktif dan pendaftaran pengguna baru tidak dinonaktifkan di pengaturan Auth Supabase.
3. Di aplikasi, pilih **Belum punya akun? Daftar**, isi nama lengkap, email dan kata sandi (minimal 6 karakter), lalu konfirmasi kata sandi. Jika konfirmasi email diaktifkan di Supabase, buka tautan konfirmasi yang dikirim ke email sebelum masuk. Jika konfirmasi dinonaktifkan, aplikasi langsung masuk setelah pendaftaran berhasil.
4. Trigger database otomatis membuat profil pendaftar baru dengan nama yang diisi dan role `mahasiswa`. Anggota tim dapat menggunakan email masing-masing; mereka tidak perlu berbagi akun.
5. Untuk akun yang sudah terlanjur menampilkan NPM sebagai nama, perbarui `profiles.nama` melalui SQL Editor menggunakan UUID akun dari **Authentication > Users**:

   ```sql
   update public.profiles
   set nama = 'Nama Lengkap Mahasiswa'
   where id = 'UUID_AUTH_USER';
   ```
6. Tetapkan role admin secara manual melalui SQL Editor setelah memperoleh UUID akun:

   ```sql
   update public.profiles
   set role = 'admin'
   where id = 'UUID_AUTH_USER';
   ```

   Jangan menambahkan pilihan pendaftaran admin di aplikasi. Pengguna tidak dapat mengubah kolom role miliknya sendiri melalui klien.
7. Tambahkan ruang melalui dashboard Supabase sesuai kebutuhan tim. Migration sengaja tidak memasukkan data ruang dummy.

Mahasiswa hanya dapat membaca ruang aktif dan pengajuan miliknya sendiri. Admin dapat membaca seluruh pengajuan dan mengubah status pengajuan yang masih menunggu. Constraint database menolak waktu selesai yang tidak valid dan jadwal yang bertabrakan pada ruang yang sama untuk peminjaman yang disetujui.

## Batas tahap ini

Dashboard setelah login membaca jumlah ruang aktif dan ringkasan peminjaman sesuai role melalui Supabase. Form pengajuan, katalog ruang, dan alur persetujuan belum dibuat.
