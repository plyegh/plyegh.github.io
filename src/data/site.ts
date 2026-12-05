// Site-wide settings. Edit here — every page, the terminal and the RSS feed read from this file.

export const SITE = {
  title: 'plyegh',
  description: 'Security study log — network, cloud and web.',
  url: 'https://plyegh.github.io',
  lang: 'en',
};

// Two sites, one set of posts. A post lives on exactly one of them, decided by its category:
// /public (clean, recruiter-facing — study, activities, results) or
// /personal (the terminal-style site — things made for fun: `personalOnly` categories).
export const PERSONAL = '/personal';
export const PUBLIC = '/public';

// Shown on the /public site.
export const PUBLIC_PROFILE = {
  title: 'plyegh 블로그',
  kicker: 'Security Study Log',
  tagline: '네트워크 · 클라우드 · 웹 보안을 공부하며 배운 것을 기록합니다.',
  name: '박동준',
  nameEn: 'Dongjun Park',
  line: '우석대학교 정보보안학과 · APS · KUCIS 호남권 대표 · HSPACE Knights Frontier 3기',
};

export const PROFILE = {
  user: 'plyegh',
  name: 'Dongjun Park',
  role: 'Information security student',
  school: 'Woosuk University, Information Security',
  focus: 'Network / Cloud / Web',
  club: 'APS / Kucis / Hspace',
  status: 'learning in public',
  tags: ['network', 'cloud', 'web'],
  avatar: '/assets/img/profile.webp',
  avatarAlt: 'APS — Actively Protect Security',
};

// Leave href empty until the link exists — it renders as a dimmed label and the
// terminal's `open` command skips it.
export const LINKS = [
  { id: 'github', href: 'https://github.com/plyegh' },
  { id: 'dreamhack', href: 'https://dreamhack.io/users/28296' },
  { id: 'linkedin', href: 'https://www.linkedin.com/in/%EC%A4%80-%EB%B0%95%EB%8F%99-648450432' },
  { id: 'instagram', href: 'https://www.instagram.com/d_zun0210/' },
  { id: 'discord', href: 'https://discord.com/users/373615449117556736' },
] as const;

// Shown on the About pages.
export const CONTACT_EMAIL = 'bdongjun343@gmail.com';
// friendly handle shown instead of the raw URL
export const LINK_HANDLE: Record<string, string> = {
  github: '@plyegh',
  dreamhack: 'plyegh',
  linkedin: '박동준',
  instagram: '@d_zun0210',
  discord: '@plyegh',
};

// The private notes page (/public/private/) reads this repository in the browser with a token
// the owner pastes in. The repository must be private; nothing from it is built into the site.
export const PRIVATE_NOTES = { owner: 'plyegh', repo: 'private-notes', branch: 'main' };

// Comments (giscus, backed by GitHub Discussions of a PUBLIC repo).
// Fill these from https://giscus.app after creating the repo; comments stay hidden while any is empty.
export const GISCUS = {
  repo: '', // e.g. 'plyegh/blog-comments'
  repoId: '',
  category: 'Announcements',
  categoryId: '',
};

// slug: folder name under src/content/posts/ = URL path = category id (keep it URL-safe).
// label: how the category is shown on cards, the /posts menu, the tree and breadcrumbs.
// ko: the name shown on the /public site.
// personalOnly: its posts live on /personal instead of /public (things made for fun).
// hideFromAll: its posts stay out of the /public home ("전체") list and show only on the category's own page.
export const CATEGORIES = [
  { slug: 'dev', label: 'dev', name: 'Development', ko: '개발' },
  { slug: 'ctf-wargame', label: 'ctf&wargame', name: 'CTF / Wargame', ko: 'CTF · 워게임' },
  { slug: 'bug-bounty', label: 'bug-bounty', name: 'Bug Bounty', ko: '버그바운티' },
  { slug: 'blog-docs', label: 'blog&docs', name: 'Blog / Tech Docs', ko: '기술 문서' },
  { slug: 'study', label: 'study', name: 'Study Notes', ko: '개인 공부', hideFromAll: true, room: true },
  { slug: 'paper-conf', label: 'paper&conf', name: 'Papers / Conferences', ko: '논문 · 컨퍼런스' },
  { slug: 'contest-cert', label: 'contest&cert', name: 'Contests / Certifications', ko: '공모전 · 자격증' },
  { slug: 'etc', label: 'etc', name: 'Etc', ko: '기타' },
  { slug: 'playground', label: 'playground', name: 'Playground', ko: 'Playground', personalOnly: true },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];
export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as CategorySlug[];
export const categoryKo = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.ko ?? slug;
export const isPublicCategory = (slug: string) => !CATEGORIES.some((c) => c.slug === slug && 'personalOnly' in c && c.personalOnly);
/** Whether the category's posts appear in the /public home ("전체") list. */
export const inAllList = (slug: string) => !CATEGORIES.some((c) => c.slug === slug && 'hideFromAll' in c && c.hideFromAll);
/** Categories with their own page in the header menu instead of a blog tab (study → /public/study/). */
export const isRoom = (slug: string) => CATEGORIES.some((c) => c.slug === slug && 'room' in c && c.room);
export const STUDY = 'study';
/** Categories of the /personal site. */
export const PERSONAL_CATEGORIES = CATEGORIES.filter((c) => !isPublicCategory(c.slug));
export const categoryLabel = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
export const categoryName = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
