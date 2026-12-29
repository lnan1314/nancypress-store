# NanCypress 软件发布网站

静态站 + `manifest.json` 更新清单。手机上的 **NC Store** 默认读取本站
`manifest.json`，打开商店和进入更新页自动检查，服务器有新版可直接
下载 APK 更新；网站上也能直接下载 APK / EXE。

- GitHub 用户名：`lnan1314`
- 仓库：`nancypress-store`（公开仓库）
- 网站主链接：https://lnan1314.github.io/nancypress-store/
   国内镜像网站 https://rawcdn.githack.com/lnan1314/nancypress-store/main/index.html
- 更新清单（原站）：https://lnan1314.github.io/nancypress-store/manifest.json
- 更新清单（国内 CDN 镜像，商店默认读这个）：
  https://cdn.jsdelivr.net/gh/lnan1314/nancypress-store@main/manifest.json

商店 0.1.19 起默认先读 jsDelivr 镜像，读取失败自动再试 GitHub Pages
原站，两级都失败才用内置版本兜底、不假报最新。两个 APK 的下载链接
也走 jsDelivr 镜像（仓库 `downloads/` 目录）；电脑端 EXE 体积大，
走 GitHub Releases，国内下载可能慢，网站下载处已注明。

当前版本（真实数据）：

- CrystalWheel 液态玻璃版 1.0.0
  - `CrystalWheel-glass-1.0.0.apk`（1,086,967 字节）
  - `CrystalWheel-glass-1.0.0.exe`（55,959,170 字节）
- NC Store 0.1.20
  - `NanCypress-Store-0.1.20.apk`（1,370,203 字节）

CrystalWheel 原作者：AAA斯堪尼亚重卡朱师傅，原项目
https://github.com/Zrx66688/CrystalWheel（MIT 开源）。
液态玻璃版只改 UI，核心功能归原作者所有，二改：NanCypress。

## 国内能不能打开

国内可达性未经实测。jsDelivr 镜像就是为国内访问准备的，但上线后
要用手机流量（关 Wi-Fi、不开代理）实测一次：打开网站主链接、
在 NC Store 更新页检查更新、下载两个 APK，都通了才算数。
GitHub Pages 原站和 Releases 在国内有时慢，EXE 尤其明显。

## 部署步骤（GitHub Pages + Releases，免费）

1. 登录 GitHub（用户名 `lnan1314`），新建公开仓库，仓库名填
   `nancypress-store`。
2. 把本目录全部文件上传到仓库根目录（`index.html`、`style.css`、
   `app.js`、`config.js`、`manifest.json`、`assets/`、`downloads/`、
   `README.md`）。`downloads/` 里两个 APK 必须一起传，商店和网站的
   APK 下载链接靠 jsDelivr 镜像这个目录。
   网页操作：仓库页 Add file → Upload files，拖入文件后 Commit。
3. 仓库 Settings → Pages → Source 选 `Deploy from a branch`，
   Branch 选 `main` / `(root)`，保存。等一两分钟，网站地址就是
   https://lnan1314.github.io/nancypress-store/
4. 仓库 Releases → Draft a new release，建两个 Release 并上传安装包：
   - Tag `v1.0.0`：上传 `CrystalWheel-glass-1.0.0.apk` 和
     `CrystalWheel-glass-1.0.0.exe`
   - Tag `v0.1.20`：上传 `NanCypress-Store-0.1.20.apk`
   文件名必须和 `manifest.json` 里写的完全一致（含 `.apk` / `.exe` 后缀）。
5. 打开网站确认两个软件的版本、大小、下载按钮正常；打开 NC Store
   进更新页，确认服务器版本能读出来；再用手机流量实测国内可达。

## App 列表动态读取清单（0.1.20）

网站和 NC Store 的 App 列表都动态读 `manifest.json` 的 `apps`
（对象 `{id: {...}}` 或数组 `[{id, ...}]` 都行）。往 `apps` 里加一个
软件，商店今日/App/搜索/详情和网站自动显示，不用改代码。每个 app
字段：`id`、`name`、`short`、`subtitle`、`icon`、`version`、`status`、
`category`、`keywords`、`tagline`、`intro`、`highlights`、`screenshots`
（`[{img, cap, sub}]`）、`developer`、`openSource`、`sourceUrl`、
`apk`/`apkFile`/`apkSize`、`exe`/`exeFile`/`exeSize`、
`changelogApk`/`changelogExe`、`gradient`、`kicker`、`order`、`featured`。
图标、截图、下载链接可写仓库相对路径（如 `assets/xxx.png`、
`downloads/Xxx-1.0.0.apk`），商店按清单地址解析。读不到清单时商店
用内置 CrystalWheel 数据兜底，不空白、不假报。

商店里点获取/更新时，有 exe 字段的 app 会 APK+EXE 一起下载：
各自进度，APK 完调起安装器，EXE 保存到手机 Download 文件夹，
任一失败单独重试。EXE 走 GitHub Releases，国内可能慢。

## 以后发新版怎么做

1. 新 APK 放进仓库 `downloads/` 目录（文件名带正确后缀），新 EXE
   传到 GitHub Releases，Tag 用新版本号。
2. 改 `manifest.json`：对应软件的 `version`、下载链接、文件大小、
   `changelogApk` / `changelogExe`（APK 和 EXE 分开写，只写更新了什么），
   并更新 `updatedAt`。提交后网站和商店自动读到新版。
   注意 jsDelivr 对 `@main` 分支有缓存，刚提交的新清单/新包可能
   延迟一会儿才在镜像上生效，原站不受影响。
3. 商店自身发新版同理：改 `store` 那段，Tag 和文件名对上。

注意：不要把签名密钥、口令、收款码图片传到 GitHub。
商店读清单失败会用内置版本兜底、不会假报最新，网络恢复后进更新页
会自动再读。
