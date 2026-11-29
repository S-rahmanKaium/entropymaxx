# entropymaxx — A Portfolio in Two Interfaces

A personal portfolio with two ways to explore it:

- **Browser:** A minimal, experimental portfolio website.
- **Terminal:** A colour-coded portfolio response accessible directly through `curl`.

Built with HTML, CSS and JavaScript, hosted on GitHub Pages and routed through a Cloudflare Worker.

## Live

| Interface | URL |
|---|---|
| Browser portfolio | https://s-rahmankaium.github.io/entropymaxx/ |
| Terminal portfolio | `curl https://entropymaxx.standerstate098.workers.dev/` |
| Cloudflare Worker | https://entropymaxx.standerstate098.workers.dev/ |

## Try it yourself

No browser required. Open a terminal and run:

```bash
curl https://entropymaxx.standerstate098.workers.dev/
```

The response is a static, ANSI-coloured terminal portfolio with formatted sections, project information and contact details.

To get the output without ANSI colours:

```bash
curl "https://entropymaxx.standerstate098.workers.dev/?plain=1"
```

To retrieve the browser HTML through the same endpoint:

```bash
curl -A "Mozilla/5.0" https://entropymaxx.standerstate098.workers.dev/
```
### Windows

The terminal portfolio also works on Windows 10 and Windows 11.

Open PowerShell, Windows Terminal, or Command Prompt and run:

```powershell
curl.exe https://entropymaxx.standerstate098.workers.dev/
```

For plain-text output without ANSI colours:

```powershell
curl.exe "https://entropymaxx.standerstate098.workers.dev/?plain=1"
```

**Note:** Use `curl.exe` in PowerShell to call the actual curl executable instead of its historical `curl` alias.

Modern Windows Terminal and PowerShell support ANSI colour sequences.
## How it works

The project uses two services:

**1. GitHub Pages**

Hosts the original portfolio website.

**2. Cloudflare Workers**

Acts as a gateway between visitors and the portfolio.

It checks the incoming HTTP User-Agent:

- If the request comes from `curl`, it returns the terminal version.
- Otherwise, it proxies the request to the GitHub Pages website.

This allows both interfaces to use a single Worker URL without requiring a custom domain.

## Project structure

```text
entropymaxx/
├── index.html     # Browser portfolio
├── terminal.txt   # Static terminal content reference
├── worker.js      # Cloudflare Worker gateway
└── README.md      # Project documentation
```

## Deployment

Want to build your own version? Follow these steps.

### 1. Fork or clone the repository

```bash
git clone https://github.com/S-rahmanKaium/entropymaxx.git
cd entropymaxx
```

### 2. Deploy the website using GitHub Pages

1. Push the project files to your GitHub repository.
2. Open **Settings → Pages**.
3. Under Build and deployment, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)`.
5. Save your settings.

Your website will be available at:

```text
https://YOUR-USERNAME.github.io/REPOSITORY/
```

### 3. Configure the Cloudflare Worker

Open `worker.js` and update `SITE_ORIGIN` to match your GitHub Pages address.

For example:

```js
const SITE_ORIGIN = "https://s-rahmankaium.github.io/entropymaxx/";
```

For your own project, replace the username and repository name accordingly.

**Important:** Keep the repository path for GitHub Pages project sites. Do not use only the domain origin.

### 4. Deploy the Worker

1. Create a Cloudflare account.
2. Open **Workers & Pages**.
3. Select **Create → Start with Hello World**.
4. Deploy the Worker.
5. Open **Edit code**.
6. Replace the starter code with your updated `worker.js`.
7. Click **Deploy**.

Cloudflare will provide a `workers.dev` URL.

No custom domain or Wrangler installation is required for this dashboard-based deployment.

## Technology

- HTML5
- CSS3
- JavaScript
- GitHub Pages
- Cloudflare Workers
- HTTP / User-Agent detection
- ANSI terminal escape sequences

## Design philosophy

A portfolio doesn't have to exist only in a browser.

This project explores a small idea: presenting the same identity through two different interfaces — a visual website and a command-line response.

No unnecessary frameworks. No build process. Just a lightweight experiment.

---

**Still becoming.**

[GitHub](https://github.com/S-rahmanKaium)
