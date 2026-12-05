import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { callouts, figureCaptions, youtubeEmbeds } from './src/lib/markdown-plugins.mjs';

// Two sites: /public (study, activities, results) and /personal (playground). A post lives on one
// of them, by category. Older URLs redirect so shared links keep working: root-level URLs from
// before the split, and /personal URLs of posts and pages that have since moved to /public.
const P = '/personal';
const PUB = '/public';
const PERSONAL_ONLY = ['playground']; // keep in sync with `personalOnly` in src/data/site.ts
const postDirs = fs.readdirSync('src/content/posts', { withFileTypes: true }).filter((d) => d.isDirectory())
  .flatMap((cat) => fs.readdirSync(`src/content/posts/${cat.name}`, { withFileTypes: true })
    .filter((d) => d.isDirectory()).map((d) => [cat.name, d.name]));
const siteOf = (category) => (PERSONAL_ONLY.includes(category) ? P : PUB);
const publicDirs = postDirs.filter(([c]) => !PERSONAL_ONLY.includes(c));
const kolla = `${PUB}/posts/dev/kolla-ansible-openstack-single-node/`;
const redirects = {
  '/': `${PUB}/`,
  '/posts': `${PUB}/`,
  [`${PUB}/posts`]: `${PUB}/`,
  ...Object.fromEntries([...new Set(postDirs.map(([c]) => c))].map((c) => [`/posts/${c}`, `${siteOf(c)}/posts/${c}/`])),
  ...Object.fromEntries(postDirs.map(([c, s]) => [`/posts/${c}/${s}`, `${siteOf(c)}/posts/${c}/${s}/`])),
  // moved from /personal to /public
  ...Object.fromEntries(publicDirs.map(([c, s]) => [`${P}/posts/${c}/${s}`, `${PUB}/posts/${c}/${s}/`])),
  ...Object.fromEntries([...new Set(publicDirs.map(([c]) => c))].map((c) => [`${P}/posts/${c}`, `${PUB}/posts/${c}/`])),
  [`${P}/about`]: `${PUB}/about/`,
  [`${P}/timeline`]: `${PUB}/activity/`,
  '/about': `${PUB}/about/`,
  '/timeline': `${PUB}/activity/`,
  '/search': `${PUB}/search/`,
  '/license': `${PUB}/license/`,
  '/tags': `${P}/tags/`,
  '/tags/[tag]': `${P}/tags/[tag]`,
  // pre-renewal (Chirpy) URLs
  '/posts/kolla-ansible-통한-openstack-단일노드-구축': kolla,
  '/posts/blog-docs/kolla-ansible-openstack-single-node': kolla,
  '/posts/defcamp-2026': `${PUB}/posts/ctf-wargame/defcamp-2026-asicrimination/`,
  // moved between categories
  [`${PUB}/posts/contest-cert/kucis-2026-excellent-club-presentation`]: `${PUB}/posts/paper-conf/kucis-2026-excellent-club-presentation/`,
  [`${P}/posts/playground/aps-2026-endparty`]: `${PUB}/posts/etc/aps-2026-endparty/`,
  [`${PUB}/posts/paper-conf/aps-2026-endparty`]: `${PUB}/posts/etc/aps-2026-endparty/`,
  // 개인 공부 moved from a blog tab to its own menu page
  [`${PUB}/posts/study`]: `${PUB}/study/`,
};
const redirectPaths = new Set(Object.keys(redirects));

export default defineConfig({
  // CSS goes inside each page: right after a deploy, a cached page can no longer ask for a
  // stylesheet name that the new deploy has already removed (which showed an unstyled page)
  build: { inlineStylesheets: 'always' },
  site: 'https://plyegh.github.io',
  trailingSlash: 'ignore',
  redirects,
  integrations: [
    sitemap({
      // only real pages: redirect stubs and the standalone game stay out of the sitemap
      filter: (page) => !page.includes('/yu/') && [P, PUB].some((base) => new URL(page).pathname.startsWith(`${base}/`)) && !redirectPaths.has(decodeURI(new URL(page).pathname).replace(/\/$/, '')) && !new URL(page).pathname.startsWith(`${PUB}/private/`) && !new URL(page).pathname.startsWith(`${PUB}/issues/write/`),
    }),
  ],
  // Content-Security-Policy as a <meta> tag on every page. Astro hashes its own inline
  // scripts/styles; the lists below add what the site loads from elsewhere.
  security: {
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        // blob: — images of private notes, fetched with the owner's token and shown from memory
        "img-src 'self' data: blob:",
        // Pretendard (the /public site's font) is served from jsDelivr
        "font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net",
        // api.github.com — the private notes page reads its repository from the browser
        "connect-src 'self' https://api.github.com",
        "frame-src https://giscus.app https://www.youtube-nocookie.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      styleDirective: {
        resources: [
          "'self'",
          'https://fonts.googleapis.com',
          'https://cdn.jsdelivr.net',
          'https://giscus.app',
          // Shiki colours code tokens with style="" attributes
          { resource: "'unsafe-inline'", kind: 'attribute' },
        ],
      },
      scriptDirective: {
        // giscus client, and WebAssembly for the Pagefind search index
        resources: ["'self'", 'https://giscus.app', "'wasm-unsafe-eval'"],
      },
    },
  },
  markdown: {
    processor: satteri({ hastPlugins: [callouts, figureCaptions, youtubeEmbeds] }),
    shikiConfig: {
      theme: 'tokyo-night',
      langAlias: { plain: 'text' },
    },
  },
});
