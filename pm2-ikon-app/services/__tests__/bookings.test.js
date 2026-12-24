jest.mock('../supabase', () => ({
  supabase: {
    from: jest.fn(),
  },
  supabaseConfigError: 'Konfigurasi Supabase belum tersedia.',
}));

const { supabase } = require('../supabase');
const { cancelBooking } = require('../bookings');

describe('services/bookings', () => {
  beforeEach(() => {
    supabase.from.mockReset();
  });

  test('hanya membatalkan booking milik pengguna yang masih menunggu', async () => {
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

    await expect(cancelBooking('booking-1', 'user-1')).resolves.toEqual({
      id: 'booking-1',
    });
    expect(supabase.from).toHaveBeenCalledWith('peminjaman');
    expect(query.update).toHaveBeenCalledWith({ status: 'dibatalkan' });
    expect(query.eq).toHaveBeenNthCalledWith(1, 'id', 'booking-1');
    expect(query.eq).toHaveBeenNthCalledWith(2, 'user_id', 'user-1');
    expect(query.eq).toHaveBeenNthCalledWith(3, 'status', 'menunggu');
  });

  test('melaporkan booking yang sudah tidak dapat dibatalkan', async () => {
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

    await expect(cancelBooking('booking-1', 'user-1')).rejects.toThrow(
      'Pengajuan tidak lagi menunggu atau tidak dapat dibatalkan.',
    );
  });
});
