# Loser-Launcher Website

Minimalist static one-page showcase for **Loser-Launcher**, built with pure HTML, CSS, and minimal vanilla JavaScript. No frameworks, no external trackers, and no ads.

## Custom Visual Assets

Place your images inside `assets/`:

1. **Hero Banner** — `assets/hero-banner.jpg`
   - Recommended aspect ratio: `16:9` (e.g., `1920x1080`).
   - Blends naturally into the dark page background beneath the hero headline and buttons.
   - Falls back gracefully if missing.

2. **Launcher Screenshot** — `assets/launcher-preview.png`
   - Shown inside the overlapping desktop app window showcase below the hero.
   - When this file is missing, the page automatically displays a clean built-in CSS launcher mockup instead.

## Enable GitHub Pages

1. Push this repository to GitHub.
2. Open the repository's **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. After a minute, the site will be live at `https://<username>.github.io/<repo>/`.

## Local Preview

Open `index.html` directly in a browser, or run any static file server from this directory:

```bash
python -m http.server 8000
```
