'use strict';
/* 网站 App 列表动态读 manifest.json 的 apps（对象或数组），
   以后往清单加软件，网站自动显示，不用改代码。store 单独一张卡。 */
document.addEventListener('error', e => { const el=e.target; if (el && el.tagName==='IMG') { el.alt=''; el.src='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; } }, true);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function fmtSize(n) {
  n = Number(n);
  if (!n) return '';
  return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
}
function fixUrl(u) {
  const name = (window.SITE_CONFIG && window.SITE_CONFIG.githubUsername) || '';
  const placeholder = 'YOUR' + '_GITHUB_' + 'USERNAME';
  return String(u || '').split(placeholder).join(name);
}
function logHtml(info) {
  const parts = [];
  if (info.changelogApk) parts.push('<b>【APK】</b>\n' + esc(info.changelogApk));
  if (info.changelogExe) parts.push('<b>【EXE】</b>\n' + esc(info.changelogExe));
  if (!parts.length && (info.notes || info.changelog)) parts.push(esc(info.notes || info.changelog));
  return parts.length ? '<div class="log">' + parts.join('\n') + '</div>' : '';
}
function shotsHtml(info) {
  const shots = info.screenshots || info.shots || [];
  if (!Array.isArray(shots) || !shots.length) return '';
  return '<div class="shots">' + shots.slice(0, 1).map(sh => {
    const img = typeof sh === 'string' ? sh : (sh.img || sh.url || sh.src || '');
    const cap = typeof sh === 'string' ? '' : (sh.cap || sh.title || '');
    return img ? '<figure><img src="' + esc(fixUrl(img)) + '" alt="" width="793" height="364" loading="lazy" decoding="async"></figure>' : '';
  }).join('') + '</div>';
}
function card(info) {
  const icon = info.icon || info.iconUrl || 'assets/nc-store.png';
  const sub = info.subtitle || info.sub || info.tagline || '';
  return '<article class="app-card glass"><div class="app-head">' +
    '<img src="' + esc(fixUrl(icon)) + '" alt="">' +
    '<div><h3>' + esc(info.name) + '</h3><p>' + esc(sub) + '</p></div>' +
    '<div class="ver">' + esc(info.version) + '</div></div>' +
    (info.intro ? '<p class="muted">' + esc(info.intro) + '</p>' : '') +
    shotsHtml(info) +
    '<div class="downloads">' +
    (info.apk ? '<a class="btn" href="' + esc(fixUrl(info.apk)) + '">下载 APK</a><span class="size">' + esc(info.apkFile || '') + ' · ' + fmtSize(info.apkSize) + '</span>' : '') +
    (!info.apk && info.apkParts && info.apkParts.length ? '<span class="size">' + esc(info.apkFile || '') + ' · ' + fmtSize(info.apkSize) + ' · 大包分 ' + info.apkParts.length + ' 段，在 NC Store 里点获取自动下载合并安装</span>' : '') +
    (info.exe ? '<a class="btn exe" href="' + esc(fixUrl((info.exeMirrors && info.exeMirrors[0]) || info.exe)) + '">下载 EXE（镜像）</a><span class="size">' + esc(info.exeFile || '') + ' · ' + fmtSize(info.exeSize) + ' · EXE 分段走国内镜像，在 NC Store 里点获取自动合并</span>' : '') +
    '</div>' + logHtml(info) +
    (info.openSource ? '<p class="muted">' + esc(info.openSource) + '</p>' : '') +
    '</article>';
}
function manifestApps(m) {
  if (!m || !m.apps) return [];
  const list = Array.isArray(m.apps)
    ? m.apps.filter(a => a && a.id)
    : Object.keys(m.apps).map(id => Object.assign({ id }, m.apps[id]));
  return list.sort((a, b) =>
    ((b.featured ? 1 : 0) - (a.featured ? 1 : 0)) ||
    ((a.order == null ? 999 : a.order) - (b.order == null ? 999 : b.order)));
}
fetch('manifest.json', { cache: 'no-cache' })
  .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
  .then(m => {
    const apps = manifestApps(m);
    document.getElementById('apps').innerHTML =
      apps.map(card).join('') +
      (m.store ? card(m.store) : '');
    document.getElementById('foot').textContent =
      '清单更新于 ' + (m.updatedAt || '') + ' · NC Store 读取本站 manifest.json 检查更新，App 列表与商店同步。';
  })
  .catch(e => {
    document.getElementById('apps').innerHTML =
      '<p class="muted">清单读取失败：' + esc(e.message) + '。部署到网站后会自动读取 manifest.json。</p>';
  });
