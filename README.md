# plyegh.github.io

## URL
```bash
https://plyegh.github.io/
```

Two sites, one set of posts — a post lives on exactly one of them, decided by its category folder:

- `/public/` — clean, Korean, recruiter-facing: study notes, activities and results (the root redirects here)
- `/personal/` — the terminal-style playground: posts in `playground`, plus the game at `/yu/seon/ho/game/play/`

The site as it was when `/personal/` still carried every post is kept on the `backup/personal-full-2026-11-12` branch.

Personal security study log — built with [Astro](https://astro.build), deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Writing a post

```bash
npm install        # first time only
npm run new        # pick a category, slug and title → creates the post folder
npm run dev        # http://localhost:4321 — drafts are visible here only
```

Each post is a folder: `src/content/posts/<category>/<slug>/index.md`. Put images in the same folder and use `![alt](./fig1.png)`; a line of `_italic text_` right under an image becomes its caption.

When it's ready, set `draft: false`, then commit and push. The site updates about a minute later.

Front matter:

```yaml
title: "Post title"
date: 2026-10-27T13:00:00+09:00
tags: [CTF, Web]                 # playground posts get tag pages at /personal/tags/<tag>/
description: "One line shown in lists"
series: "Heap study"             # optional — posts with the same name are linked in date order
seriesOrder: 0                   # optional — 0 lists this post first as "0." (a part 0 written later)
pinned: false                    # optional — true puts the post at the top of lists on /personal (/public always shows the newest date first, 9 cards per page — `PAGE_SIZE` in src/lib/posts.ts)
best: false                      # optional — true adds the post as a slide in the banner at the top of the /public home
draft: false
cover: ./cover.jpg               # optional — card thumbnail on /public (default: first ./image, else page 1 of the first PDF)
```

Posts go to `/public/`, except categories marked `personalOnly` in `src/data/site.ts` (`playground`), which go to `/personal/`. If you add another personal-only category, add it to `PERSONAL_ONLY` in `astro.config.mjs` too.

Video file: put it under `public/assets/video/<name>/` and use a `<video>` tag in the post
(`<video controls playsinline preload="metadata" poster="/assets/video/<name>/poster.jpg"><source src="/assets/video/<name>/clip.mp4" type="video/mp4"></video>`).
Put two images on consecutive lines (no blank line between) to show them side by side.
Add `class="narrow"` to the `<video>` tag for a portrait clip so it does not fill the column.
A YouTube link alone on a line becomes an embedded player.

Bold next to Korean particles: `**…)**다` or ``**`code`**으로`` is not rendered as bold (a Markdown rule:
a closing `**` after punctuation or a code span must be followed by a space). Write
`<strong>…)</strong>다` in those spots.

Callouts:

```md
> [!TIP]
> Text — also [!NOTE], [!WARNING], [!DANGER]
```

Documents (PDF viewer + downloads): put the files in the post folder and list them in front matter.
PDFs are shown page by page above the post body; every listed file gets a download button.
HWP / DOCX can't be previewed in a browser — save a PDF copy from 한글 / Word and list both.

```yaml
docs:
  - file: review.pdf
    title: "AI Oops 논문 리뷰"   # optional label for the viewer
  - file: review.hwp
```

Page images are generated at build time into `public/docs/` (gitignored) with pdf.js and
`@napi-rs/canvas` (npm dev dependencies, so nothing extra to install).

## Private notes

`/public/private/` (footer link "비공개 노트") shows notes that are **not** part of this site: they live in the private
repository set in `PRIVATE_NOTES` (`src/data/site.ts`, default `plyegh/private-notes`) and are
fetched in the browser with a token you paste in. Without a token the page only shows a lock.

- Repository layout: any folders of markdown, e.g. `dreamhack/<problem>/index.md` with images next
  to it (`![](./fig.png)`). Front matter `title`, `date`, `tags` is optional. `README.md` is skipped.
- Token: GitHub → Settings → Developer settings → Fine-grained tokens → only that repository,
  **Contents: Read-only**, with an expiry date.
- The token stays in the tab (or on the device if you tick "Remember") and is sent only to
  `api.github.com`. "Lock" forgets it.
- A public post can point at its private note: add `privateNote: seminar/pknu-cert-is` (a folder with
  `index.md`, or a `.md` file, in the private repository) to the post's front matter. The post then
  ends with a locked "비공개 정리" box that opens that note for whoever has the token.
- Never put private notes in this repository: everything here is published.

## 보안 이슈 (`/public/issues/`)

A tweet-style timeline of short posts about security news seen on X. Posts live in `src/data/secnews.json` (`id`, `createdAt`, `text`).

- Write at `/public/issues/write/`: type a line and paste the X link, then 게시하기. The page commits to `src/data/secnews.json` through the GitHub API and that push deploys the site (1–2 minutes).
- It needs a fine-grained token for this repository only, with **Contents: read and write**. The token is kept in the tab (or on the device if 이 기기에 저장 is ticked) and only sent to api.github.com.
- An X link becomes a link card (`@handle`, the post date read from its ID, 원문 보기). Its tracking query is dropped. The same X link can't be posted twice.
- `#word` is shown as a tag. The header counts this month's posts against the goal of 28 (KST).
- To fix or remove a post, edit `src/data/secnews.json` on GitHub.

## Search

`npm run build` runs [Pagefind](https://pagefind.app) after Astro, so search (the `/personal/search/` page and the terminal's `grep`) only works on a build: `npm run build && npm run preview`.

## Comments (giscus)

Comments use GitHub Discussions of a separate **public** repo, so this repo can go private later without losing them.

1. Create a public repo (e.g. `plyegh/blog-comments`) and turn on Discussions in its settings.
2. Install the giscus app for that repo: https://github.com/apps/giscus
3. On https://giscus.app enter the repo, pick the `Announcements` category, and copy `data-repo-id` and `data-category-id`.
4. Put them in `GISCUS` in `src/data/site.ts`. Comments appear under every post once all fields are filled.

## Security headers

Every page carries a Content-Security-Policy `<meta>` (configured in `astro.config.mjs`). If you embed something from another site, add its origin there or the browser will block it.

## Categories

| Folder / URL | Name |
| --- | --- |
| `dev` | Development |
| `ctf-wargame` | CTF / Wargame |
| `bug-bounty` | Bug Bounty |
| `blog-docs` | Blog / Tech Docs |
| `paper-conf` | Papers / Conferences |
| `contest-cert` | Contests / Certifications |
| `playground` | Playground |

The list lives in `src/data/site.ts` (with the profile and links). A post in any other folder fails the build.

## Layout

```
src/content/posts/   posts (folder = category)
src/data/site.ts     profile, links, categories
src/components/      terminal, header, side panel, lists
src/pages/public/    routes under /public/: home, posts/<category>/, posts/<category>/<slug>/, about/, activity/, license/, search/ (layout: src/layouts/Public.astro, styles: src/styles/public.css)
src/pages/personal/  routes under /personal/: home (terminal), posts/, posts/playground/, posts/playground/<slug>/, tags/, search/, license/
                     (old root URLs redirect there — see `redirects` in astro.config.mjs)
public/              copied as-is (profile image, favicon, /yu/seon/ho/game/play/)
```

The pre-renewal Chirpy site is kept on the `legacy-chirpy` branch.

## License

All rights reserved — posts, images, documents, profile information and code may not be copied or reused without permission. See [LICENSE](LICENSE) and <https://plyegh.github.io/license/>.
