-- =============================================================================
-- StageSync Pro v15.0 Pro Edition — Схема Supabase Free ($0)
-- Запустите целиком в: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- Безопасно запускать повторно поверх v1/v2/v14 (IF NOT EXISTS + мягкая миграция).
-- =============================================================================

create table if not exists public.rooms (
  code text primary key,
  title text not null default 'Новое мероприятие',
  room_pin text not null,
  current_line_id integer not null default 0,
  control_mode text not null default 'AI_AUTO'
    check (control_mode in ('AI_AUTO', 'MANUAL_LOCK', 'PAUSED')),
  session_mode text not null default 'REHEARSAL'
    check (session_mode in ('TEST', 'REHEARSAL', 'SHOW')),
  state_version bigint not null default 1,
  master_epoch integer not null default 1,
  ai_cooldown_until bigint not null default 0,
  block_started_at bigint not null default 0,
  active_suggestion jsonb,
  ai_status text default 'idle',
  -- Аренда единственного активного слушателя ИИ (защита от Split-Brain)
  listener_id text default '',
  listener_name text default '',
  listener_lease_until bigint not null default 0,
  -- Лёгкие метаданные шоу (тяжёлый сценарий вынесен в public.room_scripts!)
  skipped_lines jsonb not null default '[]'::jsonb,
  script_json jsonb not null default '[]'::jsonb,
  fired_cues jsonb not null default '[]'::jsonb,
  acked_cues jsonb not null default '[]'::jsonb,
  standby_ready jsonb not null default '[]'::jsonb,
  updated_by text default 'system',
  updated_at timestamptz not null default now(),
  constraint rooms_pin_min_len check (length(trim(room_pin)) >= 4)
);

-- Мягкая миграция существующих таблиц на v15.0
alter table public.rooms add column if not exists listener_id text default '';
alter table public.rooms add column if not exists listener_name text default '';
alter table public.rooms add column if not exists listener_lease_until bigint not null default 0;
alter table public.rooms add column if not exists skipped_lines jsonb not null default '[]'::jsonb;
alter table public.rooms add column if not exists standby_ready jsonb not null default '[]'::jsonb;
alter table public.rooms add column if not exists session_mode text not null default 'REHEARSAL';
alter table public.rooms add column if not exists master_epoch integer not null default 1;

-- Запрещаем пустой room_pin в существующих строках и добавляем constraint
do $$
begin
  update public.rooms
    set room_pin = lpad((floor(random() * 900000 + 100000))::int::text, 6, '0')
    where room_pin is null or length(trim(room_pin)) < 4;

  if not exists (
    select 1 from pg_constraint
    where conname = 'rooms_pin_min_len' and conrelid = 'public.rooms'::regclass
  ) then
    alter table public.rooms
      add constraint rooms_pin_min_len check (length(trim(room_pin)) >= 4);
  end if;
end $$;

