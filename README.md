# homepage

Brian Derickson's personal homepage: a single static page, rendered at build time with Vite + TypeScript. It ships no client-side JavaScript.

```bash
npm install
npm run dev      # http://localhost:5175
npm test
npm run build    # static output in dist/
```

## Editing

- All copy and links are in [`src/content.ts`](src/content.ts). `grep -n 'TODO:' src/content.ts` lists what's left.
- Resume: drop the PDF at `public/resume.pdf` and set the Resume link's `href` to `/resume.pdf`.
- A link with `href: ''` isn't rendered, and neither is a project link that isn't set.
- When the copy is real, set `draft: false` (this removes `noindex`) and update the draft assertion in `tests/content.test.ts`.

## Deploying

- Open a PR: CI runs tests + build, and Vercel posts a preview URL on the PR.
- Merge to `main`: Vercel deploys to production at https://derickson.me.
- Convention: changes go through PRs.

## Publishing a project repo

Each side-project repo is reviewed before it's linked here. See [docs/publishing/checklist.md](docs/publishing/checklist.md).
