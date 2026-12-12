# AGENTS.md

Personal website, portfolio and blog for **telbin.dev**. A fully static [Astro 7](https://astro.build/) site in TypeScript with vanilla CSS and no UI framework. It is hosted on Hostinger (Apache), which serves the files built into `dist/`.

Shared rules for all telbin.dev repos (git, web stack, Eesti Ilm product docs) live in [telbin-home](https://github.com/Shiaulis/telbin-home) (`AGENTS.md`, `docs/`). This file holds only what is specific to this repo and wins for work inside it.

## Commands

Node 24 (`.node-version`, which CI and deploy read). Use npm and keep `package-lock.json` in sync.

```bash
npm ci            # install exact dependencies
npm run dev       # dev server at http://localhost:4321 (shows draft posts)
npm run check     # astro check: Astro + TypeScript diagnostics
npm run build     # static build into dist/
npm run verify    # check, then build: the gate CI and deploy run
npm run preview   # serve the built dist/ locally
```

There is no test suite or linter. `npm run verify` (check, then build) is the gate: it must pass with 0 errors and 0 warnings before you push. The CSP is only applied to built pages, not in `npm run dev`. After touching scripts, styles or anything loaded by the page, run `npm run build && npm run preview` and check the browser console for CSP errors.

## Layout

- `sitemap-lastmod.mjs`: deterministic sitemap `<lastmod>` dates (front matter or Git commit day); CI and deploy check out full history for it.
- `astro.config.mjs`: site URL, self-hosted fonts (Astro Fonts API), CSP directives, sitemap.
- `src/pages/`: routes. `index`, `about`, `work`, `404`, `blog/index`, `blog/[...slug]`, `rss.xml.ts` (full-text feed), `og/[...slug].png.ts` (per-post social image, rendered with satori + sharp).
- `src/layouts/BaseLayout.astro`: the shared `<head>`, with SEO, Open Graph/Twitter tags, canonical URL and JSON-LD.
- `src/components/`: page sections and `Icon.astro` (inline SVG icons). `Navigation.astro` holds the site's only client script (contact popover).
- `src/content/blog/*.md`: blog posts. Schema in `src/content.config.ts`.
- `src/data/profile.ts`: name, job title and tagline, the one place they are set. The homepage hero, About page, page metadata, JSON-LD and link preview cards read them. `public/llms.txt` and `README.md` repeat them by hand.
- `src/data/experience.ts`: CV and experience data for the About page.
- `src/data/work.ts`: portfolio projects for the Work page (`/work/`) and the homepage "Selected Work" teaser, which shows the first project.
- `src/styles/global.css`: all styles and the color tokens (light and dark through `prefers-color-scheme`).
- `src/assets/`: images processed by `astro:assets`.
- `public/`: copied as-is. `.htaccess` holds redirects (`www` to apex, `/call`), security headers, part of the CSP and cache rules.
- `brand/` and `BRAND.md`: logo, palette and typography rules.
- `.agents/skills/` (symlinked into `.claude/skills/`): vendored skills, pinned in `skills-lock.json`. Don't edit them by hand.

## Rules that are easy to break

- **CSP.** Every page gets a `<meta>` CSP with build-time hashes. Inline `style="..."` attributes are blocked, and so is anything loaded from another origin (scripts, styles, fonts, images, fetches). Put styles in `global.css` or a component `<style>` block, and keep every asset local. Never add `default-src`, `script-src` or `style-src` to `public/.htaccess`, because a header can't carry the hashes. If you add a new kind of resource, update `security.csp` in `astro.config.mjs`.
- **No syntax highlighting.** Shiki is turned off because it writes inline styles. Code blocks are styled by `.post-content pre` in `global.css`.
- **Fonts** come only from `fonts` in `astro.config.mjs`, never from Google Fonts or a CDN. The OG image route reads `.woff` files from `node_modules/@fontsource/*` directly.
- **Colors** come from the CSS custom properties in `global.css`, never hard-coded. Text must meet WCAG AA (4.5:1) on every background it appears on, in both themes. Follow `BRAND.md` for brand accent use and typography.
- **JavaScript** is kept to the minimum. Prefer HTML and CSS platform features (popover, `:has()`, anchor positioning). The page must still work without JS, and motion must respect `prefers-reduced-motion`.
- **Dates** are formatted with `timeZone: 'UTC'` so build machines don't shift them.

## Blog posts

Frontmatter fields: `title`, `description` and `pubDate` are required. `updatedDate`, `draft`, `tags` and `image` are optional. `draft: true` posts show in `npm run dev` only. Production pages and OG images leave them out, and RSS leaves them out even in dev. Put post images in `public/` and link them by absolute path (`/images/x.png`): the RSS feed can't resolve relative image paths. The slug is the file name.

## Workflow and deploy

- Pushing does not deploy (owner decision, 2 December 2026). Every push to `master` (and every PR) runs `.github/workflows/ci.yml`: `npm ci` and `npm run verify`. The site goes live only when the owner runs `.github/workflows/deploy.yml` by hand (GitHub > Actions > Deploy to Hostinger > Run workflow, branch `master`): `npm run verify`, then `rsync --delete` of `dist/` to production. Agents never start a deploy unless the owner asks. The deploy also builds a second site from the private `nkk-onboarding` repo into `dist/nkk-onboarding/` (served at `/nkk-onboarding/`, unlisted); never add a route or file with that name here.
- The owner's check is a preview, done before the deploy rather than before the push. For a change that affects what the site shows or how it looks, preview the production build before reporting: `npm run build && npm run preview -- --host`. Only the build applies the CSP, so `npm run dev` hides CSP errors; check the browser console. Astro prints a local URL and a Network URL (for a phone on the same Wi-Fi) and picks another port when 4321 is taken, so use the printed URLs. Give both to the owner with the pages to check, and wait for their OK before saying the change is ready to deploy. Afterwards stop the preview process and make sure nothing still listens on its port. Changes that don't affect the rendered site (docs, CI config) need no preview. Tell the owner what is waiting for deploy.
- Run `npm run verify` before every push (see Shared rules). Check that CI is green before telling the owner a change is ready to deploy.
- `rsync` updates the server but not Hostinger's CDN cache. After a change to headers in `public/.htaccess`, the owner purges the CDN cache in hPanel, so tell them when it is ready to deploy.
- Commit subjects are short and imperative, such as "Add Mastodon profile verification link".
- GitHub Actions are pinned to full commit SHAs with a version comment. Keep them that way. Dependabot opens the bump PRs.
- When behavior, structure or commands change, update `README.md` (and `BRAND.md` for visual changes) in the same commit.
- For HTML, CSS or client-side JS work, use the `modern-web-guidance` skill first.
- New or changed pages must follow the AI visibility checklist in telbin-home docs/web-stack.md.

## Shared rules

Copied from [telbin-home](https://github.com/Shiaulis/telbin-home) `AGENTS.md`, where they are kept. Change them there and in every repo's copy together.

- **Linear history.** Push straight to `master`, no PRs: `git pull --rebase`, run `npm run verify`, then push. If the push is rejected, pull --rebase again, re-run the checks and push again. Never force-push `master`, and never merge `master` into a branch. PRs that still come in (Crowdin, Dependabot) are squash-merged.
- **Agents work as `telbin-bot`.** Author each commit as `telbin-bot <361091189+telbin-bot@users.noreply.github.com>` (`git -c user.name=telbin-bot -c user.email=361091189+telbin-bot@users.noreply.github.com commit ...`), never by changing the git config. Push and comment on GitHub with the `telbin-bot` login where the session has it.
- The owner is an iOS developer first. On every web change, say briefly why it is needed and what practical difference it makes.
- No new third-party dependencies, CDNs, remote fonts or trackers without the owner's approval.
- Keep changes scoped to the task. No drive-by refactoring.
- Never commit secrets or personal data (SSH keys, hostnames from secrets, API keys, Apple ID, private emails, phone numbers).
- Never mention the owner's Apple Developer account, membership or its status, in any file, commit, PR or comment.
- Never create or push tags.
