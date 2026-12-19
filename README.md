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

- All copy and links are in [`src/content.ts`](src/content.ts), including the `/work/` page (`work/index.html`) and the 404 page (`404.html`).
- Resume: replace `public/resume.pdf` with a fresh PDF download of the resume.
- Header photo: `public/photo.jpg`, a 640px square. The link preview uses it too, so regenerate `public/og.png` after changing it.
- Link preview: edit `assets/og.html`, then regenerate `public/og.png` from the repo root (macOS, Chrome):
  `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 --screenshot="$PWD/public/og.png" "file://$PWD/assets/og.html"`
- A link with an empty `href` is hidden, which turns it off without deleting it.

## Deploying

- Open a PR: CI runs tests + build, and Vercel posts a preview URL on the PR.
- Merge to `main`: Vercel deploys to production at https://derickson.me.
- `main` is protected: changes go through a PR, and the `test` check must pass.
- Dependabot opens grouped monthly PRs for npm packages and GitHub Actions. The Actions are pinned to commit SHAs.

## Hosting

[`vercel.json`](vercel.json) sets the response headers. The site ships no JavaScript, so the Content-Security-Policy allows only same-origin styles and images. The rest:

- HSTS
- `nosniff`
- A strict referrer policy
- Long-lived caching for Vite's hashed files in `/assets/`
- Trailing-slash URLs, so each page has one address

`public/robots.txt` and `public/sitemap.xml` cover search engines. Add new pages to the sitemap.

## License

The code is [MIT](LICENSE). The content isn't covered and stays all rights reserved: the copy in `src/content.ts`, the images and resume in `public/`, and `assets/og.html`.
