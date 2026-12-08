create table public.creators (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  handle text not null,
  city text,
  whatsapp text not null,
  email text not null,
  niches text[] not null,
  styles text[] not null,
  platforms text[] not null,
  price_per_video integer not null,
  turnaround text not null,
  sample_video_url text not null,
  bio text not null default '',
  photo_url text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

create table public.brand_requests (
  id uuid primary key default gen_random_uuid(),
  brand_name text not null,
  contact text not null,
  product_description text not null,
  niche text not null,
  styles text[] not null,
  platform text not null,
  video_package text not null,
  budget_min integer not null,
  budget_max integer not null,
  note text,
  status text not null default 'new' check (status in ('new','in_progress','done')),
  created_at timestamptz not null default now()
);

create table public.request_creators (
  request_id uuid not null references public.brand_requests(id) on delete cascade,
  creator_id uuid not null references public.creators(id) on delete cascade,
  score integer not null,
  chosen boolean not null default true,
  primary key (request_id, creator_id)
);

create table public.events (
  id bigint generated always as identity primary key,
  name text not null,
  session_id text not null,
  props jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index creators_status_idx on public.creators (status);
create index brand_requests_created_idx on public.brand_requests (created_at desc);
create index events_name_idx on public.events (name);

-- RLS acik, anon policy yok: tum erisim sunucudan service-role ile.
alter table public.creators enable row level security;
alter table public.brand_requests enable row level security;
alter table public.request_creators enable row level security;
alter table public.events enable row level security;
