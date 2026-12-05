# AgriRovr Website

The AgriRovr website presents the company's connected agriculture ecosystem: agrivoltaics, autonomous agricultural robotics, and farm intelligence. It includes product information, a responsive landing page, light and dark themes, and a contact form.

## Requirements

- Node.js 20.19+ or 22.12+
- npm (lockfile is included)

## Run locally

```sh
npm ci
cp .env.example .env.local
```

Add the Supabase project values to `.env.local`, then start the development server:

```sh
npm run dev
```

Vite prints the local URL when the server starts.

The site can be viewed without Supabase configuration. The contact form requires both variables below and the database migration described in [Supabase setup](#supabase-setup).

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon/publishable key used by the browser client |

Vite exposes `VITE_` variables in client code. Use only the Supabase anon/publishable key here; never put a service-role key or other secret in a `VITE_` variable.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check application TypeScript types |
| `npm run build` | Create the production site in `dist/` |
| `npm run preview` | Preview the production build locally |

## Supabase setup

Apply [`supabase/migrations/20261023211721_create_contact_submissions.sql`](supabase/migrations/20261023211721_create_contact_submissions.sql) to the Supabase project before enabling contact submissions. The migration creates the `contact_submissions` table, enables row-level security, and allows validated public inserts without exposing browser read, update, or delete access.

Configure the project URL and anon/publishable key in `.env.local`. Do not commit `.env.local` or any project secrets.

## Deploy

Run `npm run build` and publish the generated `dist/` directory to a static hosting provider. Configure the provider's build command as `npm run build` and its output directory as `dist`.

## Project layout

```text
public/images/          Static brand, hero, and ecosystem images
public/videos/          Static hero and product videos
config/                 Vite, Tailwind, PostCSS, ESLint, and TypeScript configs
tsconfig.json           Root project-discovery bridge for editor tooling
src/App.tsx             Hash-based page routing
src/pages/              Top-level pages (Home, Products, Contact)
src/components/layout/  Navigation, footer, logo, social links, theme toggle
src/components/ui/      Reusable UI primitives (Button, Eyebrow, ProductCarousel)
src/content/            Structured page copy, product catalog, and site metadata
src/hooks/              Custom React hooks (useTheme)
src/lib/                External service clients (Supabase)
src/styles/             Global stylesheet and theme variables
src/types/              Shared TypeScript types
supabase/migrations/    Database schema and row-level security policy
```

## License

Proprietary — Copyright (c) 2026 AgriRovr. All rights reserved. See [LICENSE](LICENSE) for details.
