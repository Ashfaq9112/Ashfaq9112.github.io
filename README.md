# Ashfaq Ahamed U — Portfolio

A single-page, dark "terminal" themed portfolio built with plain HTML, CSS and JS — no build step required.

## Project structure

```
index.html              ← page skeleton (sections are filled in by JS)
assets/
  css/style.css          ← all styling + 6 accent-color themes
  js/data.js              ← ALL CONTENT LIVES HERE — edit this to customize
  js/main.js              ← rendering + interactions (typing effect, nav,
                             theme switcher, project filters, etc.)
  Ashfaq_Ahamed_Resume.pdf ← downloadable resume (linked from the hero button)
```

## Customizing content

Open `assets/js/data.js` and edit the `portfolioData` object:

- `hero` — name, rotating role titles, summary, button links
- `about` — bio paragraphs and quick facts
- `skills` — categories + tag lists
- `experience` — timeline entries (role, company, period, bullet points)
- `projects` — project cards (title, description, tech tags, GitHub/demo links).
  Leave `github` or `demo` as an empty string `""` to hide that button.
- `education`, `achievements`, `certifications`
- `contact` — email + social links

No HTML editing needed for content changes — just save `data.js` and refresh.

## Customizing look & feel

- **Accent color**: click the colored dots in the sidebar (or mobile menu) —
  your choice is remembered. To change the *default*, edit `data-theme="teal"`
  in `index.html` (options: `teal`, `green`, `amber`, `violet`, `pink`, `blue`).
- **New theme color**: add a new `html[data-theme="..."]` block in
  `assets/css/style.css` (top of file) and a matching `.theme-dot[data-theme="..."]`
  rule, then add it to the `themeDots` arrays in `main.js`.
- **Fonts / spacing / layout**: all controlled via CSS variables at the top of
  `assets/css/style.css`.
- **Background "matrix rain" effect**: tweak or remove in the
  `setupMatrixRain()` function in `main.js`.

## Previewing locally

Just open `index.html` in any browser (double-click it). Everything is
self-contained — no server needed.

## Deploying to GitHub Pages

See the deployment guide provided in chat, or:

1. Create a new GitHub repo named `<your-username>.github.io`.
2. Push this folder's contents to the `main` branch.
3. In the repo **Settings → Pages**, set source to `main` / `root` (this is
   often automatic for `<username>.github.io` repos).
4. Visit `https://<your-username>.github.io` after a minute or two.
