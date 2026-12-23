create extension if not exists btree_gist with schema extensions;

do $$ begin
  create type public.app_role as enum ('mahasiswa', 'admin');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type public.jenis_ruang as enum ('kelas', 'lab', 'aula');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type public.status_peminjaman as enum (
    'menunggu',
    'disetujui',
    'ditolak',
    'dibatalkan'
  );
exception
  when duplicate_object then null;
end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nama text not null check (length(trim(nama)) > 0),
  role public.app_role not null default 'mahasiswa'
);

create table if not exists public.ruang (
  id uuid primary key default gen_random_uuid(),
  nama text not null check (length(trim(nama)) > 0),
  jenis public.jenis_ruang not null,
  kapasitas integer not null check (kapasitas > 0),
  lokasi text not null check (length(trim(lokasi)) > 0),
  aktif boolean not null default true
);

create table if not exists public.peminjaman (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  ruang_id uuid not null references public.ruang (id),
  tanggal date not null,
  jam_mulai time not null,
  jam_selesai time not null,
  keperluan text not null check (length(trim(keperluan)) > 0),
  jumlah_peserta integer not null check (jumlah_peserta > 0),
  status public.status_peminjaman not null default 'menunggu',
  catatan_admin text,
  created_at timestamptz not null default now(),
  constraint peminjaman_jam_valid check (jam_selesai > jam_mulai),
  constraint peminjaman_tidak_bentrok
    exclude using gist (
      ruang_id with =,
      tsrange(tanggal + jam_mulai, tanggal + jam_selesai, '[)') with &&
    )
    where (status = 'disetujui')
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, nama)
  values (
    new.id,
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'nama'), ''),
      nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
      'Mahasiswa'
    )
  );
  return new;
end;
$$;

revoke all on function public.create_profile_for_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
  after insert on auth.users
  for each row execute procedure public.create_profile_for_new_user();

create or replace function public.validate_peminjaman()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  room_capacity integer;
  room_active boolean;
begin
  if tg_op = 'INSERT' then
    select kapasitas, aktif
    into room_capacity, room_active
    from public.ruang
    where id = new.ruang_id;

    if not found or not room_active then
      raise exception 'Ruang tidak ditemukan atau sedang tidak aktif';
    end if;

    if new.jumlah_peserta > room_capacity then
      raise exception 'Jumlah peserta melebihi kapasitas ruang';
    end if;
  else
    if new.user_id is distinct from old.user_id
      or new.ruang_id is distinct from old.ruang_id
      or new.tanggal is distinct from old.tanggal
      or new.jam_mulai is distinct from old.jam_mulai
      or new.jam_selesai is distinct from old.jam_selesai
      or new.keperluan is distinct from old.keperluan
      or new.jumlah_peserta is distinct from old.jumlah_peserta
      or new.created_at is distinct from old.created_at then
      raise exception 'Data peminjaman tidak dapat diubah setelah diajukan';
    end if;

    if (select auth.uid()) = old.user_id then
      if old.status <> 'menunggu'
        or new.status <> 'dibatalkan'
        or new.catatan_admin is distinct from old.catatan_admin then
        raise exception 'Mahasiswa hanya dapat membatalkan pengajuan yang menunggu';
      end if;
    elsif public.is_admin() then
      if old.status <> 'menunggu'
        or new.status not in ('disetujui', 'ditolak') then
        raise exception 'Admin hanya dapat memproses pengajuan yang menunggu';
      end if;
    else
      raise exception 'Tidak memiliki izin untuk mengubah pengajuan ini';
    end if;
  end if;

  return new;
end;
$$;

revoke all on function public.validate_peminjaman() from public, anon, authenticated;

drop trigger if exists validate_peminjaman_before_write on public.peminjaman;
create trigger validate_peminjaman_before_write
  before insert or update on public.peminjaman
  for each row execute procedure public.validate_peminjaman();

alter table public.profiles enable row level security;
alter table public.ruang enable row level security;
alter table public.peminjaman enable row level security;

drop policy if exists profiles_read_self_or_admin on public.profiles;
create policy profiles_read_self_or_admin
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists profiles_update_name on public.profiles;
create policy profiles_update_name
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

drop policy if exists ruang_read_active_or_admin on public.ruang;
create policy ruang_read_active_or_admin
  on public.ruang for select to authenticated
  using (aktif or (select public.is_admin()));

drop policy if exists peminjaman_read_owner_or_admin on public.peminjaman;
create policy peminjaman_read_owner_or_admin
  on public.peminjaman for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists peminjaman_create_self on public.peminjaman;
create policy peminjaman_create_self
  on public.peminjaman for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and status = 'menunggu'
    and catatan_admin is null
  );

drop policy if exists peminjaman_update_owner_or_admin on public.peminjaman;
create policy peminjaman_update_owner_or_admin
  on public.peminjaman for update to authenticated
  using (
    (user_id = (select auth.uid()) and status = 'menunggu')
    or (select public.is_admin())
  )
  with check (
    (
      user_id = (select auth.uid())
      and status = 'dibatalkan'
      and catatan_admin is null
    )
    or (select public.is_admin())
  );

revoke all on public.profiles, public.ruang, public.peminjaman from public, anon, authenticated;
grant usage on schema public to authenticated;
grant select on public.profiles, public.ruang, public.peminjaman to authenticated;
grant update (nama) on public.profiles to authenticated;
grant insert on public.peminjaman to authenticated;
grant update (status, catatan_admin) on public.peminjaman to authenticated;
