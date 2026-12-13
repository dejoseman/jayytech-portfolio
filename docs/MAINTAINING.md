# Maintaining the JayyTech portfolio

This site is a static React + Vite single-page app deployed on Vercel. All content that changes over time lives in three small data files, so adding a project or a certificate never needs a redesign.

| What | File |
|---|---|
| Projects (featured, all projects, detail dialogs) | `src/data/projects.js` |
| GitHub facts per project (last update, language, licence) | `src/data/github-metadata.json` (generated) |
| Certifications & qualifications | `src/data/certifications.js` + `public/certificates/` |
| About, skills, services, experience | `src/data/profile.js` |

---

## 1. How projects work

**Curated registry + build-time GitHub metadata.** Descriptions are written by hand from each repository's code and README, and stored in `src/data/projects.js`. A script adds factual metadata from the GitHub API to `src/data/github-metadata.json`, which is committed to the repo.

Why this design:
- **No token in the browser.** The site never calls GitHub at runtime, so there is nothing to leak and no rate limit for visitors.
- **Works when GitHub is down.** The metadata is a committed file. If the sync script cannot reach GitHub, it leaves the file as it is.
- **Nothing publishes itself.** A new repository appears on the site only after you add an entry for it.

### Refresh GitHub metadata

```bash
npm run sync:github      # rewrites src/data/github-metadata.json
npm run check:github     # report only; exits 1 if a repo needs a decision
```

`GITHUB_TOKEN` is optional. Set it in your shell only if you hit the API rate limit, using a fine-grained token with read-only access to public repositories. Never put it in `.env` files that Vite reads (`VITE_*`), because those end up in the browser bundle.

On some networks Node needs `NODE_USE_ENV_PROXY=1` to use the system proxy.

The `Portfolio repo review` GitHub Actions workflow runs the check every Monday. It fails, listing the repositories, when one needs review. It never changes anything.

### Add a project

1. Run `npm run check:github`. New repositories are listed.
2. Read the repo's code (not only its README). Describe only what is implemented. Put planned work nowhere, or in a separate `roadmap` field if you want to show it.
3. Add an entry to `projects` in `src/data/projects.js` (copy an existing one). Required fields: `slug`, `repo`, `title`, `subtitle`, `category`, `status`, `summary`, `problem`, `solution`, `features`, `stack`, `role`.
4. `liveUrl`: only a deployment you have opened and checked. Otherwise use `null`. The card then shows just the details and GitHub buttons.
5. `cover.icon` (`inventory`, `film`, `sprout`, `network`, `layout`) and `cover.hue` (0–360) style the branded cover. To add an icon, add it to `COVER_ICONS` in `src/components/ProjectShowcase.jsx`.
6. Run `npm run sync:github` and then `npm run build`.

### Choose featured projects

Set `featured: true` and write a one-line `featuredReason` (kept in the data for your own records). Three featured projects fill one desktop row. Choose on technical depth, completeness, originality and how well the repo is documented.

### Exclude a repository

Add it to `EXCLUDED_REPOS` in `src/data/projects.js` with the reason. The check then stops flagging it. Forks, tutorials and client work you cannot show belong here.

### Categories

`PROJECT_CATEGORIES` in `src/data/projects.js`. A category tab appears only when at least one project uses it. A search box appears automatically once there are 9 or more projects.

### Deep links

Every project dialog has a shareable URL: `https://jayytech-portfolio7.vercel.app/#project-<slug>`.

---

## 2. Certifications & qualifications

The **Certifications** section and its menu link stay hidden until at least one credential is approved. No placeholder certificates are ever shown.

### Add a certificate

1. **Keep the original private.** Leave it in Google Drive, or put a local copy in `certificates-inbox/`, which git ignores. Never link to a private Drive file and never change the folder's sharing.
2. **Read the document itself**, not the file name. Copy the title, issuer, date and credential ID exactly as printed. Leave anything not printed as `null`.
3. **Classify it honestly** with `kind`: `professional`, `academic`, `diploma`, `training`, `course`, `development` or `award`. A course-completion certificate is not a professional certification.
4. **Privacy review.** Look for: student or registration numbers, dates of birth, home addresses, signatures, and QR codes or barcodes that lead to private records. If any appear, make a **redacted display copy** (cover the area with a solid block, then export a new image) and set `redacted: true`. Never edit the original.
5. **Export web copies** into `public/certificates/`:
   - display image: WebP, about 1500px on the long side (or a checked PDF)
   - thumbnail: WebP, about 640px wide, in `public/certificates/thumbs/`
   - `scripts/make-display-copy.py` does both and can mask areas, for example:
     `python scripts/make-display-copy.py original.jpg public/certificates/x.webp --mask 0.06,0.03,0.34,0.10 --label "serial removed" --thumb public/certificates/thumbs/x.webp`
