## Stack

- Vite + React single-page app with React Router, deployed as static files on Vercel.
- Backend: the owner's own Supabase project. The browser client lives in
  `src/integrations/supabase/client.ts` and reads `VITE_SUPABASE_URL` and
  `VITE_SUPABASE_PUBLISHABLE_KEY`. Never put service-role or other secret keys in the repo.

## Project rules (from the owner's course rule sheets)

- React component files are `PascalCase.tsx` under `src/components/`; hooks and utilities stay camelCase. Route files keep the router's own naming. Why: one convention keeps components findable.
- Never put real emails, names or addresses in code, placeholders or test data; use `user@example.com` style fakes. Why: git history is permanent.
- Schema changes go through migrations only, never ad-hoc SQL. Why: the project must be reproducible.
- Before adding a database function (RPC), reuse an existing one if it fits; cross-table reads go through an RPC, not a client-side join. Why: row-level security silently empties client joins.
- Do not add `profiles` or `videos` tables until the owner asks; this milestone uses only the built-in accounts.
