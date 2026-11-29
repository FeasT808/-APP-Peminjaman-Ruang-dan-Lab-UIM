// utils/errorMessage.js
// Mengubah error teknis menjadi pesan yang mudah dipahami pengguna.
 
export function getErrorMessage(err) {
  // Request dibatalkan karena melewati batas waktu (TIMEOUT)
  if (err.name === 'AbortError') {
    return 'Server terlalu lama merespons. Coba lagi sebentar lagi.';
  }
  // Server menjawab, tetapi dengan kode status error
  if (err.status === 404) {
    return 'Data tidak ditemukan di server.';
  }
  if (err.status >= 500) {
    return 'Server sedang bermasalah. Coba beberapa saat lagi.';
  }
  if (err.status >= 400) {
    return `Permintaan ditolak server (kode ${err.status}).`;
  }
  // Server tidak dapat dihubungi sama sekali
  if (err instanceof TypeError) {
    return 'Tidak dapat terhubung ke server. Periksa Wi-Fi dan server.';
  }
  return 'Terjadi kesalahan yang tidak terduga. Coba lagi.';
}
