# Setup Checklist

Use this checklist when starting a new project from this template.

## Initial Setup

- [ ] Rename app in `package.json` (`"name"` field)
- [ ] Update app title and description in `src/app/layout.tsx`
- [ ] Update app name in `src/app/page.tsx` (`<h1>` text)
- [ ] Run `npm install`

## Supabase

- [ ] Create a new Supabase project at [supabase.com](https://supabase.com)
- [ ] Run `supabase/schema.sql` in the Supabase SQL Editor
- [ ] Copy your **Project URL** and **anon key** from Settings > API
- [ ] Add redirect URLs in Authentication > URL Configuration:
  - `http://localhost:3000/auth/callback` (dev)
  - `https://your-domain.vercel.app/auth/callback` (production)
- [ ] Confirm **Email provider** is enabled with "Confirm email" turned on

## Vercel Blob (for profile photos)

- [ ] Create a Vercel project
- [ ] Create a Blob store in Storage > Create > Blob
- [ ] Copy the `BLOB_READ_WRITE_TOKEN`

## Environment Variables

- [ ] Copy `.env.local.example` to `.env.local`
- [ ] Fill in `NEXT_PUBLIC_SUPABASE_URL`
- [ ] Fill in `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Fill in `BLOB_READ_WRITE_TOKEN`

## First Admin User

- [ ] Sign up through the app and confirm your email
- [ ] Promote yourself to admin in the SQL Editor:
  ```sql
  UPDATE public.profiles SET role = 'admin' WHERE email = 'you@example.com';
  ```

## Deploy

- [ ] Push repo to GitHub
- [ ] Import project in Vercel
- [ ] Add env vars in Vercel project settings
- [ ] Add production auth redirect URL to Supabase
- [ ] Deploy and verify
