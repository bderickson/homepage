# Publishing checklist

Each project repo becomes public through its own homepage PR, on branch `publish/<repo>`. The review findings go in `docs/publishing/<repo>.md`, described by category and file path. **Never quote a sensitive value** in that file: it's public.

## Flow

1. In `homepage`, create branch `publish/<repo>`.
2. Review `<repo>` against the checklist below and write the findings to `docs/publishing/<repo>.md`.
3. Fix the findings in `<repo>` through its own PR(s). If anything sensitive is in **history**, choose between rewriting it (`git filter-repo` plus a force-push) and publishing fresh history.
4. In the homepage PR, add the review doc and set `repoUrl` for the project in `src/content.ts`. CI must pass and the preview must show the Code link.
5. Make the repo public: `gh repo edit bderickson/<repo> --visibility public --accept-visibility-change-consequences`.
6. Merge the homepage PR right after step 5, so the Code link never 404s in production.

## Checklist

- [ ] **Secrets across all history and branches:** `gitleaks git`. Check whether any `.env*` file was ever committed: `git log --all --diff-filter=A --name-only | grep -i env`.
- [ ] **Personal info in files and history:** home address, phone, personal emails, family members' names, precise location, image EXIF data.
- [ ] **Commit metadata:** author emails. Decide whether to rewrite them (`.mailmap` + `git filter-repo --mailmap`) or accept them.
- [ ] **Employer content:** references to current or past employers, or to work systems and accounts.
- [ ] **Third-party code:** forks keep the upstream LICENSE and attribution, and the upstream license allows reuse.
- [ ] **Backend exposure:** a public client key (such as a Supabase anon key) in client code is expected, but row-level security must be on for every table.
- [ ] **Public-repo hygiene:** a LICENSE is chosen; the README says what it is and how to run it; CI is green; no `pull_request_target` workflows; Vercel fork-PR protection is on.
- [ ] **Quality bar ("good enough to share"):** no dead code, debug leftovers or embarrassing TODOs; the tests run.
