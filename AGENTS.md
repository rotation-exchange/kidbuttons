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

- Render shared page photos at their natural aspect ratio rather than cover-cropping, so subjects and instruments remain visible at every screen width.
- Keep imported Facebook show records separate from Mixcloud recordings; the show archive uses verified event links and locations, not inferred recording data.
- GitHub Pages deployment is a separate static build enabled by `GITHUB_PAGES=true` (Nitro off; scripts/prepare-github-pages.ts renders routes from dist/server) because Nitro prerender fails outside Lovable; keep the normal Lovable build server-based and leave prerendering disabled there.
- Treat `.github/workflows/`, `scripts/prepare-github-pages.ts` and CNAME copying as protected deployment configuration: change them only when the app structure or build process requires it, and update the workflow, preparation script and related `BASE_PATH`/`LOVABLE_ASSET_ORIGIN` settings together while calling out the change.
- Keep `bun.lock` synchronized with `package.json` whenever dependencies change so `bun install --frozen-lockfile` remains valid; retain YAML validation and the non-empty output/index/conditional-CNAME check before uploading the Pages artifact.
