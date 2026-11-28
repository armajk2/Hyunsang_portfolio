# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal design portfolio site (Hyunsang Jeong). Create React App (react-scripts 5), React 18, react-router-dom v6, framer-motion. No backend/CMS — all content is static files under `public/`. Deployed on Netlify (builds from source; `/build` is generated).

## Commands

```bash
npm start          # dev server (localhost:3000)
npm run build      # production build into /build
npm test           # CRA Jest runner (no test files exist yet)
npm test -- -t "name"   # run a single test by name
```

Linting is CRA's built-in ESLint (`react-app` config), surfaced during `start`/`build`.

## Content files may be missing locally (iCloud)

The project folder lives on iCloud Drive. Images/videos/md under `public/posts/` and `public/assets/` may not be downloaded yet, so `git status` can show hundreds of ` D` (deleted) entries and folders can appear empty. **These are not real deletions** — do not `git restore`, commit, or "fix" them; they arrive as iCloud syncs. When content is needed for analysis, read it from git with `git show HEAD:<path>`.

## Architecture

### Data + Markdown model
Pages are driven by two metadata arrays plus per-language Markdown files fetched at runtime:

- `src/data/worksData.js` → `public/posts/works/<folder>/{ko,en,ja}.md`, media in `public/assets/works/<folder>/` (each work needs `thumbnail.webp`).
- `src/data/blogData.js` → `public/posts/blog/<folder>/{ko,en,ja}.md`.
- `public/posts/about/{lang}.md` → About page, split on `---` into 5 fixed sections (statement, education, experience, activities, capabilities). Adding a `---` inside content shifts sections.

Adding a work/post = add an entry to the data file **and** a matching folder. `id` is the URL segment (`/work/:id`, `/blog/:id`); `folder` is the filesystem path. They differ for some entries.

### Paths (`src/utils/paths.js`)
All md/media URLs are built here from `folder` (never from `id`): `workThumbnail`, `workPostPath`, `workAssetBase`, `blogPostPath`, `blogPostBase`. `MarkdownRenderer` takes a `basePath` prop (`/assets/works/<folder>` for works, `/posts/blog/<folder>` for blog) and `resolveMediaPath` joins relative srcs to it, appending `.webp` when there is no extension; `http(s)`, `data:` and `/`-absolute srcs pass through. PDF previews are `<same path>-preview.webp`.

Content folder names are all lowercase and must equal `folder` exactly — Netlify is case-sensitive, macOS is not, so a wrong case works locally and breaks in production. For a case-only rename on macOS, use `git rm -r --cached` + a two-step `mv` via a temp name + `git add`.

### MarkdownRenderer (`src/components/MarkdownRenderer.js`)
Shared by WorkDetail and BlogDetail. It overrides `p` to choose layout by the number of images in a paragraph: 1 image + `*italic*` → figure with caption; 2 → two-column grid (captions matched by order); exactly 6 → 6-grid; 3+ → draggable carousel. `.mp4` → autoplay muted `VideoPlayer`, YouTube URLs in image syntax → embed (only the first autoplays), `.pdf` → download card using `<name>-preview.webp`. `h2`/`h3` get ids from `slugify` in `src/utils/slug.js`; BlogDetail's TOC comes from `extractHeadings` in the same file, so ids always match. `<details>/<summary>` render as project accordions (via `rehype-raw`). About also renders with `react-markdown`.

All md fetching goes through `useMarkdown(url, fallback)` (`src/hooks/useMarkdown.js`): it clears on URL change, aborts stale requests, and treats an HTML response as "not found" — required because `public/_redirects` makes Netlify answer missing files with `index.html` + 200 (otherwise e.g. a missing `process_<lang>.md` would render the HTML as a Process section).

Work categories, colors and the comma-separated `category` parsing live in `src/constants/categories.js` (used by Works filter, WorkCard, Footer).

### Language
`LanguageContext` holds `lang` (`ko` | `en` | `ja`, default `ko`) in memory only — not in the URL or storage. Language buttons live in `Header.js`. Detail pages refetch md when `lang` changes. `worksData` titles are English-only; blog titles are `{ko,en,ja}` objects.

### Routing
`src/App.js`: `/`, `/works`, `/work/:id`, `/blog`, `/blog/:id`, `/about`. Note list `/works` vs detail `/work/:id` (Header active-state uses `startsWith('/works')`). No 404 route. Works filter categories: IDENTITY, GRAPHIC, DIGITAL, MOTION (see `src/constants/categories.js`).

### Styling
Global CSS only (no modules): `global.css` holds design tokens in `:root` (spacing `--s-*`, `--m-side`, `--gutter`, colors `--green-*`, type scale), header/footer/cards and responsive rules; `markdown.css` holds detail-page/markdown layouts; `Home.css`, `about.css` per page. CRA bundles all of these into one global stylesheet, so a page's CSS file applies everywhere — keep each page's rules in its own file (blog list/detail rules, including mobile, live in `markdown.css`). `.about-experience` in `global.css` looks unused but is applied by `About.js` (`about-${section.id}`). Fonts: only `src/styles/fonts/Pretendard*Variable.woff2` via `@font-face` in `global.css`. Layout is a 12/8/4-column grid (≥1024 / ≥768 / mobile) with `pc-only` / `mobile-only` helper classes. `GridVisualizer` overlays the grid (Shift+G) or outlines all elements (Shift+F) for layout debugging.
