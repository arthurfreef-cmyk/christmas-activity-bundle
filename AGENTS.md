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

## Application rules
- Keep offer amounts in integer pence and derive page and order-review totals from `src/lib/offer.ts` to prevent pricing drift.
- Keep the sales page on `/` with dedicated policy routes; use a single shared festive design system in `src/styles.css`.
- Payment review is not a payment confirmation: keep checkout disabled until a real provider and digital fulfilment are configured.
- Load the sales-page Meta Pixel through the shared advertising permission gate only; keep payment and server measurement unwired until verified paid orders exist, sharing the stable Purchase event ID between browser and server to prevent duplicates.
- Keep the UTMify SDK disabled until its provider collection, revocation and Meta deduplication controls are verified; a regional load gate alone cannot stop its automatic form listeners or later server sends.

- Derive `offer.activityCount` from verified category counts and reuse it for displayed totals; each category represents a supplied PDF, with stories labelled separately from worksheet activities.
