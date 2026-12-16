// babel.config.js
// Pertemuan 14: Jest memakai Babel untuk membaca sintaks import dan JSX.
// Preset expo sama dengan yang dipakai Metro saat aplikasi dijalankan.
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
  };
};
