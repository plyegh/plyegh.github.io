// 보안 이슈: short posts written on /public/issues/write/ and stored in src/data/secnews.json.
// Shared by the timeline (build time) and the write page (browser), so both read a post the same way.
// Only what the owner typed is stored; nothing is fetched from X.

export interface SecPost { id: string; createdAt: string; text: string }
export interface XLink { url: string; handle: string; status: string; postedAt: string }
export type Seg = { k: 'text' | 'url' | 'tag'; v: string };

export const GOAL = 28;
export const MAX = 280;
export const FILE = 'src/data/secnews.json';

const X_URL = /https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status(?:es)?\/(\d{1,25})[^\s<>"']*/gi;
const TOKEN = /(https?:\/\/[^\s<>"']+)|((?:^|(?<=\s))#[\p{L}\p{N}_-]{1,30})/gu;

/** X links lose their tracking query and become https://x.com/{handle}/status/{id}. */
export const normalize = (text: string) =>
  text.replace(X_URL, (_m, h: string, id: string) => `https://x.com/${h}/status/${id}`).replace(/\r\n?/g, '\n').trim();

/** time of an X post, read from its ID (no request to X) */
export const snowflakeTime = (id: string) => new Date(Number((BigInt(id) >> 22n) + 1288834974657n)).toISOString();

export function xLink(text: string): XLink | null {
  X_URL.lastIndex = 0;
  const m = X_URL.exec(text);
  X_URL.lastIndex = 0;
  if (!m) return null;
  return { url: `https://x.com/${m[1]}/status/${m[2]}`, handle: m[1], status: m[2], postedAt: snowflakeTime(m[2]) };
}

/** text split into plain text, links and #tags; the X link shown as a card is left out of the text */
export function segments(text: string, hide?: string): Seg[] {
  const out: Seg[] = [];
  let last = 0;
  const body = hide ? text.replace(hide, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim() : text;
  for (const m of body.matchAll(TOKEN)) {
    if (m.index! > last) out.push({ k: 'text', v: body.slice(last, m.index) });
    out.push(m[1] ? { k: 'url', v: m[1] } : { k: 'tag', v: m[2] });
    last = m.index! + m[0].length;
  }
  if (last < body.length) out.push({ k: 'text', v: body.slice(last) });
  return out;
}

const KST = 9 * 3600e3;
const k = (iso: string) => new Date(new Date(iso).getTime() + KST);
/** 오전 9:41 · 2026년 12월 1일 */
export function when(iso: string) {
  const d = k(iso), h = d.getUTCHours();
  return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${String(d.getUTCMinutes()).padStart(2, '0')} · ${d.getUTCFullYear()}년 ${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일`;
}
export const day = (iso: string) => { const d = k(iso); return `${d.getUTCFullYear()}년 ${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일`; };
export const monthOf = (iso: string) => { const d = k(iso); return `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}`; };
export const shortUrl = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/^(.{36}).+$/, '$1…');
