-- TWEED community board ("Pano") storage. Run this in TWEED's OWN dedicated Supabase project
-- (Project → SQL Editor). Never apply it to another project's database.
-- anon role can only SELECT and INSERT here; no UPDATE/DELETE policies exist.

create table if not exists public.tweed_notes (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'İsimsiz',
  body text not null,
  created_at timestamptz not null default now(),
  constraint tweed_notes_body_len check (
    char_length(btrim(body)) between 2 and 240
    and body !~* '(https?://|www\.)'
  ),
  constraint tweed_notes_name_len check (char_length(btrim(name)) between 1 and 40)
);

alter table public.tweed_notes enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert on table public.tweed_notes to anon, authenticated;

drop policy if exists "tweed_notes_read" on public.tweed_notes;
create policy "tweed_notes_read" on public.tweed_notes
  for select to anon, authenticated using (true);

drop policy if exists "tweed_notes_insert" on public.tweed_notes;
create policy "tweed_notes_insert" on public.tweed_notes
  for insert to anon, authenticated
  with check (
    char_length(btrim(body)) between 2 and 240
    and body !~* '(https?://|www\.)'
    and char_length(btrim(name)) between 1 and 40
  );

-- Global flood guard: at most 12 notes per rolling minute across all clients.
create or replace function public.tweed_notes_throttle() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.tweed_notes where created_at > now() - interval '60 seconds') >= 12 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;
  return new;
end $$;

drop trigger if exists tweed_notes_throttle on public.tweed_notes;
create trigger tweed_notes_throttle
  before insert on public.tweed_notes
  for each row execute function public.tweed_notes_throttle();

revoke all on function public.tweed_notes_throttle() from public, anon, authenticated;

notify pgrst, 'reload schema';

-- Moderation: delete unwanted rows from the Supabase table editor (service role), e.g.
--   delete from public.tweed_notes where id = '...';
