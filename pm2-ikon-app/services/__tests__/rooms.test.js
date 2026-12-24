jest.mock('../supabase', () => ({
  supabase: {
    rpc: jest.fn(),
    from: jest.fn(),
  },
  supabaseConfigError: 'Konfigurasi Supabase belum tersedia.',
}));

const { supabase } = require('../supabase');
const {
  createRoomBooking,
  getRoomAvailability,
  saveRoom,
} = require('../rooms');

describe('services/rooms', () => {
  beforeEach(() => {
    supabase.rpc.mockReset();
    supabase.from.mockReset();
  });

  test('memeriksa ketersediaan slot melalui RPC dengan format waktu database', async () => {
    const rooms = [{ id: 'room-1', dalam_jam_operasional: true }];
    supabase.rpc.mockResolvedValue({ data: rooms, error: null });

    await expect(
      getRoomAvailability('2026-12-24', '09.00', '10.30'),
    ).resolves.toEqual(rooms);
    expect(supabase.rpc).toHaveBeenCalledWith('get_room_availability', {
      p_tanggal: '2026-12-24',
      p_jam_mulai: '09:00',
      p_jam_selesai: '10:30',
    });
  });

  test('mengirim ruang dan jadwal mingguan sebagai satu operasi RPC', async () => {
    supabase.rpc.mockResolvedValue({ data: 'room-1', error: null });

    await saveRoom({
      id: null,
      nama: 'Lab IoT',
      kampus: 'Kampus 1 Sekar Kemuning',
      jenis: 'lab',
      kapasitas: 8,
      lokasi: 'Lantai 2',
      aktif: true,
      jadwal: [{ hari: 1, jam_buka: '08.00', jam_tutup: '16.00' }],
    });

    expect(supabase.rpc).toHaveBeenCalledWith('save_room_with_hours', {
      p_room_id: null,
      p_nama: 'Lab IoT',
      p_kampus: 'Kampus 1 Sekar Kemuning',
      p_jenis: 'lab',
      p_kapasitas: 8,
      p_lokasi: 'Lantai 2',
      p_aktif: true,
      p_jadwal: [{ hari: 1, jam_buka: '08:00', jam_tutup: '16:00' }],
    });
  });

  test('mengirim pengajuan dengan user pemilik dan jumlah peserta', async () => {
    const single = jest.fn().mockResolvedValue({
      data: { id: 'booking-1' },
      error: null,
    });
    const select = jest.fn(() => ({ single }));
    const insert = jest.fn(() => ({ select }));
    supabase.from.mockReturnValue({ insert });

    await createRoomBooking({
      userId: 'student-1',
      roomId: 'room-1',
      tanggal: '2026-12-24',
      jamMulai: '09.00',
      jamSelesai: '10.00',
      keperluan: 'Praktikum',
      jumlahPeserta: 8,
    });

    expect(supabase.from).toHaveBeenCalledWith('peminjaman');
    expect(insert).toHaveBeenCalledWith({
      user_id: 'student-1',
      ruang_id: 'room-1',
      tanggal: '2026-12-24',
      jam_mulai: '09:00',
      jam_selesai: '10:00',
      keperluan: 'Praktikum',
      jumlah_peserta: 8,
    });
  });
});
