# BSCP Notes

Personal study notes for the Burp Suite Certified Practitioner (BSCP) exam,
built as a static site so it's easy to browse and easy to keep growing as
more modules get covered.

## Structure

```
index.html              → homepage, lists all modules
modules/api-testing.html → Module 01: API Testing (recon → SSPP)
assets/style.css         → shared styles
assets/script.js         → TOC scrollspy, copy buttons, progress bar
```

## Adding the next module

1. Duplicate `modules/api-testing.html` as a starting template.
2. Update the `<title>`, the `.module-head` block, and the sidebar `.toc` links.
3. Add a new card for it on `index.html` (copy an existing `.card` block and
   point its link at the new file).

## Publishing on GitHub Pages

1. Create a new repo (e.g. `bscp-notes`) and push everything in this folder
   to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial BSCP notes site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/bscp-notes.git
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Build and deployment → Source** → set to
   **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
3. Site goes live at `https://<your-username>.github.io/bscp-notes/`
   (may take a minute or two on first deploy).

No build step, no dependencies — it's plain HTML/CSS/JS, so it'll just work
as-is on Pages.
