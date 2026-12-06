# Deploying to Cloudflare Pages

## Architecture

- `next build` makes a fully static site (`output: "export"`) in `out/`: plain HTML, CSS and JS. No server, no Workers code, no environment variables.
- Cloudflare Pages builds the site from GitHub on every push and serves `out/` from its CDN. It runs on the Free plan.
- All data lives in the visitor's browser (`localStorage`). The only network calls go from the browser to Open Library (book search and cover images).
- The reading detail page is one static page, `/readings/view?id=<id>`. It reads the id in the browser.

## Before you start

Merge the `cloudflare-ready` branch into `main`. Production builds come from `main`. Without this branch, `main` does not produce `out/`, and the first build fails.

## Cloudflare dashboard steps

1. Log in at <https://dash.cloudflare.com> and open **Workers & Pages** in the left sidebar.
2. Click **Create**. **Careful:** this button now starts a **Worker** by default. Do not continue with the Worker flow. Click the **"Looking to deploy Pages? Get started"** link at the bottom of that screen (or open the **Pages** tab, if you see one).
3. Choose **Import an existing Git repository** and click **Get started**.
4. Connect GitHub if Cloudflare asks. When you install the Cloudflare app on GitHub, you can give it access to only `malakh727/reading-tracker`.
5. Select `reading-tracker` and click **Begin setup**.
6. Enter these settings:

   | Setting | Value |
   |---|---|
   | Project name | `reading-tracker` (the live site is `https://reading-tracker-6gf.pages.dev`; see the note below the table) |
   | Production branch | `main` |
   | Framework preset | **Next.js (Static HTML Export)**. Do not pick plain "Next.js". |
   | Build command | `npm run build` |
   | Build output directory | `out` |
   | Root directory (advanced) | leave empty (repository root) |
   | Environment variables (advanced) | `NODE_VERSION` = `24` |

   The preset may fill in `npx next build` as the build command. That works too, but `npm run build` matches local builds.

   Cloudflare does not refuse a project name whose `pages.dev` address is already used by someone else: it quietly adds a few random characters (that is how this project got `reading-tracker-6gf.pages.dev`). After the first deploy, check the address on the project page.
7. Click **Save and Deploy**. The first build takes about 1–2 minutes.
8. When it finishes, Cloudflare shows the site URL. For this project it is `https://reading-tracker-6gf.pages.dev`.

After this, every push to `main` deploys to production. A push to any other branch gets its own preview URL.

## Post-deploy checks

Replace `<site>` with your `*.pages.dev` URL.

1. In the build log, check that Node 24 was used and that the build ended with the route list (`/`, `/readings`, `/readings/new`, `/readings/view`, `/shelves`).
2. These URLs must return 200. Open each one directly, not by clicking links:

   ```bash
   for p in / /readings /readings/new /shelves "/readings/view?id=abc"; do
     curl -s -o /dev/null -w "%{http_code} $p\n" "https://<site>$p"
   done
   ```

3. In a browser:
   - Add a book. The Open Library search should show results, and the cover should load.
   - After you save, the URL changes to `/readings/view?id=<uuid>` and the detail page appears.
   - Change the status, rating or notes. Reload. The changes stay.
   - Open `/readings/view?id=nope`. You see "Reading not found." and a link back to all readings.
   - Open `/does-not-exist`. You see the 404 page.
   - The browser console has no errors.

## Local development

```bash
npm ci
npm run dev                  # dev server at http://localhost:3000
npm run lint
npm run build                # writes the static site to out/
npx wrangler pages dev out   # serves out/ the way Cloudflare Pages does
```

`npm run start` (`next start`) does not work with a static export. To preview a build, use `npx wrangler pages dev out` or `npx serve@latest out`.

## Status / needs more work

- **Detail URL changed.** The detail page moved from `/readings/<id>` to `/readings/view?id=<id>`. A static export cannot make one page per id, because the ids exist only in each browser. Old `/readings/<id>` URLs now return 404. There is no redirect, because the site was never deployed before.
- **Data is per browser.** There are no accounts and no sync. Every visitor starts with an empty library. Clearing site data deletes everything. A detail link opened in another browser or device shows "Reading not found."
- **Images are not optimized.** Covers load straight from `covers.openlibrary.org` (`images.unoptimized: true`). If Open Library is slow or down, covers and search fail. The app still works for manual entries.
- **`npm run start` is broken** under static export (see Local development). The script was left unchanged.
- **Lint fixes.** `npm run lint` failed on `main` with two errors. This branch fixes them in `ClientOnly` and `BookSearchInput`. Behavior should be the same. Test the book search once after deploying.
- **Not done:** no custom domain (add one later in the project's **Custom domains** tab), no `_headers` or `_redirects` file, no analytics.
