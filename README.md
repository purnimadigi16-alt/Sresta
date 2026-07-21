# Sresta Ecommerce Website

A static ecommerce landing page for Sresta, featuring devotional books, gemstones, rudraksha malas, rudrakshas, spatika lingas, salagramas, and thulasi malas.

## Files

- `index.html` — homepage with site sections and cart interaction
- `styles.css` — visual styling for layout, product cards, and cart panel
- `script.js` — product catalog, search, cart logic, and checkout interaction

## Local preview

Open `index.html` in your browser or use a simple static server:

- With Python 3:
  ```powershell
  python -m http.server 8000
  ```
  Then visit `http://localhost:8000`.

## Publish live

The site is ready to publish as a static website. Recommended options:

1. **GitHub Pages**
   - Initialize a git repo in this folder.
   - Commit all files.
   - Push to GitHub.
   - Enable GitHub Pages from repository settings, using the `main` branch or `gh-pages` branch.

2. **Netlify**
   - Drag-and-drop this folder to Netlify Drop.
   - Or connect your GitHub repo and deploy automatically.

3. **Vercel**
   - Create a new project and point it to the repository.
   - Deploy as a static site.

## Contact

For custom product updates, modify `products` in `script.js` and adjust the content in `index.html`.
