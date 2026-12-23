# Loser-Launcher Website

Minimalist static one-page website for **Loser-Launcher**, built with pure HTML, CSS, and a few lines of vanilla JavaScript. No frameworks, no external trackers, and no ads.

## Custom Hero Banner

Place your custom 3D voxel key art at:

```text
assets/hero-banner.jpg
```

- Recommended aspect ratio: `16:9` (e.g., `1920x1080`).
- Once added, it automatically fades in behind the hero's dark gradient overlay.
- Before the image is present, the page gracefully falls back to a calm dark textured backdrop without showing a broken image icon.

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
