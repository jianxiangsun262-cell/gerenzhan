# 孙健翔 · 作品集

AIGC 视觉设计 / AI 广告创意方向个人作品集。  
概念：**九帧归一**。AI 广告的日常是从九个候选里选出一帧，再把它推到成片；整站按同一套动作组织，而不是把“科技感”当皮肤。首屏使用你提供的 12月16日 Showreel（转码 6.69MB、裁去底部字幕区、配上下遮罩），左上学校专业信息与右侧竖排姓名“孙健翔”直接介绍本人，不放求职职位或到岗时间；首屏之后导航收成悬浮玻璃条。每页以 Instrument Serif 的英文大标题主导，首屏与滚动段落的进入采用 GSAP + ScrollTrigger 的遮罩、位移与卡片分级进入；案例页的返回按钮固定在左上角，并记住你从哪一张作品卡片进入。

## 技术栈

- **React 19 + Vite 8 + TypeScript**（按要求使用 React + Vite）
- **GSAP + ScrollTrigger** 负责入场、滚动触发器与转场；**Lenis** 负责平滑滚动
- **Grainient**（用户提供的 React Bits 组件，WebGL2 着色器）作为 Hero 下方的流动颗粒背景；`@ts-nocheck` 仅用于适配未类型化的第三方组件
- 手写 CSS 与设计令牌，无 UI 组件库、无 Tailwind
- 本地子集化字体：Noto Serif SC / Noto Sans SC / JetBrains Mono / Instrument Serif
- 项目素材为本地 WebP / MP4，不依赖外链图片

## 运行

```bash
pnpm install
pnpm dev        # 开发预览，默认 http://localhost:5173
pnpm build      # TypeScript 检查 + 生产构建
pnpm preview    # 预览生产构建，默认 http://localhost:4173
```

要求 Node 20+。当前环境若 `node` 不在 PATH，可用 DSH 自带 Node 运行 `pnpm.mjs`，见会话记录中的命令。  
`pnpm preview` 对不存在的页面路径返回 HTTP 404 状态并渲染九格 404 页；五个项目详情路由返回 200。

## 部署

站点通过 GitHub Actions 自动部署到 GitHub Pages：

**https://jianxiangsun262-cell.github.io/gerenzhan/**

- 推送到 `jianxiangsun262-cell/gerenzhan` 的 `main` 分支会触发 `.github/workflows/deploy-pages.yml`
- 构建时使用 `VITE_BASE_PATH=/gerenzhan/` 与 `VITE_SITE_URL=https://jianxiangsun262-cell.github.io`，资源、字体、视频、React Router 的 basename 与 OG/canonical 都会带项目子路径
- 工作流会生成 `/work/{tuimen,shockwave,antifraud,e-class,space-field}/index.html` 与 `404.html`，保证刷新深层路径仍由同一个 SPA shell 接管
- 首次启用或迁移仓库时，在仓库 Settings → Pages 中选择 Source = GitHub Actions；本仓库已通过 GitHub API 启用

本地验证子路径构建：

```bash
VITE_BASE_PATH=/gerenzhan/ VITE_SITE_URL=https://jianxiangsun262-cell.github.io pnpm build
pnpm exec vite preview --base /gerenzhan/ --port 4173
```

不设置 `VITE_BASE_PATH` 时构建仍以根路径 `/` 运行，本地 `pnpm dev` / `pnpm preview` 不受影响。

## 页面

| 路由 | 内容 |
|---|---|
| `/` | 开场动画后的全幅电影感 Hero（竖排姓名与身份）、About me 经历页、纵向滚动 3D 精选项目展示、Capabilities 六张数据化优势卡、整屏 THANK YOU 收尾 |
| `/work/:slug` | 五个项目的案例详情页（固定返回来源卡片、英文大标题、首屏成片播放器 / 命题 / 路径 / 规格 / 画面索引 / 结果；整体版式已收紧） |
| `*` | 九格主题 404 |

桌面版心 `1700px`；PC 版无横向溢出，另有 390px 宽度的完整移动端布局、键盘焦点态与 `prefers-reduced-motion` 静态版本。

## 修改内容

