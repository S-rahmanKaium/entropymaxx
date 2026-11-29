# entropymaxx — browser + terminal portfolio

This package preserves your uploaded HTML portfolio and adds a static terminal version.

## Files

- `index.html` — your original browser portfolio, unchanged.
- `terminal.txt` — the static terminal-friendly version.
- `worker.js` — Cloudflare Worker gateway:
  - browser requests are proxied to GitHub Pages;
  - `curl` requests to `/` receive the plain-text portfolio.

## Free deployment plan

### 1. Publish the website on GitHub Pages

1. Create a GitHub repository, e.g. `entropymaxx`.
2. Upload `index.html` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Your site will be available at `https://YOUR-USERNAME.github.io/REPOSITORY/`.

### 2. Configure the Worker

Open `worker.js` and replace:

```js
const SITE_ORIGIN = "https://YOUR-USERNAME.github.io";
```

For a GitHub *project* site, include the repository path:

```js
const SITE_ORIGIN = "https://YOUR-USERNAME.github.io/REPOSITORY";
```

For a GitHub *user* site (`YOUR-USERNAME.github.io` repository), use only the origin.

### 3. Deploy on Cloudflare

1. Create/sign in to a Cloudflare account.
2. Open **Workers & Pages → Create → Worker**.
3. Choose **Deploy**, then open **Edit code**.
4. Replace the starter code with the contents of `worker.js`.
5. Save and deploy.
6. Use the assigned `https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev/` address.

No custom domain is required for this `workers.dev` address.

## Test

Browser:

```bash
curl -A "Mozilla/5.0" https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev/
```

Terminal version:

```bash
curl https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev/
```

The first command imitates a browser user-agent and should return your HTML page.
The second should return the plain-text terminal portfolio.

## Notes

- The terminal output is deliberately static: no animation.
- GitHub Pages hosts the original HTML; the Worker provides the single URL that chooses the response.
- If you later add images, CSS files or other assets, keep their paths relative to the site root or verify them through the Worker proxy.
- The Worker code is a starter template. Replace the placeholder GitHub Pages origin before deployment.