-- Отдельная таблица для тяжёлого сценария (НЕ включена в supabase_realtime!)
create table if not exists public.room_scripts (
  room_code text primary key references public.rooms(code) on delete cascade,
  schema_version integer not null default 15,
  title text not null default '',
  script_json jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_rooms_updated_at on public.rooms;
create trigger trg_rooms_updated_at
before update on public.rooms
for each row execute function public.touch_updated_at();

drop trigger if exists trg_room_scripts_updated_at on public.room_scripts;
create trigger trg_room_scripts_updated_at
before update on public.room_scripts
for each row execute function public.touch_updated_at();

-- Переносим уже существующие script_json в room_scripts и очищаем из Realtime-таблицы при желании
insert into public.room_scripts (room_code, schema_version, title, script_json)
select code, 15, title, script_json
from public.rooms
where script_json is not null and jsonb_array_length(script_json) > 0
on conflict (room_code) do nothing;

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

-- Приватный бакет рации: доступ исключительно по временным Signed URLs
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'walkie-audio',
  'walkie-audio',
  false,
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
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- =============================================================================
-- Строгие RLS-политики: пустой room_pin ЗАПРЕЩЁН везде
-- =============================================================================

create or replace function public.req_room_pin()
returns text as $$
  select coalesce(
    trim((nullif(current_setting('request.headers', true), '')::jsonb ->> 'x-room-pin')),
    ''
  );
$$ language sql stable;

alter table public.rooms enable row level security;
alter table public.room_scripts enable row level security;
alter table public.messages enable row level security;

-- public.rooms
drop policy if exists "stagesync_rooms_all" on public.rooms;
drop policy if exists "stagesync_rooms_select" on public.rooms;
drop policy if exists "stagesync_rooms_insert" on public.rooms;
drop policy if exists "stagesync_rooms_update" on public.rooms;

create policy "stagesync_rooms_select"
  on public.rooms for select
  using (length(trim(room_pin)) >= 4 and room_pin = public.req_room_pin());

create policy "stagesync_rooms_insert"
  on public.rooms for insert
  with check (length(trim(room_pin)) >= 4 and room_pin = public.req_room_pin());

create policy "stagesync_rooms_update"
  on public.rooms for update
  using (length(trim(room_pin)) >= 4 and room_pin = public.req_room_pin())
  with check (length(trim(room_pin)) >= 4 and room_pin = public.req_room_pin());

-- public.room_scripts (не в Realtime)
drop policy if exists "stagesync_scripts_select" on public.room_scripts;
drop policy if exists "stagesync_scripts_insert" on public.room_scripts;
drop policy if exists "stagesync_scripts_update" on public.room_scripts;

create policy "stagesync_scripts_select"
  on public.room_scripts for select
  using (
    exists (
      select 1 from public.rooms r
      where r.code = room_code
        and length(trim(r.room_pin)) >= 4
        and r.room_pin = public.req_room_pin()
    )
  );

create policy "stagesync_scripts_insert"
  on public.room_scripts for insert
  with check (
    exists (
      select 1 from public.rooms r
      where r.code = room_code
        and length(trim(r.room_pin)) >= 4
        and r.room_pin = public.req_room_pin()
    )
  );

create policy "stagesync_scripts_update"
  on public.room_scripts for update
  using (
    exists (
      select 1 from public.rooms r
      where r.code = room_code
        and length(trim(r.room_pin)) >= 4
        and r.room_pin = public.req_room_pin()
    )
  )
  with check (
    exists (
      select 1 from public.rooms r
      where r.code = room_code
        and length(trim(r.room_pin)) >= 4
        and r.room_pin = public.req_room_pin()
    )
  );

-- public.messages
drop policy if exists "stagesync_messages_all" on public.messages;
drop policy if exists "stagesync_messages_select" on public.messages;
drop policy if exists "stagesync_messages_insert" on public.messages;

create policy "stagesync_messages_select"
  on public.messages for select
  using (
    exists (
      select 1 from public.rooms r
      where r.code = room_code
        and length(trim(r.room_pin)) >= 4
        and r.room_pin = public.req_room_pin()
    )
  );

create policy "stagesync_messages_insert"
  on public.messages for insert
  with check (
    exists (
      select 1 from public.rooms r
      where r.code = room_code
        and length(trim(r.room_pin)) >= 4
        and r.room_pin = public.req_room_pin()
    )
  );

-- storage.objects: только участники комнаты с валидным x-room-pin
drop policy if exists "stagesync_audio_read" on storage.objects;
create policy "stagesync_audio_read"
  on storage.objects for select
  using (
    bucket_id = 'walkie-audio'
    and exists (
      select 1 from public.rooms r
      where r.code = (storage.foldername(name))[1]
        and length(trim(r.room_pin)) >= 4
        and r.room_pin = public.req_room_pin()
    )
  );

drop policy if exists "stagesync_audio_insert" on storage.objects;
create policy "stagesync_audio_insert"
  on storage.objects for insert
  with check (
    bucket_id = 'walkie-audio'
    and exists (
      select 1 from public.rooms r
      where r.code = (storage.foldername(name))[1]
        and length(trim(r.room_pin)) >= 4
        and r.room_pin = public.req_room_pin()
    )
  );

drop policy if exists "stagesync_audio_delete" on storage.objects;

-- =============================================================================
-- Атомарное переключение меток ACK (GO) и STANDBY_READY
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
    and length(trim(room_pin)) >= 4
    and room_pin = public.req_room_pin()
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
$$ language plpgsql security definer set search_path = public, pg_temp;

-- Очистка старых сообщений и возврат путей для удаления через Storage API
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
$$ language plpgsql security definer set search_path = public, pg_temp;

revoke execute on function public.pop_expired_walkie_paths() from public, anon, authenticated;
grant execute on function public.pop_expired_walkie_paths() to service_role;