- **个人信息、项目文案、能力卡片**：`src/data/site.ts`
- **头像**：`public/media/portrait-life.webp`（About 使用的真实生活照；`portrait.webp` 是旧的证件照版本）
- **Hero 视频与封面**：`public/media/hero-reel.mp4`、`public/media/hero-poster.webp`、`public/media/hero-poster-mobile.webp`
- **Hero 首屏文案**：桌面端在 `src/components/Hero.tsx`，移动端静态首屏在 `index.html`，两处需同步修改（移动端首屏由 CSS keyframes 做入场，桌面端由 GSAP 时间线做入场）
- **项目封面与画廊**：`public/media/work/*.webp`（在 `src/data/site.ts` 的 `cover`、`gallery` 中引用；旧 `src/assets/work/*.webp` 仅作历史备份）
- **项目视频**：`public/media/video/{tuimen,shockwave,antifraud,e-class,space-field}.mp4`（在 `src/data/site.ts` 的 `video` 字段引用）
- **技术标签 / 项目数据**：`src/data/site.ts`（展示顺序、`role`、`roles`、`summary`、`format` 等）
- **新版首屏 / About / 优势 / 结尾 / 案例画廊样式**：`src/styles/redesign.css`；旧 `home.css`、`responsive.css` 作为页面骨架与移动端基础保留
- **英文大标题 / 开场动画 / 滚动进入与卡片 stagger / 案例页样式补充**：`src/styles/cinematic.css`（在 `src/main.tsx` 最后引入）；滚动进入逻辑在 `src/lib/engine.ts`
- **Grainient 背景**：`src/pages/Home.tsx` 中传给 `<Grainient />` 的 `colors` 等 props；组件本身在 `src/components/Grainient.tsx` / `Grainient.css`
- **3D 作品展示**：`src/components/WorkShowcase.tsx`；滚动进度与卡片变换写在 `useLayoutEffect` 的 ScrollTrigger 里
- **悬浮玻璃导航与案例页返回**：`src/components/SiteHeader.tsx` 在首页滚动过约 0.92 屏后切换为固定玻璃条；案例页用固定的“返回作品”替换品牌位，返回地址带 `?work=<slug>#work`，首页据此恢复对应卡片；样式在 `src/styles/redesign.css` 与 `cinematic.css`（基础在 `global.css`）
- **颜色 / 字体 / 间距令牌**：`src/styles/global.css`
- **各段布局**：`src/styles/redesign.css`（新版覆盖）、`src/styles/home.css`、`src/styles/case.css`、`src/styles/responsive.css`
- **字体重新子集化**：`node scripts/build-fonts.mjs`（会按 `src` 与 `index.html` 中实际出现的字符重新下载 Google Fonts）
- **OG 图**：`public/og.jpg`（1200×630）；部署时设置 `VITE_SITE_URL` 以获得绝对 canonical / OG URL
- **GitHub Pages 子路径**：`base`、构建期 `__BASE__` / `__SITE_ORIGIN__` 注入在 `vite.config.ts`；资源路径统一走 `src/lib/assets.ts` 的 `withBase()`；部署流程在 `.github/workflows/deploy-pages.yml`

## 素材说明与已知项

1. **Hero 视频已使用你提供的 `D:\作品集\hero\12月16日.mp4`**：87.84MB 转码为 6.69MB 的 1600×666 / 30fps / H.264 无音轨文件（`public/media/hero-reel.mp4`）；裁掉底部约 26% 的字幕区并用上下渐变遮罩压住画面内原有标题，避免与界面文字打架。桌面海报 `hero-poster.webp` 同步换成 40.6KB 的 1600×666 裁切帧；移动端 `hero-poster-mobile.webp` 仍为 18.3KB 竖版裁切。
2. 推门、震波沙场、金融反诈、校易班与空间与场域的封面、画廊与播放器都来自你提供的真实素材；`e-class` 源视频是 960×544 的录屏文件，清晰度受源文件限制（时长按实测 2'49" 统一）。
3. 暂未配置独立域名，当前部署地址为 `https://jianxiangsun262-cell.github.io/gerenzhan/`；生产构建通过 `VITE_SITE_URL` 注入站点 origin，SEO 组件会补全 canonical 与 og:url，sitemap 尚未生成。

## 性能处理

