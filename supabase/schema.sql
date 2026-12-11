-- ECHO Database Schema & Row-Level Security Policies for Supabase
-- Safe, non-destructive, idempotent setup script (contains no DROP statements).
-- Run this in your Supabase Dashboard -> SQL Editor.

create extension if not exists "pgcrypto";

-- 1. Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Explorer',
  email text not null default '',
  pronouns text,
  personal_intention text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- 2. User Preferences
create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  mood text not null default 'dreamy' check (mood in ('dreamy', 'mystical')),
  reduced_motion boolean not null default false,
  show_optional_prompts boolean not null default true,
  ai_enabled boolean not null default false,
  ai_allow_gentle_prompts boolean not null default false,
  ai_allow_pattern_summaries boolean not null default false,
  ai_show_fact_vs_suggestion_badge boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.user_preferences enable row level security;

-- Auto-provision profile & preferences on signup
create or replace function public.handle_new_echo_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name, email)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'display_name',
      new.raw_user_meta_data->>'full_name',
      split_part(coalesce(new.email, 'explorer'), '@', 1)
    ),
    coalesce(new.email, '')
  )
  on conflict (id) do nothing;

  insert into public.user_preferences (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$ language plpgsql security definer;

do $$
begin
  if not exists (
    select 1 from pg_trigger where tgname = 'on_auth_user_created_echo'
  ) then
    create trigger on_auth_user_created_echo
      after insert on auth.users
      for each row execute procedure public.handle_new_echo_user();
  end if;
end $$;

-- 3. Personal States
create table if not exists public.personal_states (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  words text[] not null default '{}',
  sensory_texture text,
  energy_pace text,
  clarity_sense text,
  context_tags text[] not null default '{}',
  note text,
  created_at timestamptz not null default now()
);
alter table public.personal_states enable row level security;

-- 4. Emotional Weather
create table if not exists public.emotional_weather (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  date date not null default current_date,
  weather text not null,
  temperature_note text,
  caption text,
  context_tags text[] not null default '{}',
  created_at timestamptz not null default now()
);
alter table public.emotional_weather enable row level security;

-- 5. Reflections
create table if not exists public.reflections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text,
  body text not null,
  prompt_used text,
  context_tags text[] not null default '{}',
  state_words text[] not null default '{}',
  is_private_locked boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);
alter table public.reflections enable row level security;

-- 6. Uncertainties
create table if not exists public.uncertainties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question text not null,
  what_feels_unfinished text,
  status text not null default 'sitting-with-it',
  context_tags text[] not null default '{}',
  revisit_note text,
  created_at timestamptz not null default now()
);
alter table public.uncertainties enable row level security;

-- 7. Voice Notes (supports cross-device Supabase Storage paths)
create table if not exists public.voice_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  duration_seconds integer not null default 0,
  audio_path text,
  audio_data_url text,
  waveform_bars integer[] not null default '{}',
  personal_summary text,
  context_tags text[] not null default '{}',
  created_at timestamptz not null default now()
);
alter table public.voice_notes enable row level security;

-- 8. Personal Patterns
create table if not exists public.personal_patterns (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  observation text not null,
  context_tags text[] not null default '{}',
  linked_words text[] not null default '{}',
  confidence text not null default 'just-a-hunch',
  personal_caveat text,
  created_at timestamptz not null default now()
);
alter table public.personal_patterns enable row level security;

-- 9. Expectation Experiments
create table if not exists public.expectation_experiments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  situation text not null,
  expected_feeling_or_outcome text not null,
  actual_experience text,
  surprise_or_nuance text,
  status text not null default 'before',
  context_tags text[] not null default '{}',
  created_at timestamptz not null default now()
);
alter table public.expectation_experiments enable row level security;

-- 10. Tiny Change Experiments & Check-ins
create table if not exists public.tiny_change_experiments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  curiosity_question text,
  rhythm_label text not null default 'At my own pace',
  archived boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.tiny_change_experiments enable row level security;

create table if not exists public.tiny_change_check_ins (
  id uuid primary key default gen_random_uuid(),
  experiment_id uuid not null references public.tiny_change_experiments(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  date date not null default current_date,
  kind text not null,
  note text,
  created_at timestamptz not null default now()
);
alter table public.tiny_change_check_ins enable row level security;

-- 11. Time Capsules
create table if not exists public.time_capsules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  unlock_date date not null,
  title text not null,
  letter text not null,
  present_words text[] not null default '{}',
  opened_at timestamptz,
  reflection_after_opening text,
  created_at timestamptz not null default now()
);
alter table public.time_capsules enable row level security;

-- 12. Idempotent RLS Policies
do $$
begin
  if not exists (select 1 from pg_policies where tablename = 'profiles' and policyname = 'Users can view own profile') then
    create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'profiles' and policyname = 'Users can insert own profile') then
    create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'profiles' and policyname = 'Users can update own profile') then
    create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
  end if;

  if not exists (select 1 from pg_policies where tablename = 'user_preferences' and policyname = 'Users manage own preferences') then
    create policy "Users manage own preferences" on public.user_preferences for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'personal_states' and policyname = 'Users manage own personal states') then
    create policy "Users manage own personal states" on public.personal_states for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'emotional_weather' and policyname = 'Users manage own emotional weather') then
    create policy "Users manage own emotional weather" on public.emotional_weather for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'reflections' and policyname = 'Users manage own reflections') then
    create policy "Users manage own reflections" on public.reflections for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'uncertainties' and policyname = 'Users manage own uncertainties') then
    create policy "Users manage own uncertainties" on public.uncertainties for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'voice_notes' and policyname = 'Users manage own voice notes') then
    create policy "Users manage own voice notes" on public.voice_notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'personal_patterns' and policyname = 'Users manage own patterns') then
    create policy "Users manage own patterns" on public.personal_patterns for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'expectation_experiments' and policyname = 'Users manage own expectations') then
    create policy "Users manage own expectations" on public.expectation_experiments for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'tiny_change_experiments' and policyname = 'Users manage own tiny changes') then
    create policy "Users manage own tiny changes" on public.tiny_change_experiments for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'tiny_change_check_ins' and policyname = 'Users manage own tiny change check-ins') then
    create policy "Users manage own tiny change check-ins" on public.tiny_change_check_ins for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'time_capsules' and policyname = 'Users manage own time capsules') then
    create policy "Users manage own time capsules" on public.time_capsules for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
  end if;
end $$;

-- 13. Private Storage Bucket for Cross-Device Voice Notes
insert into storage.buckets (id, name, public)
values ('voice-notes', 'voice-notes', false)
on conflict (id) do nothing;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'Users upload own voice notes') then
    create policy "Users upload own voice notes"
      on storage.objects for insert to authenticated
      with check (bucket_id = 'voice-notes' and (storage.foldername(name))[1] = auth.uid()::text);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'Users read own voice notes') then
    create policy "Users read own voice notes"
      on storage.objects for select to authenticated
      using (bucket_id = 'voice-notes' and (storage.foldername(name))[1] = auth.uid()::text);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'Users delete own voice notes') then
    create policy "Users delete own voice notes"
      on storage.objects for delete to authenticated
      using (bucket_id = 'voice-notes' and (storage.foldername(name))[1] = auth.uid()::text);
  end if;
end $$;
