# Abdullah — Academic & Professional Portfolio

An original navy, gold and ivory static portfolio. No database, paid services, Google OAuth, API keys, external fonts or JavaScript libraries are required. Built with semantic HTML, CSS, vanilla JavaScript and original SVG project artwork.

## Run locally (Windows / macOS / Linux)

1. Extract the ZIP. Open the `abdullah-portfolio` folder in VS Code.
2. Double-click `index.html` for immediate offline preview, or run `npm run dev` with Node.js 18+ installed (no npm install required).
3. Open http://localhost:3000 . Press Ctrl+C to stop.
4. Run `npm test` to validate local links and asset references.

## Free deployment

### Vercel

Import this repository root as a Vercel project. The included `vercel.json`
selects Vercel's static “Other” preset and serves the tracked HTML pages and
`assets/` directly from the repository root. No build step, environment
variables or framework settings are required.

### GitHub Pages

Create your own public repository (for a user site, name it `<username>.github.io`). Upload the **contents** of this folder, preserving `assets/` and `.nojekyll`. In Settings → Pages select Deploy from a branch → main → / (root), then Save. The site uses relative paths and also works in a repository subdirectory. You may use the free subdomain provided by GitHub. This is a personal academic portfolio, not an e-commerce site. Cloudflare Pages or Vercel static hosting are alternatives; no framework or build command is necessary. Hosting plans and limits can change.

## Edit / maintain

- `index.html`: homepage; `about.html`: biography, education, skills.
- `research.html`: ten studies and publication record; add a DOI/link only when real. Filters use `data-category`.
- `experience.html`: founder and trainer experience; internship is explicitly proposed until officially confirmed.
- `projects.html`: project portfolio; original graphic illustrations are not actual screenshots.
- `credentials.html`: selected certifications and honours; `insights.html`: short research reflections.
- `contact.html`: mailto-based contact form and public professional email.
- `cv.html`: public CV; `assets/Abdullah-Public-CV.pdf`: downloadable public summary. When editing the CV, replace the PDF using the Print CV button and Save as PDF.
- `assets/style.css`: design tokens at top; `assets/site.js`: navigation, filters, contact and print.
- `assets/portrait.webp`: portrait extracted from the supplied CV; replace with a higher-resolution approved image if available.

## Before publishing

Review the public email, LinkedIn link and external project links. Confirm the internship status, certificate dates, and project descriptions. The public CV intentionally excludes private phone, street address, academic documents, signatures and identity details. The thesis is not a peer-reviewed article, and the ten studies are proposed/in preparation. No publication metrics or unconfirmed institutional affiliation are claimed. Confirm permission before publishing certificates, collaborator names, research data or police-related material. The contact form opens an email draft, not a server-side submission. No admin dashboard is included; edit files directly. No domain has been registered and no site has been deployed. Once the actual URL is available, add canonical URLs and a sitemap with that domain and submit it to Search Console.

## Reference / design decisions

Reference repository: https://github.com/Anwar0904/personal-portfolio (reviewed README and Home.tsx). Its component-oriented portfolio, featured work, expertise, biography, notes and contact flow informed the structure. The supplied navy/gold academic screenshot informed the colour palette, serif typography, round portrait and quick navigation cards. This project is newly written; it does not copy the reference's source code, identity or assets. The reference live site could not be retrieved during preparation. Static architecture was selected to avoid backend, PostgreSQL and OAuth setup, and allow direct offline use.
