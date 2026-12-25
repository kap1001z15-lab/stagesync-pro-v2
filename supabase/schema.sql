-- =============================================================================
-- StageSync Pro v2.1 — Схема Supabase Free ($0, без банковской карты)
-- Запустите целиком в: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- Безопасно запускать повторно поверх v1 и v2 (IF NOT EXISTS + ALTER).
-- =============================================================================

create table if not exists public.rooms (
  code text primary key,
  title text not null default 'Новое мероприятие',
  room_pin text not null default '',
  current_line_id integer not null default 0,
  control_mode text not null default 'AI_AUTO'
    check (control_mode in ('AI_AUTO', 'MANUAL_LOCK', 'PAUSED')),
  state_version bigint not null default 1,
  ai_cooldown_until bigint not null default 0,
  block_started_at bigint not null default 0,
  active_suggestion jsonb,
  ai_status text default 'idle',
  -- v2: Аренда единственного активного слушателя ИИ (защита от Split-Brain)
  listener_id text default '',
  listener_name text default '',
  listener_lease_until bigint not null default 0,
  -- v2 / v2.1: Пропущенные блоки, сценарий, метки GO/ACK и STANDBY-готовность
  skipped_lines jsonb not null default '[]'::jsonb,
  script_json jsonb not null default '[]'::jsonb,
  fired_cues jsonb not null default '[]'::jsonb,
  acked_cues jsonb not null default '[]'::jsonb,
  standby_ready jsonb not null default '[]'::jsonb,
  updated_by text default 'system',
  updated_at timestamptz not null default now()
);

-- Мягкая миграция с v1/v2 на v2.1
alter table public.rooms add column if not exists listener_id text default '';
alter table public.rooms add column if not exists listener_name text default '';
alter table public.rooms add column if not exists listener_lease_until bigint not null default 0;
alter table public.rooms add column if not exists skipped_lines jsonb not null default '[]'::jsonb;
alter table public.rooms add column if not exists room_pin text not null default '';
alter table public.rooms add column if not exists standby_ready jsonb not null default '[]'::jsonb;

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  room_code text not null references public.rooms(code) on delete cascade,
  sender_name text not null default 'Участник',
  sender_role text not null default 'ALL',
  target_role text not null default 'ALL',
  priority text not null default 'NORMAL' check (priority in ('NORMAL', 'URGENT')),
  kind text not null default 'TEXT' check (kind in ('TEXT', 'VOICE', 'SYSTEM')),
  text_content text not null default '',
  audio_path text,
  audio_url text,
  audio_mime text,
  duration_ms integer default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_messages_room_created
  on public.messages (room_code, created_at desc);

create or replace function public.touch_rooms_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_rooms_updated_at on public.rooms;
create trigger trg_rooms_updated_at
before update on public.rooms
for each row execute function public.touch_rooms_updated_at();

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'rooms'
  ) then
    alter publication supabase_realtime add table public.rooms;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'messages'
  ) then
    alter publication supabase_realtime add table public.messages;
  end if;
end $$;

-- Бакет рации с расширенным списком MIME (Chrome/Android, Safari/iOS, Firefox)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'walkie-audio',
  'walkie-audio',
  true,
  5242880,
  array[
    'audio/webm',
    'audio/webm;codecs=opus',
    'audio/mp4',
    'audio/mp4;codecs=mp4a.40.2',
    'audio/aac',
    'audio/x-m4a',
    'audio/ogg',
    'audio/ogg;codecs=opus',
    'audio/mpeg',
    'audio/wav'
  ]
)
on conflict (id) do update set
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- =============================================================================
-- RLS-политики с защитой по заголовку x-room-pin (без платной авторизации)
-- =============================================================================

create or replace function public.req_room_pin()
returns text as $$
  select coalesce(
    (nullif(current_setting('request.headers', true), '')::jsonb ->> 'x-room-pin'),
    ''
  );
$$ language sql stable;

alter table public.rooms enable row level security;
alter table public.messages enable row level security;

drop policy if exists "stagesync_rooms_all" on public.rooms;
drop policy if exists "stagesync_rooms_select" on public.rooms;
drop policy if exists "stagesync_rooms_insert" on public.rooms;
drop policy if exists "stagesync_rooms_update" on public.rooms;

