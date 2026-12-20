-- BarbeOne: tabelas principais (não altera nada do corretor/Elizes)
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.tenants (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  name text not null default '',
  phone text not null default '',
  address text not null default '',
  city text not null default '',
  state text not null default '',
  open_time time not null default '09:00',
  close_time time not null default '20:00',
  monthly_goal numeric not null default 0 check (monthly_goal >= 0),
  plan text not null default 'trial',
  pending_plan text,
  subscription_status text not null default 'trial',
  subscription_current_period_end timestamptz,
  billing_provider text,
  billing_environment text not null default 'production',
  billing_last_synced_at timestamptz,
  billing_last_error text,
  mercadopago_subscription_id text,
  trial_ends_at timestamptz not null default (now() + interval '7 days'),
  onboarded boolean not null default false,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.tenant_members (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','manager','cashier','barber')),
  professional_id text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (tenant_id, user_id)
);
create index tenant_members_user_idx on public.tenant_members(user_id) where active;
create unique index tenant_members_prof_idx on public.tenant_members(tenant_id, professional_id) where professional_id is not null;

create table public.tenant_entities (
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  entity_type text not null,
  entity_id text not null,
  professional_id text,
  client_id text,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (tenant_id, entity_type, entity_id)
);
create index tenant_entities_prof_idx on public.tenant_entities(tenant_id, entity_type, professional_id);

create table public.barber_growth_private (
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  professional_id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  monthly_goal numeric not null default 0 check (monthly_goal >= 0),
  updated_at timestamptz not null default now(),
  primary key (tenant_id, professional_id)
);

create table public.ai_receptionist_settings (
  tenant_id uuid primary key references public.tenants(id) on delete cascade,
  enabled boolean not null default false,
  assistant_name text not null default 'Iara',
  tone text not null default 'profissional e acolhedor',
  welcome_message text not null default '',
  business_rules jsonb not null default '{}'::jsonb,
  auto_confirm boolean not null default true,
  auto_book boolean not null default true,
  handoff_enabled boolean not null default true,
  handoff_keywords text[] not null default array['humano','atendente','gerente'],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.ai_whatsapp_channels (
  tenant_id uuid primary key references public.tenants(id) on delete cascade,
  provider text not null default 'evolution',
  instance_name text not null default '',
  evolution_base_url text not null default '',
  connected_number text not null default '',
  connection_status text not null default 'not_configured'
    check (connection_status in ('not_configured','configured','connecting','connected','disconnected','error')),
  n8n_webhook_url text not null default '',
  last_error text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  channel text not null default 'whatsapp',
  external_contact_id text not null,
  client_name text not null default '',
  client_phone text not null default '',
  status text not null default 'open' check (status in ('open','handoff','closed')),
  metadata jsonb not null default '{}'::jsonb,
  last_message_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (tenant_id, channel, external_contact_id)
);

create table public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  conversation_id uuid not null references public.ai_conversations(id) on delete cascade,
  direction text not null check (direction in ('inbound','outbound')),
  sender_type text not null check (sender_type in ('client','ai','human','system')),
  body text not null default '',
  provider_message_id text,
  created_at timestamptz not null default now()
);
create index ai_messages_conv_idx on public.ai_messages(tenant_id, conversation_id, created_at);
create unique index ai_messages_provider_idx on public.ai_messages(tenant_id, provider_message_id) where provider_message_id is not null;

create table public.ai_action_log (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  conversation_id uuid references public.ai_conversations(id) on delete set null,
  action_type text not null,
  status text not null,
  input jsonb not null default '{}'::jsonb,
  result jsonb not null default '{}'::jsonb,
  error_message text,
  created_at timestamptz not null default now()
);

alter table public.tenants enable row level security;
alter table public.profiles enable row level security;
alter table public.tenant_members enable row level security;
alter table public.tenant_entities enable row level security;
alter table public.barber_growth_private enable row level security;
alter table public.ai_receptionist_settings enable row level security;
alter table public.ai_whatsapp_channels enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;
alter table public.ai_action_log enable row level security;

alter publication supabase_realtime add table public.tenant_entities;
