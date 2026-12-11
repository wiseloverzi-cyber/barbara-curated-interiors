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

## Project conventions
- Shared studio navigation and footer live around Outlet in the root route so every page stays consistent.
- Portfolio and services use client-safe curated illustrative data in src/lib/studio.ts until real studio content is supplied.
- Consultation writes go through a validated server function using insert-only public access; private requests are never publicly readable.
- Use semantic warm-neutral design tokens in src/styles.css; site imagery lives as optimized WebP files in public/images so it works on any host (Vercel included), not only Lovable hosting.

- Keep the official logo and CEO photographs in client-safe brandImages in src/lib/studio.ts; shared header/footer use the same logo to maintain brand consistency.

- Keep official public contact values in studioContact in src/lib/studio.ts and reuse ContactDetails/ContactActions so all pages stay consistent.
