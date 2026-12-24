alter table public.ruang
  rename column gedung to kampus;

alter table public.ruang
  drop constraint ruang_gedung_tidak_kosong,
  drop constraint ruang_gedung_uim_valid;

update public.ruang
set kampus = case kampus
  when 'Gedung Utama' then 'Kampus 1 Sekar Kemuning'
  when 'Gedung 2' then 'Kampus 2 Maja Asem'
  else kampus
end;

alter table public.ruang
  alter column kampus set default 'Kampus 1 Sekar Kemuning',
  add constraint ruang_kampus_tidak_kosong
    check (length(trim(kampus)) > 0),
  add constraint ruang_kampus_uim_valid
    check (kampus in ('Kampus 1 Sekar Kemuning', 'Kampus 2 Maja Asem'));

drop function public.save_room_with_hours(
  uuid, text, text, public.jenis_ruang, integer, text, boolean, jsonb
);

create function public.save_room_with_hours(
  p_room_id uuid,
  p_nama text,
  p_kampus text,
  p_jenis public.jenis_ruang,
  p_kapasitas integer,
  p_lokasi text,
  p_aktif boolean,
  p_jadwal jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  saved_room_id uuid;
  jadwal jsonb;
  hari_value smallint;
  jam_buka_value time;
  jam_tutup_value time;
begin
  if not public.is_admin() then
    raise exception 'Hanya admin yang dapat mengelola ruang';
  end if;

  if nullif(trim(p_nama), '') is null
    or nullif(trim(p_kampus), '') is null
    or trim(p_kampus) not in ('Kampus 1 Sekar Kemuning', 'Kampus 2 Maja Asem')
    or nullif(trim(p_lokasi), '') is null
    or p_kapasitas is null
    or p_kapasitas <= 0
    or p_jadwal is null
    or p_jenis is null
    or p_aktif is null then
    raise exception 'Lengkapi nama, kampus, kapasitas, lokasi, dan jadwal ruang';
  end if;

  if jsonb_typeof(p_jadwal) <> 'array' then
    raise exception 'Jadwal ruang harus berupa daftar hari operasional';
  end if;

  if jsonb_array_length(p_jadwal) = 0 then
    raise exception 'Pilih setidaknya satu hari operasional';
  end if;

  if p_room_id is null then
    insert into public.ruang (nama, kampus, jenis, kapasitas, lokasi, aktif)
    values (
      trim(p_nama),
      trim(p_kampus),
      p_jenis,
      p_kapasitas,
      trim(p_lokasi),
      coalesce(p_aktif, true)
    )
    returning id into saved_room_id;
  else
    update public.ruang
    set nama = trim(p_nama),
        kampus = trim(p_kampus),
        jenis = p_jenis,
        kapasitas = p_kapasitas,
        lokasi = trim(p_lokasi),
        aktif = coalesce(p_aktif, true)
    where id = p_room_id
    returning id into saved_room_id;

    if not found then
      raise exception 'Ruang tidak ditemukan';
    end if;
  end if;

  delete from public.ruang_jam_operasional
  where ruang_id = saved_room_id;

  for jadwal in select value from jsonb_array_elements(p_jadwal)
  loop
    hari_value := (jadwal ->> 'hari')::smallint;
    jam_buka_value := (jadwal ->> 'jam_buka')::time;
    jam_tutup_value := (jadwal ->> 'jam_tutup')::time;

    if hari_value is null
      or hari_value not between 0 and 6
      or jam_buka_value is null
      or jam_tutup_value is null
      or jam_tutup_value <= jam_buka_value then
      raise exception 'Hari atau jam operasional ruang tidak valid';
    end if;

    insert into public.ruang_jam_operasional (
      ruang_id,
      hari,
      jam_buka,
      jam_tutup
    )
    values (
      saved_room_id,
      hari_value,
      jam_buka_value,
      jam_tutup_value
    );
  end loop;

  return saved_room_id;
end;
$$;

revoke all on function public.save_room_with_hours(
  uuid, text, text, public.jenis_ruang, integer, text, boolean, jsonb
) from public, anon, authenticated;
grant execute on function public.save_room_with_hours(
  uuid, text, text, public.jenis_ruang, integer, text, boolean, jsonb
) to authenticated;

drop function public.get_room_availability(date, time, time);

create function public.get_room_availability(
  p_tanggal date,
  p_jam_mulai time,
  p_jam_selesai time
)
returns table (
  id uuid,
  nama text,
  kampus text,
  jenis public.jenis_ruang,
  kapasitas integer,
  lokasi text,
  dalam_jam_operasional boolean,
  sudah_dipesan boolean
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Silakan masuk untuk memeriksa ketersediaan ruang';
  end if;

  if p_tanggal is null
    or p_jam_mulai is null
    or p_jam_selesai is null
    or p_jam_selesai <= p_jam_mulai then
    raise exception 'Tanggal dan rentang jam harus valid';
  end if;

  return query
  select
    r.id,
    r.nama,
    r.kampus,
    r.jenis,
    r.kapasitas,
    r.lokasi,
    exists (
      select 1
      from public.ruang_jam_operasional j
      where j.ruang_id = r.id
        and j.hari = extract(dow from p_tanggal)::smallint
        and p_jam_mulai >= j.jam_buka
        and p_jam_selesai <= j.jam_tutup
    ) as dalam_jam_operasional,
    exists (
      select 1
      from public.peminjaman p
      where p.ruang_id = r.id
        and p.tanggal = p_tanggal
        and p.status = 'disetujui'
        and p.jam_mulai < p_jam_selesai
        and p.jam_selesai > p_jam_mulai
    ) as sudah_dipesan
  from public.ruang r
  where r.aktif
  order by r.kampus, r.nama;
end;
$$;

revoke all on function public.get_room_availability(date, time, time)
  from public, anon, authenticated;
grant execute on function public.get_room_availability(date, time, time)
  to authenticated;
