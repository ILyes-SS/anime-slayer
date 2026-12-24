# Anime Slayer Clone

Browse animes, watch episodes, and keep favorites, ratings and a watch history. Built with React, Vite, Tailwind, React Query and Supabase.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and fill in the project URL and anon key from Supabase (Project Settings > API). Without them the app cannot start.
3. `npm run dev`

When deploying, set the same two variables on the host. `public/_redirects` makes page refreshes work on Netlify.
