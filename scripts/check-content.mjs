// 公開前チェック（ビルド後に自動で走る）。`astro build` のあとに実行する。
//
//   node scripts/check-content.mjs           → 結果を表示するだけ（終了コード 0。デプロイを止めない）
//   node scripts/check-content.mjs --strict  → エラーがあれば終了コード 1（npm run check）
//
// 自動でできる3つの確認:
//   1. 重複表現   … タイトル・説明文の重複（dist）／最近の神社の本文が既存の神社とどれだけ似ているか
//   2. リンク切れ … dist 内のサイト内リンクの行き先があるか／末尾スラッシュなし（308 になる）
//   3. 確認日     … 本文の「○年○月時点」表記が古くなっていないか、lastVerified があれば経過日数
//
// 目視が必要な項目（出典・断定表現・写真の利用条件など）はここでは見ない。
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const CONTENT = path.resolve('src/content');
const STRICT = process.argv.includes('--strict') || process.env.CHECK_STRICT === '1';
const LANGS = ['en', 'zh', 'es', 'fr', 'ko'];
const STALE_DAYS = 180; // 「時点」表記や lastVerified がこの日数を超えたら知らせる
const RECENT_DAYS = 10; // この日数以内に公開した神社を「最近」とみなして本文の類似を調べる
const SIMILAR = 0.15; // 本文の類似度（8文字の並びの重なり）がこれ以上なら知らせる（無関係な神社どうしは約0.05）

if (!fs.existsSync(DIST)) {
  console.log('[check-content] dist がありません。先に astro build を実行してください。');
  process.exit(0);
}

const today = new Date();
const errors = [];
const warns = [];

function walk(dir, onFile) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, onFile);
    else onFile(p);
  }
}

const langOf = (urlPath) => LANGS.find((l) => urlPath === `/${l}/` || urlPath.startsWith(`/${l}/`)) ?? 'ja';
const toUrl = (file) => '/' + path.relative(DIST, file).split(path.sep).join('/').replace(/index\.html$/, '');

// ---- dist を1回だけ読む ----
const pages = []; // { url, html }
walk(DIST, (f) => {
  if (f.endsWith('.html')) pages.push({ url: toUrl(f), html: fs.readFileSync(f, 'utf8') });
});

// ============ 1. 重複表現（タイトル・説明文） ============
const byTitle = new Map();
const byDesc = new Map();
for (const { url, html } of pages) {
  if (html.includes('http-equiv="refresh"')) continue; // 転送用ページ
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim();
  const lang = langOf(url);
  if (title) byTitle.set(`${lang}|${title}`, [...(byTitle.get(`${lang}|${title}`) ?? []), url]);
  if (desc) byDesc.set(`${lang}|${desc}`, [...(byDesc.get(`${lang}|${desc}`) ?? []), url]);
}
for (const [key, urls] of byTitle) if (urls.length > 1) errors.push(`タイトルが重複: ${key.split('|')[1].slice(0, 50)} ← ${urls.slice(0, 3).join(' , ')}${urls.length > 3 ? ` ほか${urls.length - 3}件` : ''}`);
for (const [key, urls] of byDesc) if (urls.length > 1) errors.push(`説明文が重複: ${key.split('|')[1].slice(0, 50)} ← ${urls.slice(0, 3).join(' , ')}${urls.length > 3 ? ` ほか${urls.length - 3}件` : ''}`);

// ---- 最近の神社の本文が、既存の神社と似すぎていないか（日本語・英語） ----
function readEntry(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return null;
  const fm = m[1];
  const get = (k) => fm.match(new RegExp(`^${k}:\\s*"?([^"\\n]*)"?\\s*$`, 'm'))?.[1];
  return { fm, body: m[2], publishDate: get('publishDate'), name: get('name'), lastVerified: get('lastVerified') };
}
function shingles(text, n = 8) {
  const t = text.replace(/\s+/g, '');
  const set = new Set();
  for (let i = 0; i + n <= t.length; i++) set.add(t.slice(i, i + n));
  return set;
}
const readAll = (dirName) => {
  const dir = path.join(CONTENT, dirName);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => ({ id: f.replace(/\.md$/, ''), ...readEntry(path.join(dir, f)) })).filter((e) => e.body);
};
for (const dirName of ['shrines', 'shrines-en']) {
  const all = readAll(dirName);
  const recent = all.filter((e) => e.publishDate && (today - new Date(e.publishDate)) / 86400000 <= RECENT_DAYS && new Date(e.publishDate) <= today);
  if (recent.length === 0) continue;
  const sh = new Map(all.map((e) => [e.id, shingles(e.body)]));
  for (const r of recent) {
    const a = sh.get(r.id);
    let best = { id: '', score: 0 };
    for (const [id, b] of sh) {
      if (id === r.id || a.size === 0 || b.size === 0) continue;
      let inter = 0;
      for (const s of a) if (b.has(s)) inter++;
      const score = inter / (a.size + b.size - inter);
      if (score > best.score) best = { id, score };
    }
    if (process.argv.includes('--verbose')) console.log(`  類似度 ${dirName}/${r.id}: 最大 ${best.score.toFixed(2)}（${best.id}）`);
    if (best.score >= SIMILAR) warns.push(`本文が似ている (${dirName}): ${r.id} ↔ ${best.id}（類似度 ${best.score.toFixed(2)}）`);
  }
}

