import { supabase, supabaseConfigError } from './supabase';
import { toSqlTime } from '../utils/roomSlot';

function requireSupabase() {
  if (!supabase) throw new Error(supabaseConfigError);
  return supabase;
}

export async function getRoomAvailability(tanggal, jamMulai, jamSelesai) {
  const client = requireSupabase();
  const { data, error } = await client.rpc('get_room_availability', {
    p_tanggal: tanggal,
    p_jam_mulai: toSqlTime(jamMulai),
    p_jam_selesai: toSqlTime(jamSelesai),
  });
  if (error) throw error;
  return data ?? [];
}

export async function getManagedRooms() {
  const client = requireSupabase();
  const { data, error } = await client
    .from('ruang')
    .select(
      'id, nama, gedung, jenis, kapasitas, lokasi, aktif, ruang_jam_operasional(hari, jam_buka, jam_tutup)',
    )
    .order('gedung')
    .order('nama');
  if (error) throw error;
  return data ?? [];
}

export async function saveRoom(room) {
  const client = requireSupabase();
  const { data, error } = await client.rpc('save_room_with_hours', {
    p_room_id: room.id ?? null,
    p_nama: room.nama.trim(),
    p_gedung: room.gedung,
    p_jenis: room.jenis,
    p_kapasitas: Number(room.kapasitas),
    p_lokasi: room.lokasi.trim(),
    p_aktif: room.aktif,
    p_jadwal: room.jadwal.map((item) => ({
      hari: item.hari,
      jam_buka: toSqlTime(item.jam_buka),
      jam_tutup: toSqlTime(item.jam_tutup),
    })),
  });
  if (error) throw error;
  return data;
}

export async function createRoomBooking({
  userId,
  roomId,
  tanggal,
  jamMulai,
  jamSelesai,
  keperluan,
  jumlahPeserta,
}) {
  const client = requireSupabase();
  const { data, error } = await client
    .from('peminjaman')
    .insert({
      user_id: userId,
      ruang_id: roomId,
      tanggal,
      jam_mulai: toSqlTime(jamMulai),
      jam_selesai: toSqlTime(jamSelesai),
      keperluan: keperluan.trim(),
      jumlah_peserta: Number(jumlahPeserta),
    })
    .select('id')
    .single();
  if (error) throw error;
  return data;
}
