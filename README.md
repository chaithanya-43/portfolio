# Chaithanya's portfolio

A personal portfolio for Chaithanya, a full-stack developer working with Python and JavaScript. It features an interactive 3D sculpture, a skills explorer, project case studies, and a contact form.

## Selected projects

| Project | What it does |
| --- | --- |
| [FINTRACE](https://github.com/chaithanya-43/FINTRACE) | Tracks financial fraud cases, evidence, and recovery steps. |
| [FINTRACE Phase 2](https://github.com/chaithanya-43/FINTRACE-Phase2) | Adds a multilingual, voice-first reporting flow and on-device OCR. |
| [PaisaMitra](https://github.com/chaithanya-43/PaisaMitra) | Drafts bookkeeping entries from voice, text, or receipts for the owner to review. |
| [PriceLens](https://github.com/chaithanya-43/web-scraping-product-price-analysis-system) | Compares prices from public product pages and saves each analysis. |

## Run locally

The site uses Vite, vanilla JavaScript, Three.js, GSAP, and locally bundled Fontsource fonts. The production build was checked with Node.js 24.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To build and preview the production bundle, run:

```sh
npm run build
npm run preview
```

Vite writes the static build to `dist/`.

## Edit the site

- `index.html` lays out the portfolio and contact form.
- `src/data.js` contains the profile, skills, case studies, and journey entries.
- `src/main.js` connects the page interactions and handles form submission.
- `src/scene.js` and `src/skills.js` implement the two Three.js scenes.
- `src/style.css` and `src/extras.css` contain the site styles.
- `public/images/` contains project artwork.

## Contact form

The browser sends submissions to FormSubmit. Activate the endpoint using the link FormSubmit emails to the configured recipient before relying on form delivery. If the request fails or times out after 65 seconds, the form offers a direct email link. If you reuse this project, update the submission endpoint and email fallback in `src/main.js`, and update the visible email links in `index.html`.
