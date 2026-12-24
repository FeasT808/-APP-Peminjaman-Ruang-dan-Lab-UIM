jest.mock('../supabase', () => ({
  supabase: {
    from: jest.fn(),
  },
  supabaseConfigError: 'Konfigurasi Supabase belum tersedia.',
}));

const { supabase } = require('../supabase');
const { decideBooking, getPendingBookings } = require('../adminBookings');

describe('services/adminBookings', () => {
  beforeEach(() => {
    supabase.from.mockReset();
  });

  test('memuat pengajuan menunggu dalam urutan waktu dibuat', async () => {
    const bookings = [{ id: 'booking-1' }];
    const query = {
      select: jest.fn(),
      eq: jest.fn(),
      order: jest.fn(),
      then: jest.fn((resolve, reject) =>
        Promise.resolve({ data: bookings, error: null }).then(resolve, reject),
      ),
    };
    query.select.mockReturnValue(query);
    query.eq.mockReturnValue(query);
    query.order.mockReturnValue(query);
    supabase.from.mockReturnValue(query);

    await expect(getPendingBookings()).resolves.toEqual(bookings);
    expect(supabase.from).toHaveBeenCalledWith('peminjaman');
    expect(query.eq).toHaveBeenCalledWith('status', 'menunggu');
    expect(query.order).toHaveBeenCalledWith('created_at', {
      ascending: true,
    });
    expect(query.select.mock.calls[0][0]).toContain('profiles(nama)');
    expect(query.select.mock.calls[0][0]).toContain(
      'ruang(nama, kampus, jenis, kapasitas, lokasi)',
    );
  });

  test('hanya mengubah status pengajuan yang masih menunggu', async () => {
    const query = {
      update: jest.fn(),
      eq: jest.fn(),
      select: jest.fn(),
      maybeSingle: jest.fn().mockResolvedValue({
        data: { id: 'booking-1' },
        error: null,
      }),
    };
    query.update.mockReturnValue(query);
    query.eq.mockReturnValue(query);
    query.select.mockReturnValue(query);
    supabase.from.mockReturnValue(query);

    await expect(
      decideBooking('booking-1', 'ditolak', 'Jadwal ruang bentrok'),
    ).resolves.toEqual({ id: 'booking-1' });
    expect(query.update).toHaveBeenCalledWith({
      status: 'ditolak',
      catatan_admin: 'Jadwal ruang bentrok',
    });
    expect(query.eq).toHaveBeenNthCalledWith(1, 'id', 'booking-1');
    expect(query.eq).toHaveBeenNthCalledWith(2, 'status', 'menunggu');
  });

  test('mewajibkan alasan untuk penolakan', async () => {
    await expect(
      decideBooking('booking-1', 'ditolak', '  '),
    ).rejects.toThrow('Alasan penolakan wajib diisi.');
    expect(supabase.from).not.toHaveBeenCalled();
  });

  test('melaporkan pengajuan yang sudah diproses admin lain', async () => {
    const query = {
      update: jest.fn(),
      eq: jest.fn(),
      select: jest.fn(),
      maybeSingle: jest.fn().mockResolvedValue({ data: null, error: null }),
    };
    query.update.mockReturnValue(query);
    query.eq.mockReturnValue(query);
    query.select.mockReturnValue(query);
    supabase.from.mockReturnValue(query);

    await expect(decideBooking('booking-1', 'disetujui')).rejects.toThrow(
      'Pengajuan sudah diproses oleh admin lain.',
    );
  });
});
