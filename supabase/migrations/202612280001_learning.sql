begin;
create table public.accounts (
  id uuid primary key references auth.users(id) on delete cascade,
  alias text not null unique default ('Learner ' || substr(gen_random_uuid()::text,1,8)),
  role text not null default 'student' check(role in ('student','editor','admin')),
  disabled boolean not null default false,
  progress jsonb,
  revision integer not null default 0,
  points integer not null default 0 check(points >= 0),
  share boolean not null default false
);
create index shared_points on public.accounts(points desc) where share and not disabled;
create table public.entries (
  kind text not null check(kind in ('subject','lesson','post','exam','paper')),
  id text not null,
  payload jsonb not null,
  primary key(kind,id),
  check(payload->>'kind'=kind and payload->>'id'=id)
);
create table public.reviews (
  id uuid primary key,
  user_id uuid not null references public.accounts(id) on delete cascade,
  result jsonb not null,
  manual jsonb,
  feedback text,
  created_at timestamptz not null default now()
);
create index student_reviews on public.reviews(user_id);
create table public.support (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.accounts(id) on delete cascade,
  kind text not null,
  msg text not null check(length(msg) between 1 and 1500),
  created_at timestamptz not null default now()
);
create table public.limits (
  bucket text primary key,
  expiry timestamptz not null,
  hits integer not null
);
create index limit_expiry on public.limits(expiry);

-- Direct access is closed, including to signed-in browsers. Only the Edge
-- Function can read these tables using its server-side service role.
alter table public.accounts enable row level security;
alter table public.entries enable row level security;
alter table public.reviews enable row level security;
alter table public.support enable row level security;
alter table public.limits enable row level security;
revoke all on public.accounts,public.entries,public.reviews,public.support,public.limits from public,anon,authenticated;
grant select,insert,update,delete on public.accounts,public.entries,public.reviews,public.support,public.limits to service_role;

create function public.allow_request(key_hash text, ceiling integer, duration integer) returns boolean
language plpgsql set search_path = '' as $$
declare n integer;
begin
  delete from public.limits where expiry <= now() and bucket <> key_hash;
  insert into public.limits as l (bucket, expiry, hits)
  values(key_hash, now()+make_interval(secs=>duration),1)
  on conflict(bucket) do update set
    hits=case when l.expiry<=now() then 1 else l.hits+1 end,
    expiry=case when l.expiry<=now() then excluded.expiry else l.expiry end
  returning hits into n;
  return n<=ceiling;
end $$;

create function public.learning_totals() returns jsonb
language sql stable set search_path = '' as $$
select jsonb_build_object(
  'total', count(*),
  'completions', coalesce(sum((select count(*) from jsonb_object_keys(progress->'done'))),0),
  'attempts',coalesce(sum(jsonb_array_length(progress->'results')),0))
from public.accounts;
$$;
revoke all on function public.allow_request(text,integer,integer),public.learning_totals() from public,anon,authenticated;
grant execute on function public.allow_request(text,integer,integer),public.learning_totals() to service_role;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('ashemu-papers','ashemu-papers',false,4194304,array['application/pdf'])
on conflict(id) do update set public=false,file_size_limit=4194304,allowed_mime_types=array['application/pdf'];
commit;
