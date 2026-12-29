'use strict';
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
function card(info, icon, sub) {
  return '<article class="app-card glass"><div class="app-head">' +
    '<img src="' + icon + '" alt="">' +
    '<div><h3>' + esc(info.name) + '</h3><p>' + esc(sub) + '</p></div>' +
    '<div class="ver">' + esc(info.version) + '</div></div>' +
    '<div class="downloads">' +
    (info.apk ? '<a class="btn" href="' + esc(fixUrl(info.apk)) + '">下载 APK</a><span class="size">' + esc(info.apkFile || '') + ' · ' + fmtSize(info.apkSize) + '</span>' : '') +
    (info.exe ? '<a class="btn exe" href="' + esc(fixUrl(info.exe)) + '">下载 EXE</a><span class="size">' + esc(info.exeFile || '') + ' · ' + fmtSize(info.exeSize) + ' · EXE 走 GitHub Releases，国内下载可能慢</span>' : '') +
    '</div>' + logHtml(info) + '</article>';
}
fetch('manifest.json', { cache: 'no-cache' })
  .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
  .then(m => {
    const cw = m.apps && m.apps.crystalwheel;
    document.getElementById('heroMeta').textContent = cw
      ? '最新版 ' + cw.version + ' · APK ' + fmtSize(cw.apkSize) + ' · EXE ' + fmtSize(cw.exeSize) : '';
    document.getElementById('apps').innerHTML =
      (cw ? card(cw, 'assets/crystalwheel.png', '手机变电脑游戏方向盘') : '') +
      (m.store ? card(m.store, 'assets/nc-store.png', '手机商店，读本站清单下载和更新') : '');
    document.getElementById('foot').textContent =
      '清单更新于 ' + (m.updatedAt || '') + ' · NC Store 读取本站 manifest.json 检查更新。';
  })
  .catch(e => {
    document.getElementById('apps').innerHTML =
      '<p class="muted">清单读取失败：' + esc(e.message) + '。部署到网站后会自动读取 manifest.json。</p>';
    document.getElementById('heroMeta').textContent = '';
  });