6. **Add the entry** to `certifications` in `src/data/certifications.js`. The schema is documented at the top of the file. Set `approved: true` only when you are happy for it to be public.
7. `verifyUrl` must be the issuer's own verification page. Set `verified: true` (which shows the "Verified with issuer" badge) only after you have used that page to confirm the credential.

### Grouped credentials

Many certificates from one programme (for example the 43 Aptech Certified Trainer certificates) share a `group` key. They appear as **one card** that lists every subject, and its viewer steps through each certificate. The group's title, issuer, explanatory note and thumbnail are set in `CREDENTIAL_GROUPS`. Add a certificate to a group by giving it the same `group` value.

### Current inventory (reviewed 12 Dec 2026)

- Source: Google Drive folder "MY APTECH CERTIFICATIONS", 46 files.
- 45 unique credentials. `ChatGPT-certificate-V2XE2FGL(1).pdf` is a byte-identical copy of the other ChatGPT file.
- Advanced Diploma in Software Engineering (Aptech, issued 28 Oct 2024, Credit). Serial number masked.
- Master of ChatGPT (Coursiv, 1 May 2026, ID V2XE2FGL). The ID is published, as it is on the CV.
- 43 × Aptech Certified Trainer (03 Jun 2026, ACE-Onitsha-1). Serial numbers masked. These certify competence to **teach** each subject under Aptech's internal procedure. They are not vendor certifications (Cisco, EC-Council, etc.), and the site says so.

### Update or remove one

Edit or delete its entry, and delete its files from `public/certificates/` if it is removed.

---

## 3. Design system

- **Tokens:** `src/styles/tokens.css`. Light values sit in `:root` and dark overrides under `[data-theme="dark"]`. Visitors get dark by default (`DEFAULT_THEME` in `src/hooks/useTheme.js` and the boot script in `index.html` must agree); their own toggle choice is saved and always wins. Change colours there, never inside components.
- **Contrast:** every text colour has been checked against `--bg`, `--surface` and `--surface-2` (WCAG AA, 4.5:1). `--border-input` is the ≥3:1 boundary for form fields. Re-check any colour you change, for example with a contrast checker.
- **Type:** Geist (UI and display) and Geist Mono (labels), self-hosted via `@fontsource-variable/*` (OFL licence). No Google Fonts request.
- **Theme:** `index.html` sets the theme before first paint. A visitor's explicit choice is saved under `jt-theme-choice` and always wins. First-time visitors get dark.
- **Motion:** elements with `data-reveal` fade in once (`src/hooks/useReveal.js`). Everything is visible immediately under `prefers-reduced-motion` or without IntersectionObserver.
- **Layout:** sections live in `src/components/sections/`. Shared styles are in `src/components/portfolio.css`.

### Regenerate the 3D hero artwork

The sculpture is an original three.js model (`scripts/art/scene.html`), rendered offline to still images. The live site never loads three.js.

```bash
npm i --no-save three@0.187.0
pip install playwright pillow && python -m playwright install chromium
python scripts/art/render.py   # writes src/assets/art/sculpture-{light,dark}-{440,880}.webp
```

Edit the colours, materials or camera at the top of `scene.html` and re-run.

## 4. Run, build, deploy

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

Environment variables (EmailJS, links) are listed in `.env.example`. Set them in Vercel under Project → Settings → Environment Variables.

**Deploy:** Vercel builds automatically from the GitHub repository. Merge the feature branch into `main` and push, and Vercel deploys it. Preview deployments are created for other branches.

If the domain changes, update it in `index.html` (canonical, Open Graph, JSON-LD), `public/sitemap.xml` and `public/robots.txt`.
