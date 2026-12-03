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

- Preserve the imported TanStack shop, language routes and external checkout destinations; only requested presentation changes should alter the source experience.
- Serve imported media through asset pointers; keep video posters as explicit pointers because CDN URLs have independent asset IDs.
- The entry overlay uses a loaded-image two-second animation and blocks dismissal until completion; never navigate or activate underlying controls on dismissal.
- Render the entry artwork as clipped upper and lower layers so the logo stays fixed while the ornament swings from its top attachment; reduced-motion disables both layer animations.
- Keep a portable static copy of every asset pointer at its URL under public for external deployment; Lovable pointers remain the canonical references, and Vercel must not depend on the preview proxy or its credentials.
- Select the Nitro Vercel preset only in Vercel builds; preserve the managed Lovable deployment target elsewhere.
- Failed or stalled entry artwork must remove the overlay and restore scrolling; successful loads retain the two-second dismissal lock.
