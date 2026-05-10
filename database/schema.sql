-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES TABLE
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text,
  role text check (role in ('admin', 'writer', 'reader')) default 'reader',
  avatar_url text,
  bio text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- POSTS TABLE
create table if not exists posts (
  id uuid default uuid_generate_v4() primary key,
  author_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  slug text unique not null,
  content text not null,
  published boolean default false,
  tags text[] default '{}',
  cover_image text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- COMMENTS TABLE
create table if not exists comments (
  id uuid default uuid_generate_v4() primary key,
  post_id uuid references posts(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  body text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS POLICIES

-- Profiles
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone"
  on profiles for select
  using ( true );

create policy "Users can update own profile"
  on profiles for update
  using ( auth.uid() = id );

-- Posts
alter table posts enable row level security;

create policy "Published posts are viewable by everyone"
  on posts for select
  using ( published = true );

create policy "Writers can view their own unpublished posts"
  on posts for select
  using ( auth.uid() = author_id );

create policy "Admins can view all posts"
  on posts for select
  using ( exists (select 1 from profiles where id = auth.uid() and role = 'admin') );

create policy "Authenticated writers can create posts"
  on posts for insert
  with check ( 
    auth.uid() = author_id AND 
    exists (select 1 from profiles where id = auth.uid() and role in ('admin', 'writer')) 
  );

create policy "Author or Admin can update posts"
  on posts for update
  using ( 
    auth.uid() = author_id OR 
    exists (select 1 from profiles where id = auth.uid() and role = 'admin') 
  );

create policy "Author or Admin can delete posts"
  on posts for delete
  using ( 
    auth.uid() = author_id OR 
    exists (select 1 from profiles where id = auth.uid() and role = 'admin') 
  );

-- Comments
alter table comments enable row level security;

create policy "Comments are viewable by everyone"
  on comments for select
  using ( true );

create policy "Authenticated users can create comments"
  on comments for insert
  with check ( auth.uid() = user_id );

create policy "Owner or Admin can update comments"
  on comments for update
  using ( 
    auth.uid() = user_id OR 
    exists (select 1 from profiles where id = auth.uid() and role = 'admin') 
  );

create policy "Owner or Admin can delete comments"
  on comments for delete
  using ( 
    auth.uid() = user_id OR 
    exists (select 1 from profiles where id = auth.uid() and role = 'admin') 
  );

-- Function to handle profile creation on user signup
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name, role)
  values (new.id, new.raw_user_meta_data->>'display_name', 'reader');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
