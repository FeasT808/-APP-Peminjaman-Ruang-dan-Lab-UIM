import { supabase, supabaseConfigError } from './supabase';

export async function cancelBooking(id, userId) {
  if (!supabase) throw new Error(supabaseConfigError);

  const { data, error } = await supabase
    .from('peminjaman')
    .update({ status: 'dibatalkan' })
    .eq('id', id)
    .eq('user_id', userId)
    .eq('status', 'menunggu')
    .select('id')
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    throw new Error('Pengajuan tidak lagi menunggu atau tidak dapat dibatalkan.');
  }
  return data;
}
