import { supabase, supabaseConfigError } from './supabase';

const BOOKING_FIELDS =
  'id, tanggal, jam_mulai, jam_selesai, status, catatan_admin, jumlah_peserta, ruang(nama, jenis)';

export async function getHomeDashboard(userId, role) {
  if (!supabase) throw new Error(supabaseConfigError);

  let bookingsQuery = supabase
    .from('peminjaman')
    .select(BOOKING_FIELDS)
    .order('created_at', { ascending: false })
    .limit(5);
  let pendingQuery = supabase
    .from('peminjaman')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'menunggu');

  if (role === 'admin') {
    bookingsQuery = bookingsQuery.eq('status', 'menunggu');
  } else {
    bookingsQuery = bookingsQuery.eq('user_id', userId);
    pendingQuery = pendingQuery.eq('user_id', userId);
  }

  const [roomsResult, bookingsResult, pendingResult] = await Promise.all([
    supabase
      .from('ruang')
      .select('id', { count: 'exact', head: true })
      .eq('aktif', true),
    bookingsQuery,
    pendingQuery,
  ]);

  if (roomsResult.error) throw roomsResult.error;
  if (bookingsResult.error) throw bookingsResult.error;
  if (pendingResult.error) throw pendingResult.error;

  return {
    roomCount: roomsResult.count ?? 0,
    pendingCount: pendingResult.count ?? 0,
    bookings: bookingsResult.data ?? [],
  };
}
