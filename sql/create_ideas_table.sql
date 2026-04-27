create extension if not exists pgcrypto;

create table if not exists public.ideas (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null,
  votes integer not null default 0,
  created_at timestamp not null default now()
);

create or replace function public.increment_idea_votes(idea_id uuid)
returns setof public.ideas
language sql
security definer
as $$
  update public.ideas
  set votes = votes + 1
  where id = idea_id
  returning *;
$$;
