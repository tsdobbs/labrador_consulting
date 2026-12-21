# Labrador Consulting — website

Static(ish), single-page marketing site for Labrador Consulting, served from GitHub Pages.
No dependencies or build: plain HTML, CSS, and a small vanilla-JS enhancement layer.

Live URL: <https://www.labradorconsulting.net>

## Project structure

```
.
├── index.html            # Main page
├── 404.html              # Custom not-found page (GitHub Pages uses this automatically)
├── robots.txt            # Crawler policy
├── .nojekyll             # Tells GitHub Pages to serve files as-is (no Jekyll processing)
└── assets/
    ├── css/style.css     # All styles (design tokens at the top)
    ├── js/main.js        # Nav toggle, scroll reveal, footer year — optional enhancement
    └── img/
        ├── labrador_lambda.svg  # Header mark + browser tab icon
        └── og-card.png          # Social share image
```
