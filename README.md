# Musa Galiwango | Portfolio

Personal portfolio website for Musa Galiwango, a software developer and data analyst based in Uganda.

Live site: https://musagaliwango.com

## Features

- Responsive layout (desktop, tablet, mobile) with a mobile navigation menu
- Three colour themes (light, dark, umber), saved in `localStorage`
- Project showcase with role, scope and limitations for each project
- FAQ section built with native `<details>` elements (no JavaScript)
- Contact section with WhatsApp and email links
- Accessible by default: skip link, visible focus styles, ARIA labels, reduced-motion support
- SEO and sharing: meta description, canonical URL, Open Graph and Twitter tags, JSON-LD structured data

## Tech stack

- HTML5
- CSS3 (custom properties, grid, flexbox)
- Vanilla JavaScript
- Google Fonts: DM Sans and Playfair Display

No build step or dependencies are required.

## Project structure

```
portfolio/
├── index.html
├── og-image.png
├── favicon.svg
├── favicon-32.png
├── apple-touch-icon.png
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/
│   └── (project screenshots, .webp)
├── work/
│   └── markethub.html
└── README.md
```

## Run locally

Paths in the HTML start with `/`, so serve the folder rather than opening `index.html` directly.

```bash
git clone https://github.com/mashab246/portfolio.git
cd portfolio
python -m http.server 8000
```

Then open http://localhost:8000.

Alternatively, use the **Live Server** extension in VS Code.

## Customise

| What | Where |
|---|---|
| Colours and themes | `:root` and `[data-theme]` blocks at the top of `css/styles.css` |
| Fonts | Google Fonts link in the `<head>` of `index.html` and `--serif` / `--sans` in the CSS |
| Projects | `#projects` section of `index.html` |
| WhatsApp number | The `wa.me` link in `#contact` (country code, no `+` or spaces) |
| Share preview image | `og-image.png` (1200 x 630 px) |

## Deploy

### GitHub Pages

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`.
4. Add the custom domain `musagaliwango.com` and create the DNS records GitHub shows you.

### Netlify

Drag the project folder into the Netlify dashboard, then set the custom domain.

## Pre-launch checklist

- [ ] Replace the WhatsApp number placeholder
- [ ] Confirm the Role, Built and Limitation lines for each project
- [ ] Edit the FAQ answers
- [ ] Finish `work/markethub.html`
- [ ] Add real project screenshots in `images/`
- [ ] Confirm `og-image.png` and all favicons load
- [ ] Test at 375px width and in all three themes
- [ ] Run Lighthouse and aim for 90+ in every category

## Contact

- Email: musagaliwango64@gmail.com
- GitHub: https://github.com/mashab246
- LinkedIn: https://www.linkedin.com/in/galiwango-musa/

## Licence

Copyright © 2026 Musa Galiwango. All rights reserved. Please don't copy the content or design without permission.
