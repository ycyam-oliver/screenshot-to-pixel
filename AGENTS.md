<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (from the owner's course rule sheets)

- React component files are `PascalCase.tsx` under `src/components/`; hooks and utilities stay camelCase. Route files keep the router's own naming. Why: one convention keeps components findable.
- Never put real emails, names or addresses in code, placeholders or test data; use `user@example.com` style fakes. Why: git history is permanent.
- Schema changes go through migrations only, never ad-hoc SQL. Why: the project must be reproducible.
- Before adding a database function (RPC), reuse an existing one if it fits; cross-table reads go through an RPC, not a client-side join. Why: row-level security silently empties client joins.
- Do not add `profiles` or `videos` tables until the owner asks; this milestone uses only the built-in accounts.
