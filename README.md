# Connor R. Humphries — personal research portfolio

This redesign uses static HTML, CSS and a small vanilla JavaScript theme control. No build step, dependencies or change to the existing static hosting arrangement is required.

## Pages
- `index.html` — introduction, mission, goals, research, experience, honours
- `research.html` — selected research, with individual case studies (`pcmd.html`, `sbois.html`, `biomimetics.html`, `tasking.html`)
- `publications.html` — journal contributions, posters and talks
- `experience.html` — research, industry, international collaboration, education
- `beyond.html` — athletics, leadership and outreach
- `cv.html` and `resume.pdf` — public academic record and concise résumé

## Replace image placeholders
Each image slot is intentionally labelled with the desired real image. Save images to `assets/`, then replace the markup inside a slot with an image element while keeping the `slot` container for responsive sizing. Example:

```html
<div class="slot large">
  <img src="assets/satellite.jpg" alt="Optical observation satellite orbiting Earth">
</div>
```

Update the adjacent figure caption where applicable. Suggested images: satellite or SSA capture, FAI/SBOIS output, a jumping spider, animal eye anatomy, KASI research photo, Magellan Aerospace photo, ESA Academy group photo, and personal athletic photographs. Use photos or research imagery that you have permission to publish; check confidentiality for industry imagery.
 
## Colour schemes
Field Notes (default): warm paper, forest green, and terracotta. Midnight: dark green/charcoal with mint and warm accents. The header button switches schemes and stores the preference in local storage. Theme values are in the top of `style.css`.

## Preview locally
Run `python -m http.server 8000` in the site directory and visit `http://localhost:8000`.

## Maintenance
Content is based on the public CV and December 2026 Common CV draft, with current MSc status and exploratory biomimetic research direction. Confirm the bibliographic details, mission statement, research goals, dates and asset permissions before production publication. The new public résumé PDF excludes email, phone number, home address, and other private contact details. Do not publish the unredacted Common CV. The original PDF still exists in historical commits and on unchanged branches; removing it from the new branch alone does not erase it from Git history.
