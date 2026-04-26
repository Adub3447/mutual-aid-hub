# Mutual Aid Hub

A community hub with three channels:
- **Resource Share** — give or find physical goods and material needs
- **Skill Share** — offer or request skills, time, and labor  
- **Org Directory** — national organizations and hotlines

Built with React + Vite + Supabase. Deployable to Vercel in ~10 minutes.

---

## Setup

### 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and sign up (free)
2. Click **New project** — give it a name, pick a region, set a password
3. Wait ~2 min for it to provision

### 2. Run the database schema

1. In your Supabase dashboard, click **SQL Editor** in the left sidebar
2. Click **New query**
3. Open `supabase/schema.sql` from this project
4. Paste the entire contents into the editor
5. Click **Run**

This creates the `posts` and `orgs` tables, sets up Row Level Security,
and seeds the database with 10 real national orgs and 8 sample posts.

### 3. Get your API credentials

1. Supabase dashboard → **Settings** → **API**
2. Copy **Project URL** and **anon public** key

### 4. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

---

## Deploy to Vercel (free, ~5 min)

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. When it asks for environment variables, add:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Option B — GitHub + Vercel UI

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Under **Environment Variables**, add both keys
5. Click **Deploy**

Vercel auto-detects Vite. No build config needed.

---

## Moderation

Org submissions arrive with `approved = false` and stay hidden until
you approve them. To approve:

**Supabase dashboard → Table Editor → orgs → flip `approved` to true**

Or via SQL:
```sql
-- See pending submissions
select * from orgs where approved = false;

-- Approve by ID
update orgs set approved = true where id = 123;
```

---

## Project structure

```
src/
  App.jsx                 # Root — tabs, modals, layout
  index.css               # All styles (CSS variables, components)
  lib/
    supabase.js           # Supabase client init
    constants.js          # Categories, colors, timeAgo helper
  components/
    ResourcesTab.jsx      # Resource share feed
    SkillsTab.jsx         # Skill share feed
    OrgsTab.jsx           # Org directory with category filters
    PostForm.jsx          # Post submission modal
    OrgForm.jsx           # Org suggestion modal (goes to review)
    Shared.jsx            # Tag + Pill reusable components
supabase/
  schema.sql              # Full DB schema, RLS policies, seed data
```

---

## Potential next steps

- **Auth** — Supabase Auth so posts are tied to real accounts
- **Contact field** — let people reach each other directly
- **Location filtering** — state/zip for peer-to-peer channels
- **Notifications** — Supabase Edge Functions to email on new org submissions
