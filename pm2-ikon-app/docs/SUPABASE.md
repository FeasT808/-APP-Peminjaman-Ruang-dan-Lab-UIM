# Setup Supabase

## Konfigurasi aplikasi

1. Salin `.env.example` menjadi `.env`.
2. Isi `EXPO_PUBLIC_SUPABASE_URL` dan `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dari project Supabase tim.
3. Jalankan Expo dari folder `pm2-ikon-app` dengan `npm start`.

Gunakan publishable key dengan awalan `sb_publishable_`. Nilai `EXPO_PUBLIC_` ikut dibundel ke aplikasi; jangan pernah memasukkan `sb_secret_`, `service_role`, atau JWT key lama.

Untuk build EAS, tambahkan kedua environment variable itu pada environment EAS yang dipakai profil build. Jangan mengandalkan file `.env` lokal saat build cloud.

## Menyiapkan database dan akun

1. Jalankan kedua file migrasi berikut secara berurutan melalui SQL Editor project tim:
   - `supabase/migrations/20261223000000_initial_schema.sql`
   - `supabase/migrations/20261223100000_room_availability_admin.sql`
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

   Keluar dari aplikasi lalu masuk lagi agar role terbaru dimuat. Jangan menambahkan pilihan pendaftaran admin di aplikasi; pengguna tidak dapat mengubah role sendiri melalui klien.
7. Setelah masuk sebagai admin, buka tab **Kelola** untuk menambah atau mengubah ruang. Admin mengisi gedung, nama, jenis, kapasitas maksimum, lokasi detail, status aktif, dan jam buka/tutup untuk setiap hari operasional. Pilih kapasitas maksimum, misalnya 150 untuk ruang seminar besar, 50 untuk ruang seminar kecil, 60 untuk Lab Komputer, dan 8 untuk Lab IoT atau Lab Kejiwaan.

Daftar ruang tidak dimasukkan otomatis oleh migrasi; admin dapat menambahkan fasilitas Gedung Utama dan Gedung 2 melalui aplikasi. Ruang yang sudah ada sebelum migrasi akan dianggap berada di Gedung Utama, tetapi belum memiliki jadwal mingguan. Edit ruang itu melalui tab Kelola dan isi jadwalnya sebelum mahasiswa memeriksa ketersediaan. Mahasiswa memilih tanggal dan rentang jam untuk memeriksa ketersediaan. Hasil membaca jadwal operasional dan pengajuan yang sudah disetujui, lalu diperbarui berkala selama tab Ruangan terbuka. Pengajuan baru divalidasi terhadap jam operasional dan kapasitas di database.

Mahasiswa hanya dapat membaca pengajuan miliknya sendiri. Admin dapat membaca seluruh pengajuan dan mengubah status pengajuan yang masih menunggu. Constraint database menolak waktu selesai yang tidak valid dan jadwal yang bertabrakan pada ruang yang sama untuk peminjaman yang disetujui.

## Batas tahap ini

Mahasiswa dapat memeriksa ruang dan mengirim pengajuan; dashboard ringkasan mahasiswa dipisahkan dari katalog. Persetujuan admin, pembatalan pengajuan, dan riwayat peminjaman lengkap belum tersedia.
