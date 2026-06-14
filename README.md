# Quiet — Dark edition (GitHub Pages site)

This is a **standalone, dark-only** version of the Quiet ADHD reset journal,
ready to host on GitHub Pages. Because there is **no light page anywhere in this
repo**, it is impossible for the wrong theme to ever load. The dark journal is
the home page, so your link is just the clean repo root.

## Files
- `index.html` — the dark journal app (this is the home page)
- `manifest.webmanifest` — makes it installable / add-to-home-screen
- `sw.js` — offline service worker (works with no connection)
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.png` — app icons

## How to publish (about 3 minutes)
1. Create a **new** GitHub repository (e.g. `quiet-dark`).
2. Upload **all the files in this folder** to the repo (drag them into the
   "Add file → Upload files" box, then Commit).
3. Go to the repo's **Settings → Pages**.
4. Under "Build and deployment", set **Source: Deploy from a branch**, branch
   **main**, folder **/ (root)**, and Save.
5. Wait ~1 minute. Your site appears at:
   `https://YOUR-USERNAME.github.io/quiet-dark/`
6. Tick **"Enforce HTTPS"** on that same Pages settings screen.

That `https://...github.io/...` address always has a valid security certificate,
so it avoids the SSL error you saw with a custom domain.

## Share / use it
- Send buyers the link above. It opens the dark journal in any browser.
- On a phone: open the link → browser menu → **Add to Home Screen**. It then
  opens full-screen like an app and works offline.

## Updating later
If you change `index.html`, update the version in **two** places so everyone gets
the new copy:
- in `sw.js`: change `quiet-dark-v1` → `quiet-dark-v2`
- in `index.html`: change `sw.js?v=1` → `sw.js?v=2`

## Notes
- Customer entries are stored privately on each person's own device and are
  never affected by site updates.
- This dark site is completely separate from your light files — updating one
  never touches the other.
