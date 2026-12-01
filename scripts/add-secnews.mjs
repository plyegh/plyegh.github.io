#!/usr/bin/env node
// Adds security-issue links to src/data/secnews.json from the text of a GitHub issue.
//
// Input (env): ISSUE_TITLE, ISSUE_BODY, ISSUE_NUMBER.  Optional: SECNEWS_FILE, RESULT_FILE, NOW (ISO, for tests).
// Each X/Twitter post link becomes one item. Its one-line summary is, in order:
//   the rest of the line with the link → the line just above (if it has no link) → the issue title.
// "#tag" words are moved from the summary into tags.
// Writes a JSON result to RESULT_FILE: { added, duplicates, errors, monthCount, monthLabel, comment }.
// Exit code: 0 when at least one item was added or every link was already there, 1 otherwise.
import fs from 'node:fs';

const FILE = process.env.SECNEWS_FILE || 'src/data/secnews.json';
const RESULT = process.env.RESULT_FILE || 'secnews-result.json';
const GOAL = 28;
const now = process.env.NOW ? new Date(process.env.NOW) : new Date();

const title = (process.env.ISSUE_TITLE || '').trim();
const body = process.env.ISSUE_BODY || '';
const issue = Number(process.env.ISSUE_NUMBER) || undefined;

// https://x.com/<handle>/status/<id>, also twitter.com, www. and mobile.
const LINK = /https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status(?:es)?\/(\d{1,25})[^\s<>()]*/gi;
const ANY_URL = /https?:\/\/[^\s<>()]+/gi;
const TAG = /(^|\s)#([\p{L}\p{N}_-]{1,30})/gu;

// X post ids are snowflakes: the top bits are ms since 2010-11-04 01:42:54.657 UTC
const iso = (d) => d.toISOString().replace(/\.\d{3}Z$/, 'Z');
const postedAt = (id) => iso(new Date(Number((BigInt(id) >> 22n) + 1288834974657n)));
const kstMonth = (d) => { const k = new Date(d.getTime() + 9 * 3600e3); return `${k.getUTCFullYear()}-${String(k.getUTCMonth() + 1).padStart(2, '0')}`; };

function split(text) {
  const tags = [];
  const summary = text.replace(TAG, (_, sp, t) => { if (!tags.includes(t)) tags.push(t); return sp; })
    .replace(/\s+/g, ' ').replace(/^[\s\-–—:·•|]+|[\s\-–—:·•|]+$/g, '').trim();
  return { summary, tags };
}
const clean = (line) => line.replace(ANY_URL, ' ');

const lines = [title, ...body.split(/\r?\n/)].map((l) => l.trim());
const found = [];
const errors = [];
lines.forEach((line, i) => {
  for (const m of line.matchAll(LINK)) {
    const [, handle, id] = m;
    let text = clean(line);
    if (!split(text).summary && i > 0 && lines[i - 1] && !lines[i - 1].match(ANY_URL)) text = lines[i - 1];
    if (!split(text).summary && i !== 0) text = clean(title);
    const { summary, tags } = split(text);
    if (!summary) { errors.push(`요약이 없는 링크: https://x.com/${handle}/status/${id}`); continue; }
    if (summary.length > 200) { errors.push(`요약이 너무 깁니다 (200자 이하): https://x.com/${handle}/status/${id}`); continue; }
    if (!found.some((f) => f.id === id)) found.push({ id, handle, summary, tags });
  }
});
if (!found.length && !errors.length) errors.push('X 게시물 링크(https://x.com/<계정>/status/<번호>)를 찾지 못했습니다.');

const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const added = [];
const duplicates = [];
for (const f of found) {
  if (data.some((d) => d.id === f.id)) { duplicates.push(f); continue; }
  const item = {
    id: f.id,
    url: `https://x.com/${f.handle}/status/${f.id}`,
    handle: f.handle,
    postedAt: postedAt(f.id),
    addedAt: iso(now),
    summary: f.summary,
    tags: f.tags,
  };
  if (issue) item.issue = issue;
  data.push(item);
  added.push(item);
}
if (added.length) fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');

const month = kstMonth(now);
const monthCount = data.filter((d) => kstMonth(new Date(d.addedAt)) === month).length;
const monthLabel = `${Number(month.slice(5))}월 ${monthCount}/${GOAL}`;

const out = [];
if (added.length) {
  out.push(`✅ ${added.length}건 등록 (${monthLabel})`, '');
  for (const a of added) out.push(`- ${a.summary}${a.tags.length ? ' ' + a.tags.map((t) => `\`#${t}\``).join(' ') : ''} · @${a.handle}`);
}
if (duplicates.length) {
  out.push('', `↩️ 이미 등록된 링크 ${duplicates.length}건은 건너뛰었습니다.`);
  for (const d of duplicates) out.push(`- https://x.com/${d.handle}/status/${d.id}`);
}
if (errors.length) {
  out.push('', `❌ 처리하지 못한 항목이 있습니다. 이슈를 수정하면 다시 처리합니다.`);
  for (const e of errors) out.push(`- ${e}`);
}
const ok = (added.length > 0 || duplicates.length > 0) && errors.length === 0;
fs.writeFileSync(RESULT, JSON.stringify({ ok, added: added.length, duplicates: duplicates.length, errors, monthCount, monthLabel, comment: out.join('\n').trim() }, null, 2));
console.log(out.join('\n').trim());
process.exit(ok ? 0 : 1);