create policy "stagesync_rooms_select"
  on public.rooms for select
  using (room_pin = '' or room_pin = public.req_room_pin());

create policy "stagesync_rooms_insert"
  on public.rooms for insert
  with check (true);

create policy "stagesync_rooms_update"
  on public.rooms for update
  using (room_pin = '' or room_pin = public.req_room_pin())
  with check (room_pin = '' or room_pin = public.req_room_pin());
-- DELETE для anon полностью запрещён

drop policy if exists "stagesync_messages_all" on public.messages;
drop policy if exists "stagesync_messages_select" on public.messages;
drop policy if exists "stagesync_messages_insert" on public.messages;

create policy "stagesync_messages_select"
  on public.messages for select
  using (
    exists (
      select 1 from public.rooms r
      where r.code = room_code
        and (r.room_pin = '' or r.room_pin = public.req_room_pin())
    )
  );

create policy "stagesync_messages_insert"
  on public.messages for insert
  with check (
    exists (
      select 1 from public.rooms r
      where r.code = room_code
        and (r.room_pin = '' or r.room_pin = public.req_room_pin())
    )
  );
-- DELETE для anon полностью запрещён

drop policy if exists "stagesync_audio_read" on storage.objects;
create policy "stagesync_audio_read"
  on storage.objects for select
  using (bucket_id = 'walkie-audio');

drop policy if exists "stagesync_audio_insert" on storage.objects;
create policy "stagesync_audio_insert"
  on storage.objects for insert
  with check (bucket_id = 'walkie-audio');

-- Удаляем старую небезопасную политику DELETE на storage.objects
drop policy if exists "stagesync_audio_delete" on storage.objects;

-- =============================================================================
-- Атомарное переключение меток ACK (GO) и STANDBY_READY (чтобы цеха не затирали друг друга)
-- =============================================================================

create or replace function public.toggle_room_cue_flag(
  p_code text,
  p_kind text,
  p_key text,
  p_active boolean
)
returns jsonb as $$
declare
  v_row public.rooms%rowtype;
  v_arr jsonb;
  v_next jsonb;
begin
  select * into v_row
  from public.rooms
  where code = p_code
    and (room_pin = '' or room_pin = public.req_room_pin())
  for update;

  if not found then
    raise exception 'Room not found or invalid PIN';
  end if;

  v_arr := case when p_kind = 'STANDBY' then coalesce(v_row.standby_ready, '[]'::jsonb)
                else coalesce(v_row.acked_cues, '[]'::jsonb) end;

  if p_active then
    if not (v_arr @> to_jsonb(p_key)) then
      v_next := v_arr || to_jsonb(p_key);
    else
      v_next := v_arr;
    end if;
  else
    select coalesce(jsonb_agg(elem), '[]'::jsonb) into v_next
    from jsonb_array_elements(v_arr) as elem
    where elem <> to_jsonb(p_key);
  end if;

  if p_kind = 'STANDBY' then
    update public.rooms
    set standby_ready = v_next,
        state_version = state_version + 1
    where code = p_code
    returning * into v_row;
  else
    update public.rooms
    set acked_cues = v_next,
        state_version = state_version + 1
    where code = p_code
    returning * into v_row;
  end if;

  return jsonb_build_object(
    'state_version', v_row.state_version,
    'acked_cues', v_row.acked_cues,
    'standby_ready', v_row.standby_ready
  );
end;
$$ language plpgsql security definer;

-- =============================================================================
-- Очистка старых сообщений и возврат путей для удаления через Storage API
-- (Прямой DELETE FROM storage.objects в Supabase запрещён триггером!)
-- =============================================================================

drop function if exists public.cleanup_old_walkie_data();

create or replace function public.pop_expired_walkie_paths()
returns text[] as $$
declare
  paths text[];
begin
  with del as (
    delete from public.messages
    where created_at < now() - interval '24 hours'
    returning audio_path
  )
  select coalesce(array_agg(audio_path) filter (where audio_path is not null and audio_path <> ''), '{}')
  into paths
  from del;

  return paths;
end;
$$ language plpgsql security definer;

revoke execute on function public.pop_expired_walkie_paths() from public, anon, authenticated;
grant execute on function public.pop_expired_walkie_paths() to service_role;
