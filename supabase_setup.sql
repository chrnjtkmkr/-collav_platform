-- Create a table for public profiles
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone,
  full_name text,
  avatar_url text,
  role text check (role in ('creator', 'business')),
  company_name text,
  niche text,
  industry text,
  website text,

  constraint full_name_length check (char_length(full_name) >= 3)
);

-- Set up Row Level Security (RLS)
-- See https://supabase.com/docs/guides/auth/row-level-security for more details.
alter table profiles
  enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Create campaigns table
create table campaigns (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  brand_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  description text,
  budget text,
  category text,
  image_url text,
  status text default 'active'
);

alter table campaigns enable row level security;

create policy "Campaigns are viewable by everyone." on campaigns
  for select using (true);

create policy "Brands can create campaigns." on campaigns
  for insert with check (
    auth.uid() = brand_id and 
    exists (select 1 from profiles where id = auth.uid() and role = 'business')
  );

create policy "Brands can update their own campaigns." on campaigns
  for update using (auth.uid() = brand_id);

-- Create applications table
create table applications (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  campaign_id uuid references campaigns(id) on delete cascade not null,
  creator_id uuid references profiles(id) on delete cascade not null,
  status text default 'pending' check (status in ('pending', 'accepted', 'rejected')),
  message text
);

alter table applications enable row level security;

create policy "Creators can view their own applications." on applications
  for select using (auth.uid() = creator_id);

create policy "Brands can view applications for their campaigns." on applications
  for select using (
    exists (
      select 1 from campaigns 
      where campaigns.id = applications.campaign_id 
      and campaigns.brand_id = auth.uid()
    )
  );

create policy "Creators can apply to campaigns." on applications
  for insert with check (
    auth.uid() = creator_id and
    exists (select 1 from profiles where id = auth.uid() and role = 'creator')
  );


