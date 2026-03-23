# Revues

Honest reviews from real people.

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → New Project
2. Pick a name and set a database password (save this somewhere)
3. Wait for the project to finish provisioning (~2 min)
4. Go to **Settings → API** and copy:
   - **Project URL** → this is your `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Set up environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and paste your Supabase values. Leave PostHog blank for now.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Push to GitHub

```bash
git init
git add .
git commit -m "initial scaffold"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/revues.git
git push -u origin main
```

### 6. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) → Add New Project
2. Import your GitHub repo
3. In the **Environment Variables** section, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` → set this to your Vercel domain (e.g. `https://revues.vercel.app`)
4. Deploy

Every future `git push` will auto-deploy.

### 7. Configure Supabase Auth redirect

After deploying, go to your Supabase dashboard:
1. **Authentication → URL Configuration**
2. Set **Site URL** to your Vercel domain (e.g. `https://revues.vercel.app`)
3. Add `https://revues.vercel.app/auth/callback` to **Redirect URLs**

## Stack

- **Next.js 14** — App Router, React Server Components
- **Supabase** — Postgres, Auth, Storage
- **Tailwind CSS** — Styling
- **PostHog** — Analytics (add key when ready)
- **Vercel** — Hosting & CI/CD

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout, fonts, providers
│   ├── page.tsx                # Homepage
│   ├── auth/
│   │   ├── login/page.tsx      # Login form
│   │   ├── signup/page.tsx     # Signup form
│   │   ├── callback/route.ts   # Email confirm + OAuth callback
│   │   └── signout/route.ts    # Logout handler
│   └── (dashboard)/
│       └── dashboard/page.tsx  # Protected dashboard
├── components/
│   ├── providers/              # Context providers (PostHog, etc.)
│   ├── ui/                     # Reusable UI components
│   ├── layout/                 # Header, footer, nav
│   └── reviews/                # Review-specific components
├── lib/
│   └── supabase/
│       ├── client.ts           # Browser client
│       ├── server.ts           # Server client
│       └── middleware.ts       # Session refresh logic
└── middleware.ts               # Route protection
```
