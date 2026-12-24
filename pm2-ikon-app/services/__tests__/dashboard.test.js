jest.mock('../supabase', () => ({
  supabase: {
    from: (...args) => global.mockSupabaseFrom(...args),
  },
  supabaseConfigError: 'Konfigurasi Supabase belum tersedia.',
}));

const { getHomeDashboard } = require('../dashboard');

describe('getHomeDashboard', () => {
  beforeEach(() => {
    global.dashboardResults = {
      rooms: { count: 4, error: null },
      bookings: { data: [{ id: 'booking-1' }], error: null },
      pending: { count: 2, error: null },
    };
    global.dashboardQueries = [];
    global.mockSupabaseFrom = jest.fn((table) => {
      const query = { table, filters: [], fields: '', options: null };
      global.dashboardQueries.push(query);

      return {
        select(fields, options) {
          query.fields = fields;
          query.options = options;
          return this;
        },
        eq(field, value) {
          query.filters.push([field, value]);
          return this;
        },
        order() {
          return this;
        },
        limit() {
          return this;
        },
        then(resolve, reject) {
          const result =
            query.table === 'ruang'
              ? global.dashboardResults.rooms
              : query.fields.includes('ruang(nama, jenis)')
                ? global.dashboardResults.bookings
                : global.dashboardResults.pending;
          return Promise.resolve(result).then(resolve, reject);
        },
      };
    });
  });

  test('membatasi ringkasan dan daftar peminjaman mahasiswa ke pemiliknya', async () => {
    const result = await getHomeDashboard('student-1', 'mahasiswa');
    const bookingQuery = global.dashboardQueries.find((query) =>
      query.fields.includes('ruang(nama, jenis)'),
    );
    const pendingQuery = global.dashboardQueries.find(
      (query) => query.fields === 'id',
    );

    expect(result).toEqual({
      roomCount: 4,
      pendingCount: 2,
      bookings: [{ id: 'booking-1' }],
    });
    expect(bookingQuery.fields).toContain('catatan_admin');
    expect(bookingQuery.fields).toContain('ruang(nama, jenis)');
    expect(bookingQuery.filters).toContainEqual(['user_id', 'student-1']);
    expect(pendingQuery.filters).toEqual([
      ['status', 'menunggu'],
      ['user_id', 'student-1'],
    ]);
  });

  test('menampilkan pengajuan menunggu untuk admin tanpa filter pemilik', async () => {
    await getHomeDashboard('admin-1', 'admin');
    const bookingQuery = global.dashboardQueries.find((query) =>
      query.fields.includes('ruang(nama, jenis)'),
    );
    const pendingQuery = global.dashboardQueries.find(
      (query) => query.fields === 'id',
    );

    expect(bookingQuery.filters).toContainEqual(['status', 'menunggu']);
    expect(bookingQuery.filters).not.toContainEqual(['user_id', 'admin-1']);
    expect(pendingQuery.filters).toEqual([['status', 'menunggu']]);
  });
});
