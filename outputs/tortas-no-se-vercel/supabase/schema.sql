create extension if not exists "pgcrypto";

create sequence if not exists customer_code_seq start 1;

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  customer_code text unique not null,
  name text not null,
  phone text not null,
  stamps integer not null default 0 check (stamps >= 0 and stamps <= 8),
  rewards_available integer not null default 0 check (rewards_available >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers(id) on delete cascade,
  type text not null check (type in ('stamp_added', 'stamp_removed', 'reward_redeemed')),
  notes text,
  created_at timestamptz not null default now()
);

create or replace function set_customer_code()
returns trigger as $$
begin
  if new.customer_code is null or new.customer_code = '' then
    new.customer_code := 'TNS-' || lpad(nextval('customer_code_seq')::text, 6, '0');
  end if;

  return new;
end;
$$ language plpgsql;

drop trigger if exists customers_set_customer_code on customers;
create trigger customers_set_customer_code
before insert on customers
for each row execute function set_customer_code();

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at := now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists customers_set_updated_at on customers;
create trigger customers_set_updated_at
before update on customers
for each row execute function set_updated_at();

create index if not exists customers_customer_code_idx on customers(customer_code);
create index if not exists customers_phone_idx on customers(phone);
create index if not exists customers_name_idx on customers using gin (to_tsvector('spanish', name));
create index if not exists transactions_customer_id_created_at_idx on transactions(customer_id, created_at desc);

alter table customers enable row level security;
alter table transactions enable row level security;

-- La app usa SUPABASE_SERVICE_ROLE_KEY en rutas servidor, así que no necesita políticas públicas.
-- Si deseas lecturas públicas directas desde el navegador, crea políticas select específicas.
