-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Workers Table
create table public.workers (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  age integer not null,
  workplace text not null,
  phone text,
  avatar text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Scans Table
create table public.scans (
  id uuid default uuid_generate_v4() primary key,
  worker_id uuid references public.workers(id) on delete cascade,
  scan_type text check (scan_type in ('face', 'voice')),
  risk_level text check (risk_level in ('LOW', 'MODERATE', 'HIGH')),
  risk_score integer not null,
  risk_type text, -- e.g., 'Physical', 'Mental'
  conditions text[], -- array of detected condition strings
  timestamp timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Alerts Table
create table public.alerts (
  id uuid default uuid_generate_v4() primary key,
  worker_id uuid references public.workers(id) on delete cascade,
  alert_message text not null,
  risk_level text check (risk_level in ('LOW', 'MODERATE', 'HIGH')),
  sent_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Attendance Table
create table public.attendance (
  id uuid default uuid_generate_v4() primary key,
  worker_id uuid references public.workers(id) on delete cascade,
  date date not null,
  present boolean default false,
  scan_done boolean default false,
  unique(worker_id, date)
);

-- Set up Row Level Security (RLS)
alter table public.workers enable row level security;
alter table public.scans enable row level security;
alter table public.alerts enable row level security;
alter table public.attendance enable row level security;

-- Create policies (Allow all for hackathon MVP)
create policy "Enable read/write for all users" on public.workers for all using (true) with check (true);
create policy "Enable read/write for all users" on public.scans for all using (true) with check (true);
create policy "Enable read/write for all users" on public.alerts for all using (true) with check (true);
create policy "Enable read/write for all users" on public.attendance for all using (true) with check (true);
