# Sumesh Mohan — Portfolio

A static portfolio site built with plain HTML, CSS and vanilla JavaScript (no build step, no dependencies).

## Structure
```
.
├── index.html
├── css/style.css
├── js/script.js
└── images/          (optional — add a real photo/screenshots here)
```

## Before you publish
1. Open `index.html` and update the `#contact` section:
   - Replace `your.email@example.com` and the phone number with your real ones.
   - Replace the `#` links for LinkedIn and GitHub with your real profile URLs.
2. The contact form is static (front-end only). To make it actually send messages, connect it to a service like
   [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com) — both work with plain HTML forms and
   have free tiers.
3. Optional: drop a real photo into `images/` and swap it in for the terminal-card illustration in the hero if
   you'd like a personal photo instead of the code-styled visual.

## Run it locally
Just open `index.html` in a browser — or, for a local server:
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Host it for free on GitHub Pages

1. **Create a repository** on GitHub, e.g. `sumesh-mohan.github.io` (using this exact
   `<username>.github.io` naming gives you a live site at the root domain) — or any other repo name,
   e.g. `portfolio`.

2. **Push this project** to it:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to your repository on GitHub → **Settings** → **Pages**.
   - Under "Build and deployment", set **Source** to `Deploy from a branch`.
   - Set **Branch** to `main` and folder to `/ (root)`, then **Save**.

4. **Visit your site:**
   - If your repo is named `<username>.github.io`, it will be live at:
     `https://<username>.github.io/`
   - Otherwise, it will be live at:
     `https://<username>.github.io/<repo-name>/`
   - It usually takes 1–2 minutes for the first deploy to go live.

5. **Future updates** — just commit and push again:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push
   ```
   GitHub Pages redeploys automatically on every push to `main`.

## Notes
- Fully responsive down to small mobile widths.
- Respects `prefers-reduced-motion` (disables typing/scroll animations for users who request less motion).
- No external image dependencies — all visuals are hand-built SVG/CSS, so nothing will ever 404.
