# plyegh.github.io: notes for Claude

Astro static blog on GitHub Pages. `/public` is the main blog, `/personal` is a playground.

## Workflow
- Branch from `main`, push, and open a PR. Do not merge: give 동준 the PR link and explain exactly what changed. 동준 merges it himself on GitHub.
- Build check: `npm run build` (`render-docs` + `astro build` + `pagefind`).
- Never commit test screenshots, scratch data, or anything from the private-notes repo.
- Photos: strip metadata, mosaic faces of outsiders (not our own team or staff). Mask personal data in screenshots (IDs, birth dates, teammates' names and avatars unless agreed).

## Post format
- One folder per post: `src/content/posts/<category>/<slug>/index.md`, images next to it (`./01-name.webp`, ≤1600px).
- Categories: see `CATEGORIES` in `src/data/site.ts` (`study` = 개인 공부).
- Front matter: `title`, `date` (`YYYY-MM-DDTHH:mm:00+09:00`), `tags`, `description`; optional `cover`, `series`, `seriesOrder`, `docs`, `privateNote`, `best`, `draft`.
- Body starts at `##`. Caption = `_text_` on the line right under an image. Two images on consecutive lines sit side by side.
- Callouts: `> [!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!DANGER]`. Code blocks always name the language.
- Bold that ends in `)` or a quote and is followed by a Korean particle breaks: write `<strong>…)</strong>다`.
- No LaTeX, no mermaid (use images). No `<script>`/`<iframe>` (CSP).

## Writing guardrails (portfolio posts, read from an interviewer's side)
An interviewer skims the title and first screen in ~30 seconds, picks one thing to ask about, then digs ("why?", "what was your part?", "where is that number from?").

This is a checklist about content, not a template or a visual style. Check which points the post can show and fit them to what the post is; a post does not have to match the N0v4CTF review or contain every item. Big number-card images and callout boxes are not part of the checklist; make the key points stand out in the sentences themselves.

1. **Title**: lead with the result or a number plus what I did. Don't end with just "후기".
2. **Opening**: the key point and conclusion come first, in a few plain sentences.
3. **My part**: say what *I* did, not only "our team".
4. **Numbers**: every claim has a number, and every number has a source (screenshot, official doc). Show how derived numbers were computed; never assume time zones or units.
5. **Numbers in context**: put the number in the sentence with what it means; add a chart only when it genuinely helps.
6. **Way of thinking**: name how the problem was approached (cause analysis, connecting context, measuring/comparing, elimination) next to the technical content.
7. **Short and direct**: conclusion first, one idea per sentence, one analogy a child would get.
8. **Teamwork**: roles, handoffs, who did what.
9. **Preparation and principles**: what was prepared in advance and the author's own principle, in the author's own words. Do not invent them.
10. **Memorable hook**: one short anecdote an interviewer will remember.
11. **Topic need not match the target job**: the point is the abilities the experience shows. Fit to a company's values only in the closing line or two.
12. Short participation records (seminars, visits) stay as records; don't inflate them.
13. **육하원칙 (5W1H)**: a reader should be able to tell who, when, where, what, how and **why** (the purpose behind starting it) from the post. Weave these into the story through the points above; don't add a stiff six-row table or list.
14. **Order (except Knights Frontier mission posts)**: keep it simple, 결과 → 과정 → 에필로그. Lead with the result, then how it went, then a short epilogue (people met, what comes next). Mission posts follow the mission's own format.
