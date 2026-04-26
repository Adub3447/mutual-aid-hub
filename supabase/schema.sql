-- Run this entire file in your Supabase SQL editor
-- Dashboard → SQL Editor → New query → paste → Run

-- Posts table (resource share + skill share)
create table if not exists posts (
  id          bigint generated always as identity primary key,
  created_at  timestamptz default now(),
  channel     text not null check (channel in ('resources', 'skills')),
  type        text not null check (type in ('offer', 'need')),
  title       text not null,
  body        text not null,
  author      text not null default 'anonymous',
  tags        text[] default '{}'
);

-- Orgs table (directory)
create table if not exists orgs (
  id          bigint generated always as identity primary key,
  created_at  timestamptz default now(),
  name        text not null,
  category    text not null,
  desc        text not null,
  url         text,
  phone       text,
  tags        text[] default '{}',
  approved    boolean default false   -- submissions start unapproved
);

-- Enable Row Level Security
alter table posts enable row level security;
alter table orgs  enable row level security;

-- Anyone can read posts
create policy "public read posts"
  on posts for select using (true);

-- Anyone can insert posts
create policy "public insert posts"
  on posts for insert with check (true);

-- Anyone can read approved orgs
create policy "public read orgs"
  on orgs for select using (approved = true);

-- Anyone can submit an org (goes into review)
create policy "public insert orgs"
  on orgs for insert with check (true);

-- Seed: approved orgs
insert into orgs (name, category, desc, url, phone, tags, approved) values
  ('Feeding America',                   'food',        'Network of 200+ food banks serving every US county.',                      'https://www.feedingamerica.org',   '1-800-771-2303', array['food bank','hunger','pantry'],                  true),
  ('NLIHC',                             'housing',     'Research and connections to local housing assistance programs.',            'https://nlihc.org',                null,             array['rent','eviction','affordable housing'],         true),
  ('National DV Hotline',               'crisis',      '24/7 confidential support, safety planning, shelter referrals.',           'https://www.thehotline.org',       '1-800-799-7233', array['domestic violence','shelter','safety'],         true),
  ('Legal Services Corporation',        'legal',       'Free civil legal aid for low-income Americans nationwide.',                'https://www.lsc.gov',              null,             array['civil legal','free legal','poverty law'],       true),
  ('NAMI',                              'mental',      'Mental health education, support groups, and crisis resources.',           'https://www.nami.org',             '1-800-950-6264', array['mental health','crisis line','support groups'], true),
  ('Nat''l Immigration Law Center',     'immigration', 'Legal support and advocacy for low-income immigrants.',                   'https://www.nilc.org',             null,             array['DACA','asylum','undocumented'],                 true),
  ('The Trevor Project',                'lgbtq',       'Crisis intervention and suicide prevention for LGBTQ+ youth.',            'https://www.thetrevorproject.org', '1-866-488-7386', array['youth','crisis','suicide prevention'],          true),
  ('Benefits.gov',                      'financial',   'Official US portal to find and apply for federal benefit programs.',       'https://www.benefits.gov',         null,             array['SNAP','Medicaid','government assistance'],      true),
  ('NDRN',                              'disability',  'Free legal advocacy for people with disabilities in every US state.',     'https://www.ndrn.org',             null,             array['disability','ADA','legal rights'],              true),
  ('Eldercare Locator',                 'seniors',     'Connects older adults to local services for transport, meals, and more.', 'https://eldercare.acl.gov',        '1-800-677-1116', array['seniors','elderly','transportation','meals'],   true);

-- Seed: sample community posts
insert into posts (channel, type, title, body, author, tags) values
  ('resources', 'offer', 'Winter coats — all sizes',         'Cleaned out my closet. ~15 coats from kids S to adult XL. Free, DM me.',                    'juniper_w', array['clothing','winter']),
  ('resources', 'need',  'Need a working laptop',            'Starting a coding bootcamp next month, can''t afford hardware. Any condition considered.',    'tomas_r',  array['tech','education']),
  ('resources', 'offer', 'Baby gear — stroller, bouncer',    'Kid is 2. Everything in good shape, just sitting in storage. Pickup preferred.',             'dev_k',     array['baby','childcare']),
  ('resources', 'need',  'Twin mattress / bed frame',        'Moving into a new place after a rough few months. Anything helps.',                          'sasha_b',  array['furniture','housing']),
  ('skills',    'offer', 'Free tax prep help',               'Enrolled agent. Happy to help with simple W-2 / basic 1099 returns. Book a 30-min slot.',   'cleo_m',   array['taxes','finance']),
  ('skills',    'need',  'Looking for a Spanish tutor',      'Intermediate level, want to practice conversation. Can trade English tutoring or baking.',   'fatou_d',  array['language','tutoring']),
  ('skills',    'offer', 'Basic car maintenance walkthroughs','Mechanic for 12 years. Oil changes, brake pads, tire rotation. Bring your car.',            'alex_t',   array['cars','repair']),
  ('skills',    'offer', 'Resume + cover letter review',     '10 years in hiring. Honest feedback. DM with your doc.',                                     'priya_n',  array['jobs','writing']);
