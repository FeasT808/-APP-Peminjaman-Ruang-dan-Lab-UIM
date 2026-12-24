create or replace function public.validate_peminjaman_approval()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  room_capacity integer;
  room_active boolean;
begin  
  if old.status = 'menunggu' and new.status = 'disetujui' then
    select kapasitas, aktif
    into room_capacity, room_active
    from public.ruang
    where id = new.ruang_id;

    if not found or not room_active then
      raise exception 'Ruang tidak aktif dan tidak dapat disetujui';
    end if;

    if new.jumlah_peserta > room_capacity then
      raise exception 'Jumlah peserta melebihi kapasitas ruang';
    end if;

    if not exists (
      select 1
      from public.ruang_jam_operasional j
      where j.ruang_id = new.ruang_id
        and j.hari = extract(dow from new.tanggal)::smallint
        and new.jam_mulai >= j.jam_buka
        and new.jam_selesai <= j.jam_tutup
    ) then
      raise exception 'Waktu peminjaman berada di luar jam operasional ruang';
    end if;
  end if;

  return new;
end;
$$;

revoke all on function public.validate_peminjaman_approval()
  from public, anon, authenticated;

drop trigger if exists validate_peminjaman_approval_before_update
  on public.peminjaman;
create trigger validate_peminjaman_approval_before_update
  before update of status on public.peminjaman
  for each row execute function public.validate_peminjaman_approval();
