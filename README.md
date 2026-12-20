# wscuello.github.io

Personal academic website for William S. Chang-Cuello.

The site is static HTML, CSS, and JavaScript. No build step, frameworks, fonts, or external artwork downloads are needed. Open index.html in a browser to preview.

## Update an existing GitHub Pages repository

Download and unzip this package, then replace or add these five files at the same paths in your original repository:

- index.html
- assets/css/style.css
- assets/img/retro-overworld.png (new)
- scripts/retro.js (new)
- header.html (fixes an older CV link)

Keep the other existing files, including assets/files/WSC_CV.pdf, the photos, research figures, sitemap, and Google verification file. They are also included in this ZIP for convenience.

Commit and push to the branch serving GitHub Pages. Check the live homepage and the older research.html, teaching.html, and contact.html redirects.

## Customize

The five academic destinations are in index.html: About, Research, Publications, Teaching, and Contact. Edit their contents directly. Only the selected destination is displayed; CV links open a new tab. The colors and responsive layouts are in assets/css/style.css. The original pixel landscape is in assets/img/retro-overworld.png, and CSS :target displays the selected destination; scripts/retro.js highlights the active menu item.
