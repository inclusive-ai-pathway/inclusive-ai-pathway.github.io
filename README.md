# Inclusive AI Pathway website

The website for **Inclusive AI Pathway**, an inclusive AI competition pathway for women with disabilities in Vietnam (Vietnamese name: Lộ trình AI hòa nhập cho phụ nữ khuyết tật). It is funded by the Elsevier Mathematical Sciences Sponsorship Fund.

The site is plain HTML, one CSS file and one small JavaScript file. There is no build step and no framework. GitHub Pages serves it directly from the repository root.

## Pages

Vietnamese is the default language and lives at the repository root. Each page has an English counterpart with the same file name in `en/`.

- `index.html`: home page
- `pathway.html`: the three stages, judging criteria and FAQ
- `learn.html`: free starter resources
- `lesson-0.html`: a short first lesson on machine learning models
- `join.html`: eligibility, cost and how to register interest
- `accessibility.html`: accessibility statement
- `about.html`: project, principal investigator, funder and privacy
- `404.html`: page not found (Vietnamese, with an English note; uses root-absolute paths)
- `en/*.html`: English versions of the pages above
- `vi/index.html`: redirect from the old Vietnamese address to the home page

## Editing

- Shared styles are in `assets/css/style.css`. Colours are set as custom properties on `:root`.
- Display settings (text size, high contrast, dyslexia-friendly spacing) are in `assets/js/a11y.js`.
- Icon: `assets/favicon.svg`.
- Use relative links only, so the site works from the domain root. Pages in `en/` link to shared assets with `../assets/`. The language switch on each page links to the same page in the other language.
- Each page has one `h1`, a skip link and the same header and footer. When you change a shared part, update every page.
- Dates or details not yet decided should read "to be announced". Do not add placeholder text.

## Preview locally

From the repository root, start a simple web server:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.
