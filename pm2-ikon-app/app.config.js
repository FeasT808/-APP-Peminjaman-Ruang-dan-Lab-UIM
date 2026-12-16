// app.config.js
// Pertemuan 14: dibaca setelah app.json. Fungsi ini menerima isi
// app.json (config) dan mengembalikan konfigurasi akhir. Lalu lintas
// HTTP tanpa enkripsi (cleartext) diblokir Android pada aplikasi
// rilis, sehingga hanya diizinkan jika ALLOW_CLEARTEXT bernilai true.
module.exports = ({ config }) => {
  const izinkanCleartext = process.env.ALLOW_CLEARTEXT === 'true';

  return {
    ...config,
    plugins: [
      ...(config.plugins ?? []),
      [
        'expo-build-properties',
        { android: { usesCleartextTraffic: izinkanCleartext } },
      ],
    ],
  };
};
