const DEFAULT_ERROR = 'Terjadi kesalahan yang tidak terduga. Coba lagi.';

export function getErrorMessage(error, fallback = DEFAULT_ERROR) {
  const message =
    typeof error === 'string' ? error : error?.message ?? '';
  const normalized = message.toLowerCase();
  const code = String(error?.code ?? '').toUpperCase();
  const status = Number(error?.status);

  if (error?.name === 'AbortError' || /timed? ?out|timeout/.test(normalized)) {
    return 'Permintaan terlalu lama. Periksa koneksi internet lalu coba lagi.';
  }

  if (normalized.includes('konfigurasi supabase belum tersedia')) {
    return 'Aplikasi belum terhubung ke Supabase. Periksa konfigurasi aplikasi.';
  }

  if (
    /network request failed|failed to fetch|networkerror|fetch failed|load failed|network unavailable|connection (lost|reset|refused)|internet.*offline/.test(
      normalized,
    )
  ) {
    return 'Koneksi internet terputus. Periksa jaringan, lalu coba lagi.';
  }

  if (
    code === 'INVALID_CREDENTIALS' ||
    normalized.includes('invalid login credentials')
  ) {
    return 'Email atau kata sandi salah. Periksa kembali lalu coba lagi.';
  }
  if (
    code === 'EMAIL_ADDRESS_INVALID' ||
    normalized.includes('email address is invalid')
  ) {
    return 'Format email tidak valid. Periksa kembali alamat email Anda.';
  }
  if (
    code === 'EMAIL_NOT_CONFIRMED' ||
    normalized.includes('email not confirmed')
  ) {
    return 'Email belum dikonfirmasi. Buka tautan konfirmasi yang dikirim ke email Anda.';
  }
  if (
    code === 'SIGNUP_DISABLED' ||
    normalized.includes('signups not allowed') ||
    normalized.includes('signup is disabled')
  ) {
    return 'Pendaftaran akun sedang dinonaktifkan. Hubungi admin aplikasi.';
  }
  if (
    code === 'USER_ALREADY_EXISTS' ||
    normalized.includes('user already registered') ||
    normalized.includes('already been registered')
  ) {
    return 'Email ini sudah terdaftar. Silakan masuk atau gunakan email lain.';
  }
  if (
    code === 'WEAK_PASSWORD' ||
    normalized.includes('password should be at least') ||
    normalized.includes('password is too weak')
  ) {
    return 'Kata sandi belum memenuhi persyaratan. Gunakan kata sandi yang lebih kuat.';
  }
  if (
    code.includes('RATE_LIMIT') ||
    normalized.includes('rate limit') ||
    normalized.includes('too many requests')
  ) {
    return 'Terlalu banyak percobaan. Tunggu sebentar sebelum mencoba lagi.';
  }
  if (
    code === 'USER_BANNED' ||
    normalized.includes('user is banned')
  ) {
    return 'Akun ini sementara tidak dapat digunakan. Hubungi admin.';
  }
  if (
    code === 'SESSION_NOT_FOUND' ||
    code === 'REFRESH_TOKEN_NOT_FOUND' ||
    normalized.includes('invalid refresh token') ||
    normalized.includes('refresh token not found') ||
    normalized.includes('session_not_found')
  ) {
    return 'Sesi login sudah berakhir. Masuk kembali untuk melanjutkan.';
  }

  if (
    code === '23P01' ||
    normalized.includes('peminjaman_tidak_bentrok') ||
    normalized.includes('exclusion constraint')
  ) {
    return 'Jadwal ruang bertabrakan dengan peminjaman yang sudah disetujui. Pilih waktu lain.';
  }
  if (
    normalized.includes('jumlah peserta melebihi kapasitas') ||
    normalized.includes('capacity')
  ) {
    return 'Jumlah peserta melebihi kapasitas ruang. Kurangi peserta atau pilih ruang yang lebih besar.';
  }
  if (
    normalized.includes('di luar jam operasional') ||
    normalized.includes('operational hours')
  ) {
    return 'Waktu yang dipilih berada di luar jam operasional ruang. Pilih hari atau jam lain.';
  }
  if (
    normalized.includes('ruang tidak ditemukan atau sedang tidak aktif') ||
    normalized.includes('ruang tidak aktif') ||
    normalized.includes('room is inactive')
  ) {
    return 'Ruang ini sedang tidak aktif dan tidak dapat diproses. Pilih ruang lain atau hubungi admin.';
  }
  if (
    normalized.includes('sudah diproses oleh admin lain') ||
    normalized.includes('already been processed')
  ) {
    return 'Pengajuan ini sudah diproses admin lain. Muat ulang daftar untuk melihat status terbaru.';
  }
  if (
    normalized.includes('hanya admin yang dapat') ||
    normalized.includes('admin only') ||
    normalized.includes('admin hanya dapat') ||
    normalized.includes('mahasiswa hanya dapat')
  ) {
    return 'Hanya akun admin yang dapat melakukan tindakan ini.';
  }
  if (
    normalized.includes('data peminjaman tidak dapat diubah') ||
    normalized.includes('booking details cannot be changed')
  ) {
    return 'Detail pengajuan tidak dapat diubah setelah dikirim.';
  }
  if (
    normalized.includes('hari atau jam operasional ruang tidak valid') ||
    normalized.includes('invalid room operating hours')
  ) {
    return 'Jadwal operasional tidak valid. Periksa kembali hari dan jam yang dipilih.';
  }
  if (
    normalized.includes('lengkapi nama, kampus, kapasitas, lokasi, dan jadwal')
  ) {
    return 'Lengkapi nama ruang, kampus, kapasitas, lokasi, dan jadwal operasional.';
  }
  if (normalized.includes('ruang tidak ditemukan')) {
    return 'Ruang tidak lagi ditemukan. Muat ulang daftar lalu coba lagi.';
  }

  if (
    code === '42501' ||
    normalized.includes('row-level security') ||
    normalized.includes('permission denied')
  ) {
    return 'Akun Anda tidak memiliki izin untuk melakukan tindakan ini.';
  }
  if (code === '23505' || normalized.includes('duplicate key')) {
    return 'Data serupa sudah tercatat. Periksa kembali data yang dimasukkan.';
  }
  if (code === '23503' || normalized.includes('foreign key constraint')) {
    return 'Data terkait sudah berubah atau tidak ditemukan. Muat ulang lalu coba lagi.';
  }
  if (code === '23514' || code === '22P02') {
    return 'Beberapa data tidak sesuai aturan. Periksa kembali isian lalu coba lagi.';
  }
  if (code === 'PGRST116') {
    return 'Data tidak ditemukan atau sudah berubah. Muat ulang lalu coba lagi.';
  }

  if (status === 401) {
    return 'Sesi Anda berakhir. Masuk kembali untuk melanjutkan.';
  }
  if (status === 403) {
    return 'Akun Anda tidak memiliki izin untuk melakukan tindakan ini.';
  }
  if (status === 404) {
    return 'Data yang diminta tidak ditemukan.';
  }
  if (status === 409) {
    return 'Data berubah atau bertabrakan dengan proses lain. Muat ulang lalu coba lagi.';
  }
  if (status === 429) {
    return 'Terlalu banyak percobaan. Tunggu sebentar sebelum mencoba lagi.';
  }
  if (status >= 500) {
    return 'Server sedang bermasalah. Coba lagi beberapa saat.';
  }
  if (status >= 400) {
    return 'Permintaan tidak dapat diproses. Periksa isian lalu coba lagi.';
  }

  return fallback;
}
