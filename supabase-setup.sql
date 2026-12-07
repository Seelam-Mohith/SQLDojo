-- Run in the Supabase SQL Editor for this project.
create table if not exists public.page_notes (
  user_id uuid not null references auth.users(id) on delete cascade,
  page_id text not null,
  content text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, page_id)
);

alter table public.page_notes enable row level security;
revoke all on public.page_notes from anon;
grant select, insert, update, delete on public.page_notes to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public'
      and tablename = 'page_notes' and policyname = 'Users manage their own notes'
  ) then
    create policy "Users manage their own notes" on public.page_notes
      for all to authenticated
      using ((select auth.uid()) = user_id)
      with check ((select auth.uid()) = user_id);
  end if;
end $$;