- 桌面端保留“九格选一帧”的 Loader（约 1.7s 内完成）；**移动端跳过 Loader**，避免首屏被遮罩推迟。
- `index.html` 内联了移动端首屏静态 Hero（仅 `/` 路由、移动端断点显示），并把它放在 React root 之外，使姓名和竖版海报在 JS 挂载前就完成绘制；React 接管后移动端首屏保持静态，其余 section 正常交互。桌面端该静态首屏用 `html .boot-hero` 隐藏，避免与 React 视频 Hero 同时显示。
- Hero 视频 `preload="none"`，先出封面；桌面 Loader 最少等待 500ms、字体/封面最多等待 500ms，退出动画约 0.5s；遮罩退场后 Hero 开始遮罩揭开、位移和字符入场。
- 移动端只加载 18KB 的竖版裁切海报，不请求 40KB 桌面海报和 6.69MB Hero 视频。
- 字体按实际用到的字符子集化与 woff2 化，合计 425KB（首屏审计计 404KB）；生产 JS 155.4KB gzip，CSS 18.0KB gzip。Hero 下方的 Grainient 只挂载到桌面且未开启 reduced-motion 的 `/` 页面，已在离屏/切后台时暂停，默认不绑定 pointer 事件；移动端使用静态渐变，3D 作品展示在移动端/减少动效下退回普通列表。案例视频全部 `preload="none"`，点击播放后才下载媒体。
- 生产构建在 Chromium 中实测（4x CPU / slow 4G）：首页移动端 LCP 1668ms（`p.hero__display`）、CLS 0；桌面端 LCP 924ms（`video.hero__film`）、CLS 0，桌面 Loader 约 1.70s；桌面/移动端滚动 FPS 120 / 120；0 控制台错误、0 严重 axe 违规、0 小触控目标。案例页 `/work/tuimen` 移动端 LCP 最新约 2.94s（更早 3.52s；SPA 首帧由 JS 渲染），是后续可继续优化的已知项（首页的静态首屏只作用于 `/`）。完整数据见 [`PERFORMANCE.md`](./PERFORMANCE.md)。
- 构建产物的字体文件为真实 WOFF2 格式，扩展名与 CSS `format('woff2')` 已对齐。

## 验证记录

- `tsc -b` 0、`pnpm lint` 0 warning / 0 error、`pnpm build` 通过（`dist/assets/index-iiFO9_KI.css` 97.70 KB / gzip 18.02 KB，`dist/assets/index-DbDoDS2M.js` 467.79 KB / gzip 155.36 KB）。
- 最终首页回归见 `.shots/final-round4`：0 控制台错误、0 失败请求、0 严重 axe 违规、无横向溢出、触控目标 0 过小、skip link 为首个焦点、0 不可见焦点、0 Hover 无变化、reduced-motion 隐藏文本 0、idleMotion true；桌面 LCP 924ms、移动端 LCP 1668ms、CLS 0。`audit.mjs` 为 0 FAIL / 4 WARN（缺 canonical、静态首页文本偏少、缺 sitemap、字体 404KB），heaviest ~591KB（JS 150KB gzip / CSS 18KB gzip / fonts 404KB）。最终视觉审计原稿在 `.shots/audit-final-round4.txt`。
- 案例页（视频前置、画廊、英文大标题、固定返回）已做完整 smoke：`/work/{tuimen,shockwave,antifraud,e-class,space-field}` 均返回 200，`/nope` 返回 404；每个项目 2 张画廊图、视频与海报正确、标题/英文 display/5 个英文 section 标题齐全、无横向溢出；唯一 console 消息是访问 `/nope` 预期产生的 404 资源。`/work/tuimen` 最终完整 `shoot`（`.shots/case-final-r4`）：0 console 错误、0 横向溢出、0 小目标、0 axe 违规、0 不可见焦点；桌面 LCP 0.69s，移动端 LCP 2.94s、CLS 0.023，FPS 120 / 120。返回卡片回归：从震波沙场返回后 URL `/?work=shockwave#work`，active 卡片恢复为“震波沙场”。首页最终 QA 报告见 `.shots/final-round4/report.json`；独立 critic 评分见 `DESIGN.md` 的 `QA log`。
- 当前版本仍有：案例页移动端 LCP 约 2.9–3.5s（SPA 首帧约束）；案例页视频使用原生 controls，Tab 会依次经过其内部控件后离开（不是焦点陷阱），视频已实测可播放；最新独立 critic 的 7.7 / 10 分来自 Hero 视频替换前的 pass。

## 需要继续做的事

- 优化案例页与 404 的移动端首屏（静态预渲染或按路由注入首屏）
- 继续压缩中文字体或为移动端提供更轻的子集（首屏约 404KB）
- 按你后续提供的参考网站与截图继续优化版式与动效
- 配置域名、OG 绝对地址、sitemap 后部署（Vercel / Netlify / 任意静态服务器，SPA 路由需要回退到 `index.html`）
