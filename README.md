# Prince Mishra · Portfolio

[Live site](https://princemish.github.io/portfolio/) · [Résumé](https://princemish.github.io/portfolio/Prince%20resume.pdf)

## Run locally

Run `python -m http.server 8000` from this directory and open http://localhost:8000/. React, fonts and technology icons are served locally. There is no build step.

## Project notes

- [Hostel Management System](docs/hostel.md) covers room requests and allocations in PHP and MySQL.
- [Multiple Disease Prediction](docs/prediction.md) describes the Python classifier selection workflow.

These notes describe separate academic projects. This repository contains the portfolio source.

## Architecture

- `index.html` supplies the first paint, social metadata and structured data. Keep its header and introduction aligned with the React components in `app.js`.
- `doom-wallpaper/` isolates the portrait animation. The poster uses responsive AVIF images and a WebP fallback. Motion pauses outside the viewport.
- `style.css` controls layout and reduced-motion preferences. The cursor highlight runs only with a fine pointer outside the intro.
- GitHub activity loads near the viewport using GitHub’s public repositories API and github-contributions-api.jogruber.de. A one-hour cache and dated snapshot keep the section usable offline.
- `Prince resume.pdf` and `resume-preview.png` should be updated together. The share card is a separate 1200 × 630 JPEG.

## Release checks

Test project filters, skill links, Ctrl or Command + K, keyboard focus and the résumé dialog. Check both narrow and wide screens, then verify the animated and reduced-motion versions. Confirm the canonical URL, sitemap and social image match the deployment path.
