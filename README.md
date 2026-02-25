# nextjs-supabase-starter

A production-ready starter template for building full-stack apps with Next.js and Supabase. Includes auth, user profiles, profile photos, admin roles, and more — all wired up and ready to go.

## What's Included

- **Next.js 16** (App Router) + React 19 + TypeScript
- **Tailwind CSS 4** for styling
- **Supabase Auth** — email/password signup with email verification, password reset
- **SSR cookie-based sessions** with middleware route protection
- **User profiles** — setup flow on first login, edit page
- **Profile photos** — Vercel Blob upload with client-side compression, avatar component
- **Admin role system** — admin-only members list page
- **SQL schema file** — one-click Supabase table setup with RLS policies

## Quick Start

### 1. Create your project

Click **"Use this template"** on GitHub, or:

```bash
git clone https://github.com/intuitivemed/nextjs-supabase-starter.git my-app
cd my-app
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase/schema.sql`
3. Go to **Authentication > URL Configuration** and add:
   - `http://localhost:3000/auth/callback` (for local dev)
   - `https://your-domain.vercel.app/auth/callback` (for production)
4. Under **Authentication > Providers > Email**, ensure **"Confirm email"** is enabled

### 3. Set up Vercel Blob

1. Create a new project on [Vercel](https://vercel.com)
2. Go to **Storage > Create > Blob** to create a Blob store
3. Copy the `BLOB_READ_WRITE_TOKEN`

### 4. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in your credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
BLOB_READ_WRITE_TOKEN=your-vercel-blob-token
```

### 5. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 6. Create your first admin

1. Sign up through the app
2. Confirm your email
3. In the Supabase SQL Editor, run:

```sql
UPDATE public.profiles SET role = 'admin' WHERE email = 'you@example.com';
```

## Project Structure

```
src/
  middleware.ts                    # Auth token refresh + route protection
  types/
    index.ts                      # Profile and UserRole types
  lib/
    photo-config.ts               # Photo compression/upload settings
    supabase/
      client.ts                   # Browser Supabase client
      server.ts                   # Server Supabase client (SSR cookies)
      profiles.ts                 # Profile CRUD helpers
  components/
    profile-avatar.tsx            # Avatar component (photo or initials)
    profile-photo-upload.tsx      # Photo upload with client-side compression
  app/
    layout.tsx                    # Root layout (Geist font, metadata)
    page.tsx                      # Protected home page (dashboard)
    globals.css                   # Tailwind CSS imports
    (auth)/
      actions.ts                  # Server actions: login, signup, signout, resetPassword, updatePassword
      login/page.tsx              # Login page
      signup/page.tsx             # Signup page
    auth/
      callback/route.ts           # Auth code → session exchange
      auth-code-error/page.tsx    # Auth error display
      reset-password/page.tsx     # "Forgot password" form
      update-password/page.tsx    # New password form (from reset link)
    profile/
      page.tsx                    # Edit profile page
      actions.ts                  # Profile update server actions
      photo-actions.ts            # Photo upload/delete server actions
      setup/
        page.tsx                  # First-login profile setup
        actions.ts                # Setup form server actions
    admin/
      members/page.tsx            # Admin-only members list

supabase/
  schema.sql                      # Database schema, RLS policies, triggers
```

## Customization

### Change the app name

1. `package.json` — update `"name"`
2. `src/app/layout.tsx` — update `title` and `description` in metadata
3. `src/app/page.tsx` — update the `<h1>` text

### Add a new role

1. Update the `UserRole` type in `src/types/index.ts`
2. Update the `role` check constraint in `supabase/schema.sql`
3. Add RLS policies as needed for the new role

### Add new protected routes

The middleware (`src/middleware.ts`) protects all routes except `/login`, `/signup`, `/auth/*`, and static files. To change which routes are public, edit the matcher config in the middleware.

### Deploy to Vercel

1. Push your repo to GitHub
2. Import the project in Vercel
3. Add your env vars in Vercel project settings
4. Deploy

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
