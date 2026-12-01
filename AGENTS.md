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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Keep a plain static HTML copy of every page (index.html, products.html, about.html + shared CSS) in `html-site/`, mirroring the TanStack routes' content; the school assignment is graded on linked .html files in the repo.

- Home owns welcome and visit details; keep `/about` as a redirect and preserve the previous home content at `/meat-cuts` so existing links remain usable.
- Store uploaded app media through asset pointers, and use the same served image in static HTML mirrors to avoid duplicated binaries.
- Resolve the storefront pointer against its verified Lovable asset-serving origin in both versions; the custom domain returns 404 for the relative asset path.
- Raffle prize names stay vague (brand + type only) and prize pictures are generic, so product prices cannot be looked up; prize images stay small so the page scrolls freely.
- Store retired promotion backups outside the served project in Files; remove their route and static HTML page so direct links cannot expose retired offers.
