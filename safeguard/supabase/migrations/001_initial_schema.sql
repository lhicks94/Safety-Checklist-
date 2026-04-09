-- =============================================
-- SafeGuard Database Schema
-- Run this in your Supabase SQL editor
-- =============================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- =============================================
-- PROFILES (extends Supabase auth.users)
-- =============================================
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text not null,
  email text not null,
  role text not null default 'user' check (role in ('admin', 'user')),
  status text not null default 'active' check (status in ('active', 'invited')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view all profiles" on public.profiles
  for select using (auth.role() = 'authenticated');

create policy "Admins can insert profiles" on public.profiles
  for insert with check (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

create policy "Admins can update any profile" on public.profiles
  for update using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

create policy "Admins can delete profiles" on public.profiles
  for delete using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- Allow users to update their own profile
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- =============================================
-- SAFETY ISSUES
-- =============================================
create table public.safety_issues (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  location text not null,
  severity text not null check (severity in ('Low', 'Medium', 'High')),
  status text not null default 'Open' check (status in ('Open', 'In Progress', 'Closed')),
  assignee_id uuid references public.profiles(id),
  assignee_name text,
  reported_by uuid references public.profiles(id),
  photos text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.safety_issues enable row level security;

create policy "Authenticated users can view issues" on public.safety_issues
  for select using (auth.role() = 'authenticated');

create policy "Authenticated users can insert issues" on public.safety_issues
  for insert with check (auth.role() = 'authenticated');

create policy "Authenticated users can update issues" on public.safety_issues
  for update using (auth.role() = 'authenticated');

-- =============================================
-- ISSUE COMMENTS
-- =============================================
create table public.issue_comments (
  id uuid default uuid_generate_v4() primary key,
  issue_id uuid references public.safety_issues(id) on delete cascade,
  author_id uuid references public.profiles(id),
  author_name text,
  content text not null,
  created_at timestamptz default now()
);

alter table public.issue_comments enable row level security;

create policy "Authenticated users can view comments" on public.issue_comments
  for select using (auth.role() = 'authenticated');

create policy "Authenticated users can insert comments" on public.issue_comments
  for insert with check (auth.role() = 'authenticated');

-- =============================================
-- CHECKLIST SUBMISSIONS
-- =============================================
create table public.checklist_submissions (
  id uuid default uuid_generate_v4() primary key,
  checklist_type text not null,
  title text not null,
  submitted_by uuid references public.profiles(id),
  submitter_name text,
  form_data jsonb not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'submitted')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.checklist_submissions enable row level security;

create policy "Authenticated users can view submissions" on public.checklist_submissions
  for select using (auth.role() = 'authenticated');

create policy "Authenticated users can insert submissions" on public.checklist_submissions
  for insert with check (auth.role() = 'authenticated');

create policy "Users can update own submissions, admins can update all" on public.checklist_submissions
  for update using (
    auth.uid() = submitted_by or
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- =============================================
-- STORAGE BUCKET FOR PHOTOS
-- =============================================
insert into storage.buckets (id, name, public) values ('issue-photos', 'issue-photos', true);

create policy "Authenticated users can upload photos" on storage.objects
  for insert with check (bucket_id = 'issue-photos' and auth.role() = 'authenticated');

create policy "Photos are publicly readable" on storage.objects
  for select using (bucket_id = 'issue-photos');

-- =============================================
-- FUNCTION: handle new user signup
-- =============================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, role, status)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'user'),
    'active'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- =============================================
-- FUNCTION: updated_at trigger
-- =============================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at_profiles before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create trigger set_updated_at_issues before update on public.safety_issues
  for each row execute procedure public.handle_updated_at();

create trigger set_updated_at_submissions before update on public.checklist_submissions
  for each row execute procedure public.handle_updated_at();
