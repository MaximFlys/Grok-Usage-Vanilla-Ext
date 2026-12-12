/**
 * Headless check: Usage bar content width matches the conversation title track,
 * not the short glyph width of a brief chat title.
 */
import { spawnSync } from 'node:child_process';
import { writeFileSync, mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'gqp-frame-'));
const htmlPath = join(dir, 'fixture.html');
const resultPath = join(dir, 'result.json');

const measureJs = `
function chatHistoryLinks(root) {
  const out = [];
  const seen = new Set();
  const nodes = root.querySelectorAll('a[href^="/c/"], a[href*="/c/"]');
  for (let i = 0; i < nodes.length; i++) {
    const el = nodes[i];
    if (seen.has(el)) continue;
    const href = el.getAttribute('href') || '';
    if (!/\\/c\\/[A-Za-z0-9]/.test(href)) continue;
    seen.add(el);
    out.push(el);
  }
  return out;
}
function chatRowForLink(link, root) {
  let node = link;
  let row = null;
  let box = null;
  while (node && node !== root && node !== document.body) {
    const next = node.getBoundingClientRect();
    if (next.height >= 28 && next.height <= 64 && next.width >= 120) {
      row = node;
      box = next;
    }
    node = node.parentElement;
  }
  return row && box ? { row, box } : null;
}
function titleTrackBox(row, box) {
  const candidates = [row];
  const kids = row.querySelectorAll('div, span, p, a');
  for (let i = 0; i < kids.length; i++) {
    const el = kids[i];
    if (el.closest('svg')) continue;
    const nestedBtn = el.closest('button');
    if (nestedBtn && nestedBtn !== row) continue;
    candidates.push(el);
  }
  let best = null;
  for (let i = 0; i < candidates.length; i++) {
    const el = candidates[i];
    const style = getComputedStyle(el);
    const ellipsis = style.textOverflow === 'ellipsis';
    const clips = ellipsis
      || style.overflowX === 'hidden'
      || style.overflowX === 'clip'
      || style.overflow === 'hidden';
    if (!clips) continue;
    const rect = el.getBoundingClientRect();
    if (rect.height < 12 || rect.height > 40 || rect.width < 64) continue;
    if (rect.left < box.left - 1 || rect.right > box.right + 1) continue;
    const padL = parseFloat(style.paddingLeft) || 0;
    const padR = parseFloat(style.paddingRight) || 0;
    const left = rect.left + padL;
    const right = rect.right - padR;
    const width = right - left;
    if (width < 64) continue;
    const leftGap = left - box.left;
    const rightGap = box.right - right;
    if (leftGap < 0 || leftGap > 56 || rightGap < 0 || rightGap > 120) continue;
    const score = (ellipsis ? 1000 : 0) + width;
    if (!best || score > best.score) {
      best = { left, right, width, leftGap, rightGap, score };
    }
  }
  return best;
}
function chatPreviewFrame(column) {
  const links = chatHistoryLinks(column);
  let best = null;
  for (let i = 0; i < links.length; i++) {
    const found = chatRowForLink(links[i], column);
    if (!found) continue;
    const track = titleTrackBox(found.row, found.box);
    if (!track) continue;
    if (best && track.width <= best.fill) continue;
    best = { fill: track.width, box: found.box, leftGap: track.leftGap, rightGap: track.rightGap };
  }
  return best;
}
function applyUsageFrame(sec, hostBox, frame) {
  const left = Math.max(0, Math.round(frame.box.left - hostBox.left));
  const right = Math.max(0, Math.round(hostBox.right - frame.box.right));
  const padL = Math.max(0, Math.round(frame.leftGap));
  const padR = Math.max(0, Math.round(frame.rightGap));
  sec.style.marginLeft = left + 'px';
  sec.style.marginRight = right + 'px';
  sec.style.padding = '6px ' + padR + 'px 6px ' + padL + 'px';
  sec.style.boxSizing = 'border-box';
}
const sidebar = document.getElementById('app-sidebar');
const host = document.getElementById('gqp-host');
const sec = host.querySelector('.gqp-usage-sec');
const title = document.querySelectorAll('.chat-title')[1];
const range = document.createRange();
range.selectNodeContents(document.querySelector('.chat-row .chat-title').firstChild);
const glyph = range.getBoundingClientRect();
const frame = chatPreviewFrame(sidebar);
applyUsageFrame(sec, host.getBoundingClientRect(), frame);
const bar = sec.querySelector('.gqp-progress').getBoundingClientRect();
const track = title.getBoundingClientRect();
const result = {
  frameFill: Math.round(frame.fill),
  trackWidth: Math.round(track.width),
  barWidth: Math.round(bar.width),
  glyphWidth: Math.round(glyph.width),
  barLeft: Math.round(bar.left),
  trackLeft: Math.round(track.left),
  okWidth: Math.abs(bar.width - track.width) <= 2,
  okLeft: Math.abs(bar.left - track.left) <= 2,
  widerThanGlyph: bar.width > glyph.width + 20,
};
document.getElementById('out').textContent = JSON.stringify(result);
`;

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
  body { margin: 0; font-family: system-ui; }
  #app-sidebar {
    position: absolute; left: 0; top: 0; width: 280px; height: 100vh;
    padding: 8px; box-sizing: border-box; background: #1e1d1d; color: #eee;
  }
  .chat-row {
    height: 40px; margin: 4px 0; padding: 0 12px;
    border-radius: 10px; box-sizing: border-box; color: inherit; text-decoration: none;
    display: flex; align-items: center;
  }
  .chat-title {
    flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    font-size: 14px; line-height: 20px;
  }
  #gqp-host { width: 100%; box-sizing: border-box; margin-top: 24px; }
  #gqp-host .gqp-usage-sec { margin: 0; padding: 6px 12px; box-sizing: border-box; border-radius: 10px; }
  #gqp-host .gqp-progress { width: 100%; height: 8px; background: #444; border-radius: 999px; }
</style></head><body>
<div id="app-sidebar">
  <a class="chat-row" href="/c/abc123"><span class="chat-title">Hi</span></a>
  <a class="chat-row" href="/c/def456"><span class="chat-title">A much longer conversation preview title that should ellipsize</span></a>
  <div id="gqp-host"><div class="gqp-usage-sec"><div class="gqp-progress"></div></div></div>
</div>
<pre id="out"></pre>
<script>${measureJs}</script>
</body></html>`;

writeFileSync(htmlPath, html);

const chrome = spawnSync('timeout', [
  '20',
  'google-chrome',
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--disable-dev-shm-usage',
  '--disable-software-rasterizer',
  '--virtual-time-budget=5000',
  '--dump-dom',
  `file://${htmlPath}`,
], { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });

if (chrome.status !== 0 && chrome.status !== 124) {
  console.error('chrome failed', chrome.status, chrome.stderr || chrome.stdout.slice(0, 500));
  rmSync(dir, { recursive: true, force: true });
  process.exit(1);
}

const outMatch = (chrome.stdout || '').match(/<pre id="out">([^<]*)<\/pre>/);
if (!outMatch || !outMatch[1]) {
  console.error('No measurement output. status=', chrome.status);
  console.error((chrome.stdout || '').slice(0, 800));
  rmSync(dir, { recursive: true, force: true });
  process.exit(1);
}

const result = JSON.parse(outMatch[1]);
writeFileSync(resultPath, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
const pass = result.okWidth && result.okLeft && result.widerThanGlyph;
rmSync(dir, { recursive: true, force: true });
process.exit(pass ? 0 : 2);
