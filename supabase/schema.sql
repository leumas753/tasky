-- Run this in your Supabase SQL editor

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  priority text check (priority in ('urgent', 'high', 'medium', 'low')),
  ai_priority_score integer check (ai_priority_score between 1 and 100),
  ai_reasoning text,
  due_date date,
  completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table tasks enable row level security;

create policy "Allow all" on tasks
  for all using (true) with check (true);

create index if not exists tasks_score_idx on tasks (ai_priority_score desc nulls last);
create index if not exists tasks_created_idx on tasks (created_at desc);
