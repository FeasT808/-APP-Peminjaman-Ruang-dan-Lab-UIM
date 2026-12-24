import { supabase, supabaseConfigError } from './supabase';

const PENDING_BOOKING_FIELDS =
  'id, tanggal, jam_mulai, jam_selesai, keperluan, jumlah_peserta, created_at, profiles(nama), ruang(nama, kampus, jenis, kapasitas, lokasi)';

function requireSupabase() {
  if (!supabase) throw new Error(supabaseConfigError);
  return supabase;
}

export async function getPendingBookings() {
  const client = requireSupabase();
  const { data, error } = await client
    .from('peminjaman')
    .select(PENDING_BOOKING_FIELDS)
    .eq('status', 'menunggu')
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export async function decideBooking(id, status, catatanAdmin = null) {
  if (!['disetujui', 'ditolak'].includes(status)) {
    throw new Error('Keputusan peminjaman tidak valid.');
  }
  if (status === 'ditolak' && !catatanAdmin?.trim()) {
    throw new Error('Alasan penolakan wajib diisi.');
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from('peminjaman')
    .update({
      status,
      catatan_admin:
        status === 'ditolak' ? catatanAdmin.trim() : null,
    })
    .eq('id', id)
    .eq('status', 'menunggu')
    .select('id')
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error('Pengajuan sudah diproses oleh admin lain.');
  return data;
}
