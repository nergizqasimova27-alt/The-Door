# THE DOOR — Phase 1 foundation

A dark, gothic Next.js + React Three Fiber starter for THE DOOR.

## Included now
- Responsive landing dashboard and navigation.
- My Worlds: create, duplicate, delete, and open worlds.
- World Builder: interactive 3D scene with orbit camera, add tree/crystal/stone objects, remove selected objects, edit world name/mood/weather/time.
- Local save/load using browser localStorage (world data persists in the same browser/device).
- Door Studio with selectable visual door templates.
- Explore page with clearly marked sample cards.

## Not connected yet
- Authentication/profile uploads: requires Supabase project and environment variables.
- Cloud database and cross-device world saving: requires Supabase schema + policies.
- AI world/object generation: requires an AI provider API and server-side integration.
- Real transform gizmos (drag/move/rotate/scale individual objects), asset imports, advanced wet-weather effects, avatar creator, multiplayer, and community publishing are later phases. The current scene supports orbit/zoom and adding/removing starter objects; it does not pretend to implement those advanced tools.

## Run locally
1. Install Node.js 20 or newer.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

## Next setup: Supabase
Create a Supabase project, then add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`. Before public launch, add server-side auth checks, Row Level Security policies, storage policies, and database migrations. Do not put service-role keys in browser code.