// ============ 2. リンク切れ（dist のサイト内リンク） ============
const exists = new Map();
function check(p) {
  if (exists.has(p)) return exists.get(p);
  let result = 'missing';
  try {
    const f = path.join(DIST, decodeURIComponent(p));
    if (p.endsWith('/')) result = fs.existsSync(path.join(f, 'index.html')) ? 'ok' : 'missing';
    else if (fs.existsSync(f) && fs.statSync(f).isFile()) result = 'ok';
    else if (fs.existsSync(path.join(f, 'index.html'))) result = 'noslash';
  } catch {
    result = 'missing';
  }
  exists.set(p, result);
  return result;
}
const broken = new Map(); // href → pages
const noSlash = new Map();
let linkCount = 0;
for (const { url, html } of pages) {
  // 転送用ページと 404 ページ（言語切替が存在しないパスを指す）は除く
  if (html.includes('http-equiv="refresh"') || url.endsWith('404.html')) continue;
  for (const m of html.matchAll(/<a\s[^>]*?href="(\/[^"/][^"]*|\/)"/g)) {
    const href = m[1].replace(/&amp;/g, '&').split('#')[0].split('?')[0];
    if (!href || href.startsWith('//')) continue;
    linkCount++;
    const r = check(href);
    if (r === 'missing') broken.set(href, [...(broken.get(href) ?? []), url]);
    else if (r === 'noslash') noSlash.set(href, [...(noSlash.get(href) ?? []), url]);
  }
  // 外部リンクを別ウィンドウで開くとき rel に noopener があるか
  for (const m of html.matchAll(/<a\s[^>]*?target="_blank"[^>]*>/g)) {
    if (!/rel="[^"]*noopener/.test(m[0])) warns.push(`target=_blank に noopener がない: ${url}`);
  }
}
for (const [href, from] of broken) errors.push(`リンク切れ: ${href} ← ${from.slice(0, 2).join(' , ')}${from.length > 2 ? ` ほか${from.length - 2}ページ` : ''}`);
for (const [href, from] of noSlash) warns.push(`末尾スラッシュなし（308で転送される）: ${href} ← ${from.slice(0, 2).join(' , ')}${from.length > 2 ? ` ほか${from.length - 2}ページ` : ''}`);

// ============ 3. 確認日（時点表記と lastVerified） ============
const stale = [];
for (const dirName of ['shrines', 'guides']) {
  for (const e of readAll(dirName)) {
    const text = e.fm + '\n' + e.body;
    // lastVerified: YYYY-MM-DD があればそれを優先
    if (e.lastVerified) {
      const days = (today - new Date(e.lastVerified)) / 86400000;
      if (days > STALE_DAYS) stale.push(`${dirName}/${e.id}: lastVerified ${e.lastVerified}（${Math.floor(days)}日前）`);
      continue;
    }
    // 「2026年5月時点」「2026年5月現在」などの最新の日付
    let latest = null;
    for (const m of text.matchAll(/(20\d\d)年(\d{1,2})月(?:\d{1,2}日)?(?:時点|現在)/g)) {
      const d = new Date(Number(m[1]), Number(m[2]) - 1, 1);
      if (!latest || d > latest) latest = d;
    }
    if (latest) {
      const days = (today - latest) / 86400000;
      if (days > STALE_DAYS) stale.push(`${dirName}/${e.id}: 「${latest.getFullYear()}年${latest.getMonth() + 1}月時点」（${Math.floor(days)}日前）`);
    }
  }
}
if (stale.length) warns.push(`情報が古くなっているかもしれない（${STALE_DAYS}日超）: ${stale.length}件\n      ` + stale.slice(0, 15).join('\n      ') + (stale.length > 15 ? `\n      ほか${stale.length - 15}件` : ''));

// ============ 4. ご利益タグがまとめカテゴリに入っているか ============
// 神社の benefits タグが src/data/benefitCategories.ts のどの aliases にも無いと、トップ／一覧のカテゴリ入口から見つからない。
{
  const catFile = path.resolve('src/data/benefitCategories.ts');
  if (fs.existsSync(catFile)) {
    const mapped = new Set([...fs.readFileSync(catFile, 'utf8').matchAll(/aliases:\s*\[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1])));
    const used = new Map();
    for (const e of readAll('shrines')) {
      const list = e.fm.match(/^benefits:\s*\n((?:[ \t]*-.*\n?)+)/m)?.[1];
      const tags = list ? list.split('\n').map((l) => l.replace(/^\s*-\s*/, '').replace(/^["']|["']$/g, '').trim()).filter(Boolean) : [];
      for (const t of tags) used.set(t, (used.get(t) ?? 0) + 1);
    }
    const missing = [...used].filter(([t]) => !mapped.has(t));
    if (missing.length) warns.push(`ご利益タグがまとめカテゴリに入っていない（src/data/benefitCategories.ts の aliases に追加）: ${missing.map(([t, n]) => `${t}(${n})`).join('、')}`);
  }
}

// ============ 結果 ============
console.log(`[check-content] ページ ${pages.length} / サイト内リンク ${linkCount} 本を確認`);
for (const w of warns.slice(0, 40)) console.log(`  ⚠ ${w}`);
if (warns.length > 40) console.log(`  ⚠ ほか警告 ${warns.length - 40} 件`);
for (const e of errors.slice(0, 40)) console.log(`  ✖ ${e}`);
if (errors.length > 40) console.log(`  ✖ ほかエラー ${errors.length - 40} 件`);
console.log(`[check-content] エラー ${errors.length} 件 / 警告 ${warns.length} 件${STRICT ? '（--strict）' : '（表示のみ。デプロイは止めません）'}`);
process.exit(STRICT && errors.length > 0 ? 1 : 0);
