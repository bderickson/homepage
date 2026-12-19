# homepage

[![CI](https://github.com/bderickson/homepage/actions/workflows/ci.yml/badge.svg)](https://github.com/bderickson/homepage/actions/workflows/ci.yml)

Live at [derickson.me](https://derickson.me).

Brian Derickson's personal homepage: two static pages (`/` and `/work/`), rendered at build time with Vite + TypeScript. It ships no client-side JavaScript.

```bash
npm install
npm run dev      # http://localhost:5175
npm test
npm run build    # static output in dist/
```

## Editing

- All copy and links are in [`src/content.ts`](src/content.ts), including the `/work/` page (`work/index.html`).
- Resume: replace `public/resume.pdf` with a fresh PDF download of the resume.
- Header photo: `public/photo.jpg`, a 640px square. The link preview uses it too, so regenerate `public/og.png` after changing it.
- Link preview: edit `assets/og.html`, then regenerate `public/og.png` from the repo root (macOS, Chrome):
  `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 --screenshot="$PWD/public/og.png" "file://$PWD/assets/og.html"`
- A link with an empty `href` is hidden, which turns it off without deleting it.

## Deploying

- Open a PR: CI runs tests + build, and Vercel posts a preview URL on the PR.
- Merge to `main`: Vercel deploys to production at https://derickson.me.
- Convention: changes go through PRs.

## Publishing a project repo

Each side-project repo is reviewed before it's linked here. See [docs/publishing/checklist.md](docs/publishing/checklist.md).
